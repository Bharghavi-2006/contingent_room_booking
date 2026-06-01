import Head from "next/head";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function Login() {
  const googleLoginUrl = `${apiUrl}/auth/google?redirect=${encodeURIComponent(
    "http://localhost:3000/Login",
  )}`;

  return (
    <>
      <Head>
        <title>Login</title>
        <meta
          name="description"
          content="Sign in to the contingent room booking system."
        />
      </Head>

      <main className="min-h-screen bg-[#f7f4ee] text-stone-950">
        {/* <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]"> */}
          {/* <section className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:px-16">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-700 text-lg font-bold text-white">
                CR
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800">
                  Contingent
                </p>
                <p className="text-sm text-stone-600">Room Booking</p>
              </div>
            </div>

            <div className="my-16 max-w-2xl">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-800">
                Workspace access
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl lg:text-6xl">
                Book rooms, manage approvals, and keep schedules clear.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
                Sign in with your approved organization account to view
                available rooms, manage reservations, and access admin tools.
              </p>
            </div>

            <div className="grid gap-4 text-sm text-stone-700 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold text-stone-950">8h</p>
                <p>Secure session window</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-stone-950">Role</p>
                <p>Admin and user access</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-stone-950">Google</p>
                <p>Organization sign-in</p>
              </div>
            </div>
          </section> */}

          <section className="flex items-center h-full justify-center bg-white px-6 py-12 shadow-[0_0_80px_rgba(41,37,36,0.12)] sm:px-10">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <p className="text-sm font-medium text-emerald-800">
                  Welcome back user
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">
                  Sign in to book rooms
                </h2>
                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Use the Google account that has been added to the room booking
                  allowlist.
                </p>
              </div>

              <a
                href={googleLoginUrl}
                className="flex h-12 w-full items-center justify-center gap-3 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm font-bold text-emerald-800">
                  G
                </span>
                Continue with Google
              </a>

              {/* <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-stone-200" />
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-stone-400">
                  Access
                </span>
                <div className="h-px flex-1 bg-stone-200" />
              </div> */}

              {/* <form className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-stone-800"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    className="mt-2 h-12 w-full rounded-md border border-stone-300 bg-white px-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-stone-800"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="mt-2 h-12 w-full rounded-md border border-stone-300 bg-white px-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-100"
                  />
                </div>

                <button
                  type="button"
                  className="h-12 w-full rounded-md border border-stone-300 bg-stone-50 px-4 text-sm font-semibold text-stone-500"
                >
                  Email sign-in coming soon
                </button>
              </form> */}

              {/* <p className="mt-8 text-center text-xs leading-5 text-stone-500">
                Authentication is handled securely by the backend using an
                HTTP-only session cookie and role-based access.
              </p> */}
            </div>
          </section>
        {/* </div> */}
      </main>
    </>
  );
}
