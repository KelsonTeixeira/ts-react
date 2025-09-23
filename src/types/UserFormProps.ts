export interface UserFormProps {
  name?: string;
  email?: string;
};

export interface UserFormFunctionProps {
  onAdd: (data: UserFormProps) => void
}