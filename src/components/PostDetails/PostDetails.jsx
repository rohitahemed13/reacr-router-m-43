import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    const {title, body ,id} = post;
    return (
        <div style={{border:'2px solid red', margin:'10px', padding:'10px', borderRadius: '10px'}}>
            <h4> {id}</h4>
            <p>{body}</p>
            <p>{title}</p>
        </div>
    );
};

export default PostDetails;