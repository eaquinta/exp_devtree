module.exports = {
  apps: [
    {
      name: 'dev-tree',
      script: 'dist/index.js',
      cwd: '/var/www/exp_devtree',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
