const publicHost = process.env.GRIMOIRE_PUBLIC_HOST;

module.exports = {
  // if the app is supposed to run on Github Pages in a subfolder, use the following config:
  // publicPath: process.env.NODE_ENV === "production" ? "/townsquare/" : "/"
  publicPath: process.env.NODE_ENV === "production" ? "/" : "/",
  devServer: {
    allowedHosts: publicHost ? [publicHost] : "auto",
    client: {
      webSocketURL: "auto://0.0.0.0:0/ws"
    },
    proxy: {
      "/live-ws": {
        target: "http://localhost:8081",
        ws: true,
        pathRewrite: { "^/live-ws": "" },
        onProxyReqWs(proxyReq, req) {
          if (publicHost && req.headers.origin === `https://${publicHost}`) {
            proxyReq.setHeader("origin", "http://localhost");
          }
        }
      }
    }
  }
};
