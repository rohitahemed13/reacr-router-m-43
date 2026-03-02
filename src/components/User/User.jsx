import React, { Suspense, useState } from 'react';
import { Link } from 'react-router';
import UserDetails2 from '../UserDetails2/UserDetails2';

const User = ({user}) => {
    const[detailsInfo, setDetailsInfo] = useState(false)
    const {id, name, email, phone} = user;
const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    const userStyle = {
        border :'2px solid yellow',
        margin : '10px',
        borderRadius : '10px',
        padding : '10px'
}
    return (
        <div style={ userStyle}>
            <h2>Name : {name}</h2>
            <p>Emailk : {email}</p>
            <p>Phone : {phone}</p>
            <Link to={`/users/${id}`}>Show Details</Link>
            <button onClick={()=>setDetailsInfo(!detailsInfo)}>{detailsInfo ? 'Hide ' :'details '} info </button>
         {
            detailsInfo && <Suspense fallback={<span>Loading....</span>}>
               <UserDetails2 userPromise={userPromise}></UserDetails2>
            </Suspense>
         }
        </div>
    );
};

export default User;