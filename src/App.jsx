import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";

import AppRoutes from "./routes/AppRoutes";

import "./styles/global.css";

function App() {

  return (
    <>

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="app-content">

        {/* NAVBAR */}
        <Navbar />

        {/* PAGE ROUTES */}
        <AppRoutes />

      </div>

    </>
  );
}

export default App;