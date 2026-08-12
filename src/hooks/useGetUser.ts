import { useQuery } from '@apollo/client/react';
import { UserState } from '../types/user';
import auth from '../services/queries/auth';

export function useGetUser(): UserState {
  const response = useQuery(auth);
  return {
    isLogedIn: true,
    role: 'GUEST',
    token: '',
  };
}
