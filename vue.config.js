module.exports = {
  devServer: {
    proxy: {
      '^/api': {
        target: 'https://northwind-api-pi.vercel.app',
        pathRewrite: { '^/api' : '' }
      }
    }
  }
};
