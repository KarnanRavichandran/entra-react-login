import { useMsal } from "@azure/msal-react";

function Dashboard() {
  const { instance, accounts } = useMsal();

  const handleLogout = () => {
    instance.logoutRedirect();
  };

  return (
    <div>
      <h1>Login Success 🎉</h1>
      <p>Welcome {accounts[0]?.username}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
