export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const supplied = url.searchParams.get("key");

  if (!env.ACCESS_KEY || supplied !== env.ACCESS_KEY) {
    return new Response("این لینک معتبر نیست 🌸", {
      status: 404
    });
  }

  return next();
}
