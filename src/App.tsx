import { FiTrash } from 'react-icons/fi';
import { useEffect, useState, useRef } from 'react';
import type { JSX, FormEvent } from 'react';

import api from './services/api';

interface UserProps {
  id: string; 
  name: string;
  email: string;
  status: boolean;
};

const App = (): JSX.Element => {
  const [users, setUsers] = useState<UserProps[]>([]);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const response = await api.get('/users');
    setUsers(response.data);
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value;
    const email = emailRef.current?.value;

    if (!name || !email) {
      alert('Please, fill in all fields!');
      return;
    }

    const response = await api.post('/users', {
      name,
      email
    });

    setUsers([...users, response.data]);

    if (nameRef.current) nameRef.current.value = '';
    if (emailRef.current) emailRef.current.value = '';
  };

  const deleteUser = async (id: string) => {
    await api.delete(`/users/${id}`);

    setUsers(users.filter(user => user.id !== id));
  };

  return (<div className='w-full min-h-screen bg-gray-900 flex justify-center px-4'>
    <main className="my-10 w-full md:max-w-2xl">
      <h1 className="text-4xl font-medium text-center text-white">Users</h1>

      <form className="flex flex-col my-6" onSubmit={handleSubmit}>
        <label htmlFor="name" className="text-white">Name:</label>
        <input
          required
          type="text"
          ref={nameRef}
          name="name" id="name"
          placeholder="Insert user name"
          className="w-full mb-5 p-2 rounded bg-white text-gray-900"
        />
        <label htmlFor="email" className="text-white">Email:</label>
        <input
          required
          type="text"
          ref={emailRef}
          name="email" id="email"
          placeholder="Insert user email"
          className="w-full mb-5 p-2 rounded bg-white text-gray-900"
        />
        <button type="submit" value='Add' className="w-full p-2 rounded cursor-pointer bg-green-500 text-gray-900 font-medium">Add User</button>
      </form>

      <section className="flex flex-col gap-4">
        {users.map(user => (
          <article key={user.id} className="w-full bg-white rounded p-2 relative hover:scale-105 duration-100">
            <p><span className="font-medium">Name:</span> {user.name}</p>
            <p><span className="font-medium">Email:</span> {user.email}</p>
            <p><span className="font-medium">Status:</span> {user.status ? 'Active' : 'Inactive'}</p>
            <button onClick={() => deleteUser(user.id)} value={user.id} className="text-white bg-red-500 p-1 rounded cursor-pointer absolute top-2 right-2">
              <FiTrash size={18} />
            </button>
          </article>
        ))}
      </section>
    </main>
  </div>);
};

export default App;