import index from "index.html";
import { swans } from './data.js';

export default {
  async fetch(request, env, ctx) {
    console.info({ message: 'Worker received a request!' });

    const url = new URL(request.url);

    if (url.pathname === '/api/swans') {
      return Response.json(swans);
    }

    return new Response(index, {
      headers: {
        "content-type": "text/html",
      },
    });
  }
};