import type { JSX } from "react";
import { UserCard } from "./UserCard";

import type { UserProps } from '../types/User';

interface UserListProps {
  users: UserProps[];
  onDelete: (id:string) => void;
};

export const UserList = ({users, onDelete }: UserListProps): JSX.Element => {

  return (
    <section className="flex flex-col gap-4">
      {users.map(user => (
        <UserCard key={user.id} user={user} onDelete={onDelete} />
      ))}
    </section>
  );
};