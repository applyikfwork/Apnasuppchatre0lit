import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  return (
    <AdminDashboard
      adminEmail="xyzapplywork@gmail.com"
      onLogout={() => console.log('Admin logout')}
    />
  );
}
