import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv, type Plugin } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Splits server library chunks per entry, so a route only loads the library code it uses.
function entriesAwareServerChunks(): Plugin {
  return {
    name: "entries-aware-server-chunks",
    applyToEnvironment: (environment) => environment.name === "nitro",
    outputOptions(output) {
      if (typeof output.codeSplitting !== "object") return;
      for (const group of output.codeSplitting.groups ?? []) group.entriesAware ??= true;
    },
  };
}

// Server-only settings for `vite dev` (production loads .env itself). Not VITE_*, so they never
// reach the browser bundle.
const SERVER_ENV = [
  "BASE_ENDPOINT",
  "BASE_API_KEY",
  "LEAD_FUNNEL",
  "LEAD_AUTOLOGIN_HOSTS",
  "LEADS_LOG_ENDPOINT",
  "LEADS_LOG_API_KEY",
  "DEV_IP_ADDRESS",
];

export default defineConfig(({ command, mode }) => {
  if (command === "serve") {
    const env = loadEnv(mode, process.cwd(), "");
    for (const key of SERVER_ENV) if (env[key]) process.env[key] ??= env[key];
  }
  return {
    server: { port: 8080 },
    css: { transformer: "lightningcss" },
    resolve: {
      dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // Use src/server.ts (our SSR error wrapper) as the server entry.
        server: { entry: "server" },
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      // Builds a Node server, like brasil-bullion on the VPS; NITRO_PRESET selects another host.
      command === "build" && [nitro({ defaultPreset: "node-server" }), entriesAwareServerChunks()],
      viteReact(),
    ],
  };
});
