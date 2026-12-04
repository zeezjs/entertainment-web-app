function Signup() {
  return (
    <main className="flex min-h-screen flex-col items-center px-6 pt-[9.65vh]">
      <img
        src="/assets/login-logo.svg"
        alt=""
        aria-hidden="true"
        width="32"
        height="26"
        className="block"
      />

      <section aria-labelledby="login-heading" className="mt-[10.25vh] w-full max-w-[400px] rounded-[20px] bg-semi-dark-blue px-8 py-8">
        <h1 id="login-heading" className="text-[32px] font-light leading-10 tracking-[-0.5px]">
          Sign Up
        </h1>

        <form className="mt-10">
          <label className="sr-only" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            required
            className="block h-[37px] w-full border-0 border-b border-solid border-greyish-blue bg-transparent px-3 pt-0 pb-4 text-[15px] font-light leading-normal text-white placeholder:text-white/50 focus:border-red focus:outline-none"
          />

          <label className="sr-only" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            required
            className="mt-6 block h-[37px] w-full border-0 border-b border-solid border-greyish-blue bg-transparent px-3 pt-0 pb-4 text-[15px] font-light leading-normal text-white placeholder:text-white/50 focus:border-red focus:outline-none"
          />

           <label className="sr-only" htmlFor="password">
            Repeat Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Repeat password"
            autoComplete="current-password"
            required
            className="mt-6 block h-[37px] w-full border-0 border-b border-solid border-greyish-blue bg-transparent px-3 pt-0 pb-4 text-[15px] font-light leading-normal text-white placeholder:text-white/50 focus:border-red focus:outline-none"
          />

          <button type="submit" className="mt-10 h-12 w-full rounded-md bg-red text-[15px] font-light text-white transition-colors hover:bg-white hover:text-dark-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-[15px] font-light leading-[19px]">
          Already have an account?{" "}
          <a className="text-red hover:underline" href="/login">
            Log In
          </a>
        </p>
      </section>
    </main>
  );
}

export default Signup;