/** Checks both servers from the outside, without an account. Reads only. */
import { json } from "./lib.mjs";

const leo = json("contract/leo.json");
const signals = json("contract/revexa-signals.json");
const errors = [];
const ok = (what, pass) => { console.log(`${pass ? "ok  " : "FAIL"} ${what}`); if (!pass) errors.push(what); };
const options = { signal: AbortSignal.timeout(30_000) };
const list = (url) => fetch(url, {
  ...options,
  method: "POST",
  headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
});

try {
  const open = await (await list(signals.server)).json();
  const names = (open.result?.tools ?? []).map((t) => t.name).sort().join();
  ok("Revexa Signals lists the tools in contract/", names === signals.tools.map((t) => t.name).sort().join());

  const closed = await list(leo.server);
  ok("Leo asks for sign-in", closed.status === 401);
  const meta = /resource_metadata="([^"]+)"/.exec(closed.headers.get("www-authenticate") ?? "")?.[1];
  ok("Leo says where to sign in", Boolean(meta));
  if (meta) {
    const resource = await (await fetch(meta, options)).json();
    ok("The sign-in information is for Leo", resource.resource === leo.server && resource.authorization_servers?.length > 0);
  }
} catch (e) {
  ok(`The servers answer (${e.message})`, false);
}
process.exit(errors.length ? 1 : 0);
