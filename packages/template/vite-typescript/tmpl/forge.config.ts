import type { ForgeConfig } from '@linked-helper/electron-forge-shared-types';
import { MakerSquirrel } from '@linked-helper/electron-forge-maker-squirrel';
import { MakerZIP } from '@linked-helper/electron-forge-maker-zip';
import { MakerDeb } from '@linked-helper/electron-forge-maker-deb';
import { MakerRpm } from '@linked-helper/electron-forge-maker-rpm';
import { VitePlugin } from '@linked-helper/electron-forge-plugin-vite';

const config: ForgeConfig = {
  packagerConfig: {},
  rebuildConfig: {},
  makers: [new MakerSquirrel({}), new MakerZIP({}, ['darwin']), new MakerRpm({}), new MakerDeb({})],
  plugins: [
    new VitePlugin({
      // `build` can specify multiple entry builds, which can be Main process, Preload scripts, Worker process, etc.
      // If you are familiar with Vite configuration, it will look really familiar.
      build: [
        {
          // `entry` is just an alias for `build.lib.entry` in the corresponding file of `config`.
          entry: 'src/main.ts',
          config: 'vite.main.config.ts',
        },
        {
          entry: 'src/preload.ts',
          config: 'vite.preload.config.ts',
        },
      ],
      renderer: [
        {
          name: 'main_window',
          config: 'vite.renderer.config.ts',
        },
      ],
    }),
  ],
};

export default config;
