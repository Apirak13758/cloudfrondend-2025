import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
export default function SignIn(){
  const { signIn } = useAuth();
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const handleSubmit=async e=>{e.preventDefault(); try{await signIn(username,password); alert('Login success!');}catch(err){setError(err.message);}};
  return <form onSubmit={handleSubmit}>
  <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username"/>
  <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password"/>
  <button type="submit">Login</button>
  {error && <p style={{color:'red'}}>{error}</p>}
  </form>;
}