import { useAuth as useAuthContext } from '../contexts/AuthContext.jsx';

export const useAuth = () => {
  const {
    user,
    login,
    register,
    logout,
    loading,
    updateUser,
    isAuthenticated,
    isAdmin,
    isEditor,
    isContributor
  } = useAuthContext();
  
  return {
    user,
    login,
    register,
    logout,
    loading,
    updateUser,
    isAuthenticated,
    isAdmin,
    isEditor,
    isContributor
  };
};