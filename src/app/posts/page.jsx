import React from 'react'

const postPromise = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts')
    return data.json();
    
}
const PostPage = async () => {
    //     const data = await fetch('https://jsonplaceholder.typicode.com/posts')
    //   const posts = await data.json()
    const posts=await postPromise();
    
    return (
        <div>Post page: {posts.length}</div>
    )
}

export default PostPage