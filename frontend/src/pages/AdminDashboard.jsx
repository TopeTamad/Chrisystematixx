import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Auth } from '../lib/api'

export default function AdminDashboard() {
  const navigate = useNavigate()
  useEffect(() => {
    if (!Auth.isAuthed()) navigate('/admin', { replace: true })
  }, [navigate])

  return (
    <main className="min-h-screen p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <button
          onClick={() => {
            Auth.logout()
            navigate('/admin', { replace: true })
          }}
          className="rounded-md border border-neutral-300 px-3 py-1.5 hover:bg-neutral-50"
        >
          Logout
        </button>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a href="#" className="rounded-lg border border-neutral-200 p-4 hover:bg-neutral-50">
          <h2 className="font-medium">Projects</h2>
          <p className="text-sm text-neutral-600">Create, edit, publish projects.</p>
        </a>
        <a href="#" className="rounded-lg border border-neutral-200 p-4 hover:bg-neutral-50">
          <h2 className="font-medium">Certificates</h2>
          <p className="text-sm text-neutral-600">Manage your certificates.</p>
        </a>
        <a href="#" className="rounded-lg border border-neutral-200 p-4 hover:bg-neutral-50">
          <h2 className="font-medium">Profile</h2>
          <p className="text-sm text-neutral-600">Update name, bio, avatar, socials.</p>
        </a>
        <a href="#" className="rounded-lg border border-neutral-200 p-4 hover:bg-neutral-50">
          <h2 className="font-medium">Contacts</h2>
          <p className="text-sm text-neutral-600">View messages sent from your site.</p>
        </a>
      </section>

      <p className="mt-6 text-sm text-neutral-500">
        Note: Admin features will work after you connect the database (Railway). For now, login will fail until the DB and admin user exist.
      </p>
    </main>
  )
}
