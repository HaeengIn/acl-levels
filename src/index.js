const PREFIX = "adofai/level/";
const BASE_URL = "https://static.haeengin.com";

export default {
  async fetch(request, env) {
    const objects = [];
    let cursor;

    do {
      const page = await env.BUCKET.list({ prefix: PREFIX, cursor });
      objects.push(...page.objects);
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);

    const levels = objects
      .filter((object) => object.key.toLowerCase().endsWith(".zip"))
      .map((object) => ({
        name: object.key.slice(PREFIX.length, -4),
        url: `${BASE_URL}/${object.key.split("/").map(encodeURIComponent).join("/")}`,
        size: object.size,
      }));

    return Response.json(levels);
  },
};
