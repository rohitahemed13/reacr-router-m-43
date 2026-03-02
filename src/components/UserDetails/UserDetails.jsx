import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const user = useLoaderData();
    const {name, website} = user;
    const useStyle = {
        border: '2px solid red',
        margin: '10px',
        borderRadius : '10px',
        pading : '10px'
    }
    return (
        <div style={useStyle }>
            <h2>user Details </h2>
            <h5>Name : {name}</h5>
            <p>Website : {website}</p>
        </div>
    );
};

export default UserDetails;