function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-2xl px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">CHRISYSTEMATIXX</h1>
        <p className="mt-4 text-neutral-600">
          Portfolio by Christopher Panoy. React + Node + MariaDB on Railway/Vercel.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-md bg-black text-white hover:bg-neutral-800"
          >
            View Projects
          </a>
          <a
            href="/admin"
            className="px-5 py-2.5 rounded-md border border-neutral-300 hover:bg-neutral-50"
          >
            Admin Login
          </a>
        </div>
      </div>
    </main>
  )
}

export default App
