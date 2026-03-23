module.exports = async function () {
  return {
    packagerConfig: { foo: {} },
    rebuildConfig: {},
    makers: [
      {
        name: '@linked-helper/electron-forge-maker-zip',
        platforms: ['darwin'],
      },
    ],
  };
};
