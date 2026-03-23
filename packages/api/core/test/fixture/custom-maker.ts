import { MakerBase } from '@linked-helper/electron-forge-maker-base';
import { ForgePlatform } from '@linked-helper/electron-forge-shared-types';

interface Config {
  artifactPath: string;
}

export default class Maker extends MakerBase<Config> {
  name = 'custom-maker';

  defaultPlatforms = ['linux'] as ForgePlatform[];

  isSupportedOnCurrentPlatform(): boolean {
    return true;
  }

  async make(): Promise<string[]> {
    return Promise.resolve([this.config.artifactPath || 'default']);
  }
}
