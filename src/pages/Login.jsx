import React from 'react'
import useForm from '../hooks/useForm'

const Login = () => {
  const { values, handleChange, resetForm } = useForm({ email: '', password: '' })

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(values);
    resetForm();
  };

  return (
     <div className="container">
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type='email'
        value={values.email}
        name='email'
        placeholder='Enter Your Email...'
        onChange={handleChange}
        required
      />
      <input
        type='password'
        name='password'
        value={values.password}
        placeholder='Enter Your Password'
        onChange={handleChange}
        required
      />
      <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default Login