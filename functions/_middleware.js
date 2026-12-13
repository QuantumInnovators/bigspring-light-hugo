export async function onRequest(context) {
  const response = await context.next();
  const { hostname } = new URL(context.request.url);

  if (hostname.endsWith('.pages.dev')) {
    const newResponse = new Response(response.body, response);
    newResponse.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return newResponse;
  }

  return response;
}
