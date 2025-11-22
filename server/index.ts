console.info(`Using Bun ${Bun.version}`);

import homepage from "../client/index.html";

Bun.serve({
  static: {
    "/": homepage,
  },
  port: 3000,
  fetch(req) {
    return new Response("404!");
  },
});
