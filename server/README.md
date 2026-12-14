## Live session server
This is the home of the NodeJS live session backend.
It allows a Storyteller and their player to communicate through
a Websocket interface with each other.

In order to run it, you need a recent NodeJS version (v12+) and a set
of SSL Certificate and Key files in order to run the socket through
a secured connection.

### Local setup

To run the backend locally, use the following commands from the project root:

```shell
npm install
npm run serve:ws
```

This opens the backend server on `ws://localhost:8081/`. Run `npm run serve`
from the project root in a second terminal. The development server proxies
WebSocket connections to the backend. Open the frontend using its `localhost` URL.

### Share a locally hosted game through ngrok

Keep `npm run serve:ws` running and start `ngrok http 8080`. Use the hostname
from ngrok's HTTPS forwarding URL when starting the frontend:

```shell
GRIMOIRE_PUBLIC_HOST=your-domain.ngrok-free.dev npm run serve -- --port 8080
```

Open the ngrok HTTPS URL, start a live session, and use **Copy player link**
to invite players. Keep the backend, frontend, and ngrok running during play.
If `VUE_APP_WS_URL` is set, clear it to use the development proxy.

### Live setup

Generate a `cert.pem` and `key.pem` file for the domain that your
live session backend will be available under, for example with [Let's Encrypt](https://letsencrypt.org/).
Copy or symlink these 2 files into your `server/` folder and then run
the following commands from the project root:

```shell
npm install
cd server/
node index.js
```

This will make the backend server available at your domain on port 8080.
Set `VUE_APP_WS_URL` to your backend URL (for example,
`wss://live.example.com:8080/`) when building the frontend with `npm run build`.
If you want to have it automatically recover on crash or server restart,
you could use [pm2](https://pm2.keymetrics.io/) with the provided `ecosystem.config.js`

### Allowing access from different domains

Currently the backend server only accepts connections coming from
pages hosted on github.io or localhost. If you want to use your own
domain for the page, make sure to adjust the domain whitelist pattern
around line 15 in the `index.js`:

```ecmascript 6
  verifyClient: info =>
    !!info.origin.match(
      /^https?:\/\/([^.]+\.github\.io|localhost|live\.clocktower\.online|eddbra1nprivatetownsquare\.xyz)/i
    )
```
