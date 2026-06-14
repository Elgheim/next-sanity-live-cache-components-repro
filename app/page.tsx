export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
        next-sanity Cache Components repro
      </p>
      <h1 className="text-4xl font-bold tracking-tight">SanityLive CSR bailout</h1>
      <p className="text-lg leading-8 text-gray-700">
        This page intentionally does not fetch Sanity content. The root layout only reads
        draftMode() and renders SanityLive directly under body with includeDrafts.
      </p>
    </main>
  )
}
