import index from "index.html";

export default {
  async fetch(request, env, ctx) {
    console.info({ message: 'Worker received a request!' });
    return new Response(index, {
      headers: {
        "content-type": "text/html",
      },
    });
  }
};