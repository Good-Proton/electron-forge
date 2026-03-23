import type { ForgeConfig } from '@linked-helper/electron-forge-shared-types';
import { MakerSquirrel } from '@linked-helper/electron-forge-maker-squirrel';
import { MakerZIP } from '@linked-helper/electron-forge-maker-zip';
import { MakerDeb } from '@linked-helper/electron-forge-maker-deb';
import { MakerRpm } from '@linked-helper/electron-forge-maker-rpm';
import { AutoUnpackNativesPlugin } from '@linked-helper/electron-forge-plugin-auto-unpack-natives';
import { WebpackPlugin } from '@linked-helper/electron-forge-plugin-webpack';

import { mainConfig } from './webpack.main.config';
import { rendererConfig } from './webpack.renderer.config';

const config: ForgeConfig = {
  packagerConfig: {
    asar: true,
  },
  rebuildConfig: {},
  makers: [new MakerSquirrel({}), new MakerZIP({}, ['darwin']), new MakerRpm({}), new MakerDeb({})],
  plugins: [
    new AutoUnpackNativesPlugin({}),
    new WebpackPlugin({
      mainConfig,
      renderer: {
        config: rendererConfig,
        entryPoints: [
          {
            html: './src/index.html',
            js: './src/renderer.ts',
            name: 'main_window',
            preload: {
              js: './src/preload.ts',
            },
          },
        ],
      },
    }),
  ],
};

export default config;
