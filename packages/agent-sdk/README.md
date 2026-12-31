# @soroushtechcraft/agent-sdk

A dependency-free, read-only JavaScript client for the public SoroushTechCraft content API.

## Install

```bash
npm install @soroushtechcraft/agent-sdk
```

> Package source is prepared in this repository. It is not considered published on npm until a release is available from the npm registry.

## Usage

```js
import { createClient } from "@soroushtechcraft/agent-sdk";

const stc = createClient();
const { data: posts } = await stc.listPosts({
  search: "Python",
  perPage: 5
});

for (const post of posts) {
  console.log(post.title.rendered, post.link);
}
```

## API scope

The client wraps public GET endpoints under:
`https://soroushtechcraft.ir/wp-json/wp/v2/`

Implemented methods:
- `listPosts({ search, page, perPage, categories, tags })`
- `getPost(id)`
- `listPages({ search, page, perPage })`
- `getPage(id)`
- `listCategories({ search, page, perPage })`

This is a read-only content API. It does not create or modify WordPress content, authenticate users, or expose private records. Pagination follows WordPress REST's page/per_page parameters. Errors are raised as `SoroushTechCraftApiError` with HTTP status and WordPress error details where available.

## Links
- Developer portal: https://soroushtechcraft.ir/developers/
- API reference: https://soroushtechcraft.ir/api/
- Source: https://github.com/soroushtechcraft/soroushtechcraft/tree/main/packages/agent-sdk
