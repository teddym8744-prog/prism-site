import express from "express";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";

const require = createRequire(import.meta.url);
const { epoxyPath } = require("@mercuryworkshop/epoxy-transport");
const { scramjetPath } = require("@useinterstellar/scramjet/path");
const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(here, "public");
const port = Number(process.env.PORT || 3000);
const accessPassword = process.env.ACCESS_PASSWORD || "";

if (process.env.NODE_ENV === "production" && !accessPassword) {
  throw new Error("Set ACCESS_PASSWORD before deploying Prism as a public site.");
}

const app = express();
app.disable("x-powered-by");

// Optional HTTP Basic auth; in production the password is mandatory.
if (accessPassword) {
  const accessUser = process.env.ACCESS_USER || "prism";
  const expected = Buffer.from(`${accessUser}:${accessPassword}`);
  app.use((req, res, next) => {
    const header = req.headers.authorization || "";
    const supplied = header.startsWith("Basic ") ? Buffer.from(header.slice(6), "base64") : Buffer.alloc(0);
    const valid = supplied.length === expected.length && timingSafeEqual(supplied, expected);
    if (valid) return next();
    res.setHeader("WWW-Authenticate", 'Basic realm="Prism", charset="UTF-8"');
    res.status(401).type("text/plain").send("Password required");
  });
}

// Prism serves the Scramjet, BareMux, and Epoxy assets locally; browsing traffic uses the configured remote Wisp URL.
app.use(express.static(publicDir, { extensions: ["html"], index: "index.html" }));
app.use("/scramjet-assets/", express.static(scramjetPath, { setHeaders: noCacheServiceWorker }));
app.use("/epoxy/", express.static(epoxyPath));
app.use("/baremux/", express.static(baremuxPath));
app.get("/health", (_req, res) => res.json({ ok: true, service: "prism" }));

function noCacheServiceWorker(res, filePath) {
  if (filePath.endsWith(".js")) res.setHeader("Cache-Control", "no-cache");
}

const httpServer = createServer(app);
httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Prism is listening on port ${port}`);
});

function shutdown() {
  httpServer.close(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
