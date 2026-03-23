module.exports = {
  packagerConfig: {},
  rebuildConfig: {},
  makers: [
    {
      name: '@linked-helper/electron-forge-maker-squirrel',
      config: {},
    },
    {
      name: '@linked-helper/electron-forge-maker-zip',
      platforms: ['darwin'],
    },
    {
      name: '@linked-helper/electron-forge-maker-deb',
      config: {},
    },
    {
      name: '@linked-helper/electron-forge-maker-rpm',
      config: {},
    },
  ],
};
