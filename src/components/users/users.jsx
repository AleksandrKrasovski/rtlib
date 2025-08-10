import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const resp = await axios.get('https://jsonplaceholder.typicode.com/users');
      setUsers(resp.data)
    } catch (e) {}
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <div>
      {users.map(user => <div key={user.id} data-testid="user-item">{user.name}</div>)}
    </div>
  );
};

export default Users;
