import { gql } from '@apollo/client';
import { AuthenticationPayload } from '../../types/user';
export default gql`
  query Authenticate {
    authenticate(payload: AuthneticationPayload) {
      id
      username
      role
    }
  }
`;
