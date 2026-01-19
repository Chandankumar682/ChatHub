import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AppContextProvider from "../../context/AppContext";
import "react-toastify/dist/ReactToastify.css";

const AppLayout = () => {
  return (
    <AppContextProvider>
      <ToastContainer />
      <Outlet />
    </AppContextProvider>
  );
};

export default AppLayout;
