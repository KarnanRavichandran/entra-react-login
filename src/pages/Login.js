import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../auth/authConfig";

function Login() {
  const { instance } = useMsal();

  const handleLogin = () => {
    instance.loginRedirect(loginRequest);
  };

  return (
    <div>
      <h2>Azure Entra Login</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
