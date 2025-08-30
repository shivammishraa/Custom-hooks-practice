import useForm from '../hooks/useForm';

export default function Signup() {
  const { values, handleChange, resetForm } = useForm({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Signup Data:', values);
    resetForm();
  };

  return (
    <div className="container">
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        required
      />
      <input
        name="password"
        value={values.password}
        onChange={handleChange}
        placeholder="Password"
        type="password"
        required
      />
      <button type="submit">Create Account</button>
    </form>
    </div>
  );
}