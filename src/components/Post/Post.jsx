import React from 'react';
import { Link, useNavigate } from 'react-router';

const Post = ({post}) => {
    const{id, title, body} = post;
    const navigate = useNavigate();
    const handleClick = ()=>{
        navigate('/');
    }
    return (
        <div style={{border:'2px solid green'}}>
            <h5>ID: {id}</h5>
            <p>Body : {body}</p>
            <p>Title : {title}</p>
            <Link to={`/posts/${id}`}> <button>Show Post</button></Link>
             <button onClick={handleClick }>Go Back</button>
        </div>
    );
};

export default Post;