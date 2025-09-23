import { FiTrash } from 'react-icons/fi';

import type { JSX } from "react";
import type { UserProps } from '../types/User';

interface UserCardProps {
  user: UserProps;
  onDelete: (id:string) => void;
};

export const UserCard = ({user, onDelete }: UserCardProps): JSX.Element => {

  return (
    <article className="w-full bg-white rounded p-2 relative hover:scale-105 duration-100">
      <p><span className="font-medium">Name:</span> {user.name}</p>
      <p><span className="font-medium">Email:</span> {user.email}</p>
      <p><span className="font-medium">Status:</span> {user.status ? 'Active' : 'Inactive'}</p>
      <button onClick={() => onDelete(user.id)} value={user.id} className="text-white bg-red-500 p-1 rounded cursor-pointer absolute top-2 right-2">
        <FiTrash size={18} />
      </button>
    </article>
  );
}