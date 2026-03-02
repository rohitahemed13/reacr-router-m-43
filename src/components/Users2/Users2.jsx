import React from 'react';
import { use } from 'react';
const Users2 = ({usersPromise}) => {
     const user = use(usersPromise);
     console.log('users from suspense data', user);
   
    return (
        <div>
            <h2>This users2</h2>
        </div>
    );
};

export default Users2;