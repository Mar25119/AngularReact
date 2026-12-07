export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}

export interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: string;
  agree: boolean;
}