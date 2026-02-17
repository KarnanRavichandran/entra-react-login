import { useIsAuthenticated } from "@azure/msal-react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const isAuthenticated = useIsAuthenticated();

  return isAuthenticated ? <Dashboard /> : <Login />;
}

export default App;
