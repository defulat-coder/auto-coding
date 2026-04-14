import { useCounterStore } from "./store/counter"

export default function App() {
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)

  return (
    <main className="min-h-screen px-6 py-10 text-slate-100 md:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl flex-col justify-between gap-10 rounded-[2rem] border border-white/10 bg-slate-950/50 p-8 shadow-2xl shadow-cyan-950/20 backdrop-blur md:p-12">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">
              Fullstack bootstrap
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
                React 19 frontend and async FastAPI backend, ready for real work.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                This starter wires Vite, Tailwind 4, React Query, Zustand, FastAPI,
                SQLAlchemy asyncio, aiomysql, Langfuse, Loguru, and HTTP clients into
                one clean workspace.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-cyan-400/20 bg-cyan-400/10 p-6">
            <p className="text-sm text-cyan-200">Zustand demo state</p>
            <p className="mt-3 text-5xl font-semibold">{count}</p>
            <button
              type="button"
              onClick={increment}
              className="mt-6 inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Increment state
            </button>
          </div>
        </section>

        <section className="grid gap-4 border-t border-white/10 pt-8 text-sm text-slate-300 md:grid-cols-3">
          <article>
            <p className="text-slate-500">Frontend</p>
            <p className="mt-2">`pnpm dev` starts the Vite client with Tailwind 4.</p>
          </article>
          <article>
            <p className="text-slate-500">Backend</p>
            <p className="mt-2">`uv run uvicorn app.main:app --reload` starts the API.</p>
          </article>
          <article>
            <p className="text-slate-500">Next step</p>
            <p className="mt-2">Add business modules under `features/` and `services/`.</p>
          </article>
        </section>
      </div>
    </main>
  )
}
