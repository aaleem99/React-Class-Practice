import { useState, type ChangeEvent, type FormEvent } from 'react'

const SignUpForm = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleUserInput = (e: ChangeEvent<HTMLInputElement>) => {
    setUser((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('user', user)
  }

  const { name, email, password, confirmPassword } = user

  return (
    <section>
      <h2>Sign up</h2>
      <form action="" className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          name="name"
          onChange={handleUserInput}
          placeholder="type your name"
        />
        <input
          type="email"
          value={email}
          name="email"
          onChange={handleUserInput}
          placeholder="type your email"
        />
        <input
          type="password"
          value={password}
          name="password"
          onChange={handleUserInput}
          placeholder="type your password"
        />
        <input
          type="password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={handleUserInput}
          placeholder="confirm password"
        />
        <button>Sign up</button>
      </form>
    </section>
  )
}

export default SignUpForm
