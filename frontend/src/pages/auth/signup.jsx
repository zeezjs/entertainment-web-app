import { Link } from "react-router-dom";
import AuthInput from "../../components/AuthInput.jsx";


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

        <form className="mt-10 flex flex-col gap-6">
          <AuthInput
            label="Email address"
            id="email"
            name="email"
            type="email"
            placeholder="Email address"
            autoComplete="email"
          />

          <AuthInput
            label="Password"
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            required
          />

           <AuthInput
            label="Repeat Password"
            id="repeat-password"
            name="repeat-password"
            type="password"
            placeholder="Repeat password"
            autoComplete="current-password"
            required
          />

          <button type="submit" className="mt-4 h-12 w-full rounded-md bg-red text-[15px] font-light text-white transition-colors hover:bg-white hover:text-dark-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-[15px] font-light leading-[19px]">
          Already have an account?
          <Link to = "/Login" className="text-red hover:underline ml-1">Log In</Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;