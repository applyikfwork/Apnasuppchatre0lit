import AuthPage from '../AuthPage';

export default function AuthPageExample() {
  return <AuthPage onAuth={(email, isAdmin) => console.log('Auth:', email, isAdmin)} />;
}
