import { S3Client } from "@/utils/s3";

/**
 * Get the current R2 bucket associated with the hostname.
 * It also creates a CNAME file if it doesn't exist.
 * @param {any} context The Cloudflare Worker context object.
 * @property {Request} context.request The incoming request object.
 * @property {any} context.env The environment variables.
 * @returns {Promise<Response>} A Response object containing the name of the current bucket.
 */
async function getCurrentBucket(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const driveid = url.hostname.replace(/\..*/, "");

  if (!(await env[driveid].head("_$flaredrive$/CNAME")))
    await env[driveid].put("_$flaredrive$/CNAME", url.hostname);

  const client = new S3Client(env.AWS_ACCESS_KEY_ID, env.AWS_SECRET_ACCESS_KEY);
  const bucketsResponse = await client.s3_fetch(
    `https://${env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com/`
  );
  const bucketsText = await bucketsResponse.text();
  const bucketNames = [
    ...bucketsText.matchAll(/<Name>([0-9a-z-]*)<\/Name>/g),
  ].map((match) => match[1]);
  const currentBucket = await Promise.any(
    bucketNames.map(
      (name) =>
        new Promise<string>((resolve, reject) => {
          client
            .s3_fetch(
              `https://${env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com/${name}/_$flaredrive$/CNAME`
            )
            .then((response) => response.text())
            .then((text) => {
              if (text === url.hostname) resolve(name);
              else reject();
            })
            .catch(() => reject());
        })
    )
  );

  return new Response(currentBucket, {
    headers: { "cache-control": "max-age=604800" },
  });
}

/**
 * Handles GET requests to the /api/buckets endpoint.
 * If the 'current' query parameter is present, it returns the current bucket.
 * Otherwise, it lists all buckets.
 * @param {any} context The Cloudflare Worker context object.
 * @property {Request} context.request The incoming request object.
 * @property {any} context.env The environment variables.
 * @returns {Promise<Response>} A Response object containing the list of buckets or an error message.
 */
export async function onRequestGet(context) {
  try {
    const { request, env } = context;

    const url = new URL(request.url);
    if (url.searchParams.has("current")) return await getCurrentBucket(context);

    const client = new S3Client(
      env.AWS_ACCESS_KEY_ID,
      env.AWS_SECRET_ACCESS_KEY
    );
    return client.s3_fetch(
      `https://${env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com/`
    );
  } catch (e) {
    return new Response(e.toString(), { status: 500 });
  }
}
