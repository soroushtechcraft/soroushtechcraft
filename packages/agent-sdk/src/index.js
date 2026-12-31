const DEFAULT_BASE_URL = "https://soroushtechcraft.ir/wp-json/wp/v2";

export class SoroushTechCraftApiError extends Error {
  constructor(message, { status, code, data, url } = {}) {
    super(message);
    this.name = "SoroushTechCraftApiError";
    this.status = status;
    this.code = code;
    this.data = data;
    this.url = url;
  }
}

export class SoroushTechCraftClient {
  constructor({ baseUrl = DEFAULT_BASE_URL, fetchImpl = globalThis.fetch } = {}) {
    if (typeof fetchImpl !== "function") {
      throw new TypeError("A Fetch-compatible implementation is required.");
    }
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.fetch = fetchImpl;
  }

  async request(path, params = {}) {
    const url = new URL(this.baseUrl + path);
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
    const response = await this.fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" }
    });
    const contentType = response.headers?.get?.("content-type") || "";
    let body;
    if (contentType.includes("json")) {
      try { body = await response.json(); }
      catch { throw new SoroushTechCraftApiError("The API returned invalid JSON.", {status:response.status,url:url.href}); }
    } else {
      const text = await response.text();
      throw new SoroushTechCraftApiError(
        response.ok ? "The API response was not JSON." : `HTTP ${response.status}: ${text.slice(0,240)}`,
        {status:response.status,url:url.href}
      );
    }
    if (!response.ok) {
      throw new SoroushTechCraftApiError(body?.message || `HTTP ${response.status}`, {
        status: response.status, code: body?.code, data: body?.data, url: url.href
      });
    }
    return { data: body, headers: response.headers, status: response.status, url: url.href };
  }

  async listPosts({ search, page = 1, perPage = 10, categories, tags, order = "desc", orderBy = "date" } = {}) {
    return this.request("/posts", {
      search, page, per_page: perPage, categories, tags, order, orderby: orderBy
    });
  }

  async getPost(id) {
    if (!Number.isInteger(Number(id)) || Number(id) < 1) throw new TypeError("id must be a positive integer.");
    return this.request(`/posts/${Number(id)}`);
  }

  async listPages({ search, page = 1, perPage = 10, order = "asc", orderBy = "title" } = {}) {
    return this.request("/pages", {
      search, page, per_page: perPage, order, orderby: orderBy
    });
  }

  async getPage(id) {
    if (!Number.isInteger(Number(id)) || Number(id) < 1) throw new TypeError("id must be a positive integer.");
    return this.request(`/pages/${Number(id)}`);
  }

  async listCategories({ search, page = 1, perPage = 50 } = {}) {
    return this.request("/categories", { search, page, per_page: perPage });
  }
}

export function createClient(options) {
  return new SoroushTechCraftClient(options);
}
