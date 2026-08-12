import {
  ApolloClient,
  ApolloLink,
  InMemoryCache,
  Observable,
  from,
} from '@apollo/client/core';
import { mockCards } from '../../data/mockCards';
import { useAuthStore } from '../../state/auth';

const mockLink = new ApolloLink(
  (operation, _forward) =>
    new Observable(observer => {
      const timer = setTimeout(() => {
        if (operation.operationName === 'Cards') {
          observer.next({ data: { cards: mockCards } });
          observer.complete();
        } else if (operation.operationName === 'Authenticate') {
          observer.next({
            data: {
              id: '123',
              username: 'AzoriousTSG',
              role: 'Collector',
            },
          });
        } else {
          observer.error(
            new Error(`Mock: no handler for "${operation.operationName}"`),
          );
        }
      }, 600);
      return () => clearTimeout(timer);
    }),
);

const authMiddleware = new ApolloLink((operation, forward) => {
  // add the authorization to the headers
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      authorization: useAuthStore.getState().user.token,
    },
  }));
  return forward(operation);
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([authMiddleware, mockLink]),
  cache: new InMemoryCache(),
});
