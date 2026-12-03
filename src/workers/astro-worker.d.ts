// Ambient module declaration for the Astro Cloudflare SSR worker bundle
// produced by `astro build` (`dist/_worker.js/index.js`), allowing `tsc --noEmit`
// (`make check`) to type-check `src/workers/entry.ts` on a clean tree prior to build.
declare module '*dist/_worker.js/index.js' {
  type AstroWorkerFetch = (request: Request, env: unknown, ctx: unknown) => Promise<Response>;

  interface AstroWorkerModule {
    fetch?: AstroWorkerFetch;
    default?: AstroWorkerFetch | { fetch?: AstroWorkerFetch };
  }

  const astroWorker: AstroWorkerModule;
  export default astroWorker;
}
