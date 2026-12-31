#!/usr/bin/env node
import { createClient } from "../src/index.js";

const [command, ...args] = process.argv.slice(2);
const client = createClient();

function print(value) {
  process.stdout.write(JSON.stringify(value, null, 2) + "\n");
}

try {
  if (command === "search") {
    const query = args.join(" ").trim();
    if (!query) throw new Error("Usage: stc search <query>");
    const result = await client.listPosts({ search: query, perPage: 10 });
    print(result.data);
  } else if (command === "posts") {
    const page = Number(args[0] || 1);
    const result = await client.listPosts({ page, perPage: 10 });
    print(result.data);
  } else if (command === "post") {
    const id = args[0];
    if (!id) throw new Error("Usage: stc post <id>");
    const result = await client.getPost(id);
    print(result.data);
  } else if (command === "pages") {
    const result = await client.listPages({ perPage: 10 });
    print(result.data);
  } else {
    process.stderr.write("SoroushTechCraft CLI\n\nCommands:\n  stc search <query>\n  stc posts [page]\n  stc post <id>\n  stc pages\n");
    process.exitCode = 2;
  }
} catch (error) {
  process.stderr.write(JSON.stringify({
    error: error.name || "Error",
    message: error.message,
    status: error.status,
    code: error.code
  }, null, 2) + "\n");
  process.exitCode = 1;
}
