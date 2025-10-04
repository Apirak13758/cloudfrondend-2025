import { Auth } from 'aws-amplify';
import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check authentication state when component mounts
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const currentUser = await Auth.currentAuthenticatedUser();
      setUser(currentUser);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (username, password) => {
    try {
      setError(null);
      const loggedUser = await Auth.signIn(username, password);
      setUser(loggedUser);
      return loggedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const signOut = async () => {
    try {
      await Auth.signOut();
      setUser(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const signUp = async (username, password, email) => {
    try {
      setError(null);
      const { user: newUser } = await Auth.signUp({
        username,
        password,
        attributes: {
          email,
        },
      });
      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const confirmSignUp = async (username, code) => {
    try {
      setError(null);
      await Auth.confirmSignUp(username, code);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    user,
    loading,
    error,
    signIn,
    signOut,
    signUp,
    confirmSignUp,
  };
};

// export const useAuth = () => {
//   const [user,setUser]=useState(null);
//   const signIn=async(username,password)=>{ const loggedUser=await Auth.signIn(username,password); setUser(loggedUser); return loggedUser; };
//   const signOut=async()=>{ await Auth.signOut(); setUser(null); };
//   return { user, signIn, signOut };
// };