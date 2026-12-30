import React from 'react'
import { Link } from 'react-router'
import useAuth from '../hooks/useAuth'

const Login = () => {
  const { register, handleSubmit, handleLogin, navigate, errors, isSubmitting, clearErrors, setError } = useAuth()

  const onSubmit = async (data) => {
    clearErrors('root')
    try {
      await handleLogin(data)
      navigate('/home')
    } catch (error) {
      setError('root.server', {
        type: 'server',
        message: error.response?.data?.message || error.message || 'Unable to sign in. Please try again.'
      })
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12 text-black">
      <section className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 sm:p-10">

        <div className="mb-8">
          <h1 className="text-2xl font-bold">Sign in to your account</h1>
          <p className="mt-2 text-sm text-gray-600">Enter your details to continue.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <label className="block text-sm font-medium text-gray-700">
            Email address
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded border border-gray-300 bg-white px-4 py-3 text-black outline-none placeholder:text-gray-400 focus:border-black"
              {...register('email', {
                required: 'Email address is required.',
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: 'Enter a valid email address.'
                }
              })}
            />
            {errors.email && <span className="mt-1 block text-sm text-gray-700">{errors.email.message}</span>}
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Password
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              className="mt-2 w-full rounded border border-gray-300 bg-white px-4 py-3 text-black outline-none placeholder:text-gray-400 focus:border-black"
              {...register('password', { required: 'Password is required.' })}
            />
            {errors.password && <span className="mt-1 block text-sm text-gray-700">{errors.password.message}</span>}
          </label>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" name="remember" className="size-4 accent-black" />
              Remember me
            </label>
            <button type="button" className="font-medium text-black underline underline-offset-2">
              Forgot password?
            </button>
          </div>

          {errors.root?.server && (
            <p role="alert" className="text-sm text-gray-700">{errors.root.server.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-black px-4 py-3 font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-500"
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-black underline underline-offset-2">
            Create one
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Login
