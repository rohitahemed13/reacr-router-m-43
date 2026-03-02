import React from 'react';
import { use } from 'react';
const UserDetails2 = ({userPromise}) => {
    const {username,name} = use(userPromise);
    
    return (
        <div>
            <p> <small>User Naame : {username}</small></p>
            <p>{name}</p>
            
        </div>
    );
};

export default UserDetails2;