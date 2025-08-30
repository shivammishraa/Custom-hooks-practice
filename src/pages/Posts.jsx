import React from 'react'
import UseFetch from '../hooks/UseFetch';


const Posts = () => {
    const {data, loading, error} = UseFetch('https://jsonplaceholder.typicode.com/posts');

    if(loading) return <h3>Loading...</h3>
    if (error) return <p>Error Loading Response Posts</p>
  return (
    <div className='container'>
        <h2>Posts</h2>
        {data.slice(0,10).map((post)=>(
            <div key={post.id}>{post.title}</div>
        ))}
    </div>
  )
}

export default Posts