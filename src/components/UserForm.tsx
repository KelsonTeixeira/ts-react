import { useRef } from "react";

import type { FormEvent, JSX } from 'react';
import type { UserFormFunctionProps } from "../types/UserFormProps";

export const UserForm = ({ onAdd }: UserFormFunctionProps): JSX.Element => {
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value;
    const email = emailRef.current?.value;

    onAdd({ name, email });

    if (nameRef.current) nameRef.current.value = '';
    if (emailRef.current) emailRef.current.value = '';
  };

  return (
    <form className="flex flex-col my-6" onSubmit={handleSubmit} >
      <label htmlFor="name" className="text-white" > Name: </label>
      < input
        required
        type="text"
        ref={nameRef}
        name="name" id="name"
        placeholder="Insert user name"
        className="w-full mb-5 p-2 rounded bg-white text-gray-900"
      />
      <label htmlFor="email" className="text-white" > Email: </label>
      < input
        required
        type="text"
        ref={emailRef}
        name="email" id="email"
        placeholder="Insert user email"
        className="w-full mb-5 p-2 rounded bg-white text-gray-900"
      />
      <button type="submit" value='Add' className="w-full p-2 rounded cursor-pointer bg-green-500 text-gray-900 font-medium" > Add User </button>
    </form>
  );
}