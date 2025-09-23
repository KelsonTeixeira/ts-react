import { useEffect, useState } from 'react';

import { UserForm } from './components/UserForm';
import { userService } from './services/UserService';


import type { JSX } from 'react';
import type { UserProps } from './types/User';
import type { UserFormProps } from './types/UserFormProps';
import { UserList } from './components/UserList';

const App = (): JSX.Element => {
  const [users, setUsers] = useState<UserProps[]>([]);

  useEffect(() => { loadUsers() }, []);

  async function loadUsers() {
    const response = await userService.getAll();
    setUsers(response.data);
  }

  const addUser = async (data: UserFormProps) => {
    const response = await userService.create(data);
    setUsers([...users, response.data]);
  }

  const deleteUser = async (id: string) => {
    await userService.delete(id);
    setUsers(users.filter(user => user.id !== id));
  };

  return (<div className='w-full min-h-screen bg-gray-900 flex justify-center px-4'>
    <main className="my-10 w-full md:max-w-2xl">
      <h1 className="text-4xl font-medium text-center text-white">Users</h1>
      <UserForm onAdd={addUser} />
      <UserList users={users} onDelete={deleteUser} />
    </main>
  </div>);
};

export default App;