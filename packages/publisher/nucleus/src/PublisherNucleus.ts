import fs from 'fs';
import path from 'path';
import { Transform } from 'stream';

import { PublisherBase, PublisherOptions } from '@linked-helper/electron-forge-publisher-base';
import debug from 'debug';
import FormData from 'form-data';
import fetch from 'node-fetch';

import { PublisherNucleusConfig } from './Config';

const d = debug('electron-forge:publish:nucleus');

export default class PublisherNucleus extends PublisherBase<PublisherNucleusConfig> {
  name = 'nucleus';

  private collapseMakeResults = (makeResults: PublisherOptions['makeResults']) => {
    const newMakeResults: typeof makeResults = [];
    for (const result of makeResults) {
      const existingResult = newMakeResults.find(
        (nResult) => nResult.arch === result.arch && nResult.platform === result.platform && nResult.packageJSON.version === result.packageJSON.version
      );
      if (existingResult) {
        existingResult.artifacts.push(...result.artifacts);
      } else {
        newMakeResults.push({ ...result });
      }
    }
    return newMakeResults;
  };

  async publish({ makeResults, setStatusLine }: PublisherOptions): Promise<void> {
    const { config } = this;

    const collapsedResults = this.collapseMakeResults(makeResults);

    for (const [resultIdx, makeResult] of collapsedResults.entries()) {
      const msg = `Uploading distributable (${resultIdx + 1}/${collapsedResults.length})`;
      d(msg);

      setStatusLine(msg);
      const data = new FormData();
      data.append('platform', makeResult.platform);
      data.append('arch', makeResult.arch);
      data.append('version', makeResult.packageJSON.version);

      let totalBytes = 0;
      let artifactIdx = 0;
      for (const artifactPath of makeResult.artifacts) {
        if (path.basename(artifactPath).toLowerCase() === 'releases') continue;
        totalBytes += fs.statSync(artifactPath).size;
        data.append(`file${artifactIdx}`, fs.createReadStream(artifactPath));
        artifactIdx += 1;
      }

      let sentBytes = 0;
      const progress = new Transform({
        transform(chunk, _encoding, callback) {
          sentBytes += chunk.length;
          const pct = ((sentBytes / totalBytes) * 100).toFixed(1);
          const sentMB = (sentBytes / 1024 / 1024).toFixed(0);
          const totalMB = (totalBytes / 1024 / 1024).toFixed(0);
          setStatusLine(`Uploading (${resultIdx + 1}/${collapsedResults.length}): ${pct}% (${sentMB}/${totalMB} MB)`);
          callback(null, chunk);
        },
      });

      const response = await fetch(`${config.host}/rest/app/${config.appId}/channel/${config.channelId}/upload`, {
        headers: {
          ...data.getHeaders(),
          Authorization: config.token,
        },
        method: 'POST',
        body: data.pipe(progress),
      });

      if (response.status !== 200) {
        throw new Error(`Unexpected response code from Nucleus: ${response.status}\n\nBody:\n${await response.text()}`);
      }
    }
  }
}

export { PublisherNucleus, PublisherNucleusConfig };
