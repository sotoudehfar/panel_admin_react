import { Navigate } from 'react-router-dom';
import { useHasPermission } from '../../../hook/peromissionHook';

const PermComponent = ({ component, pTitle }) => {
  const hasPerm = useHasPermission(pTitle);

  return hasPerm ? component : <Navigate to="/" />;
};

export default PermComponent;
