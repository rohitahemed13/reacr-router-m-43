import React from 'react';
import { useLoaderData } from 'react-router';
import Post from '../Post/Post';

const Posts = () => {
    const posts = useLoaderData();
    
    return (
        <div>
            <h2>these are my post : {posts.length}</h2>
            {
                posts.map(post => <Post post={post} ></Post>)
            }
        </div>
    );
};

export default Posts;