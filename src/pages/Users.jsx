import React from 'react'
import UseFetch from '../hooks/UseFetch';

const Users = () => {
  const { data, loading, error } = UseFetch('https://jsonplaceholder.typicode.com/users');

  if (loading) return <h3>Loading...</h3>
  if (error) return <p>Error Loading Response Users</p>
  return (
    <div className='container'>
      <h2>Users</h2>
      {data.slice(0, 10).map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default Users