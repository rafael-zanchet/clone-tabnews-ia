import { spawn } from "node:child_process";
import { createServer, connect } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const nextCli = resolve(projectRoot, "node_modules/next/dist/bin/next");
const vitestCli = resolve(projectRoot, "node_modules/vitest/vitest.mjs");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

nextEnv.loadEnvConfig(projectRoot, true);

function run(command, args, options = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      stdio: "inherit",
      ...options,
    });

    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (code === 0) {
        resolvePromise();
      } else {
        reject(new Error(`${command} exited with ${signal ?? code}`));
      }
    });
  });
}

async function findAvailablePort() {
  const listener = createServer();

  await new Promise((resolvePromise, reject) => {
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", resolvePromise);
  });

  const { port } = listener.address();
  await new Promise((resolvePromise, reject) => {
    listener.close((error) => {
      if (error) {
        reject(error);
      } else {
        resolvePromise();
      }
    });
  });

  return port;
}

async function waitForServer(server, port) {
  const deadline = Date.now() + 30_000;
  let spawnError;
  server.once("error", (error) => {
    spawnError = error;
  });

  while (Date.now() < deadline) {
    if (spawnError) {
      throw spawnError;
    }

    if (server.exitCode !== null) {
      throw new Error(`Next.js server exited with code ${server.exitCode}`);
    }

    try {
      await new Promise((resolvePromise, reject) => {
        const socket = connect(port, "127.0.0.1");
        socket.once("connect", () => {
          socket.destroy();
          resolvePromise();
        });
        socket.once("error", reject);
      });
      return;
    } catch {
      await delay(250);
    }
  }

  throw new Error("Timed out waiting for the Next.js server to start.");
}

async function stopServer(server) {
  if (
    !server ||
    server.pid === undefined ||
    server.exitCode !== null ||
    server.signalCode !== null
  ) {
    return;
  }

  const exited = new Promise((resolvePromise) => {
    server.once("exit", resolvePromise);
  });
  server.kill("SIGTERM");

  const stopped = await Promise.race([
    exited.then(() => true),
    delay(5_000).then(() => false),
  ]);

  if (!stopped && server.exitCode === null && server.signalCode === null) {
    server.kill("SIGKILL");
    await exited;
  }
}

let server;

try {
  await run(npmCommand, ["run", "build"]);

  const port = await findAvailablePort();
  server = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: projectRoot,
      stdio: "inherit",
    },
  );
  await waitForServer(server, port);

  await run(process.execPath, [vitestCli, "run"], {
    env: {
      ...process.env,
      TEST_BASE_URL: `http://127.0.0.1:${port}`,
    },
  });
} finally {
  await stopServer(server);
}
