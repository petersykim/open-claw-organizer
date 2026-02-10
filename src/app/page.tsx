export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center gap-6 p-8">
        <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
          Hello World
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          OpenClaw Mission Control Dashboard
        </p>
        <p className="text-sm text-zinc-500">
          NextJS + Convex setup complete!
        </p>
      </main>
    </div>
  );
}
