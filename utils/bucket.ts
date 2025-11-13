/**
 * Returns a 404 Not Found response.
 * @returns {Response} A Response object with a 404 status code.
 */
export function notFound() {
  return new Response("Not found", { status: 404 });
}

/**
 * Parses the bucket and path from the request context.
 * The bucket is determined by the hostname.
 * The path is determined by the URL path.
 * @param {any} context The Cloudflare Worker context object.
 * @property {Request} context.request The incoming request object.
 * @property {any} context.env The environment variables.
 * @property {any} context.params The request parameters.
 * @returns {[any, string]} A tuple containing the bucket object and the path.
 */
export function parseBucketPath(context): [any, string] {
  const { request, env, params } = context;
  const url = new URL(request.url);

  const pathSegments = (params.path || []) as String[];
  const path = decodeURIComponent(pathSegments.join("/"));
  const driveid = url.hostname.replace(/\..*/, "");

  return [env[driveid] || env["BUCKET"], path];
}
