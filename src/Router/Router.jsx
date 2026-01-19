import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/AppLayout/AppLayout";
import App from "../App";
import Chat from "../pages/Chat/Chat";
import ProfileUpdate from "../pages/ProfileUpdate/ProfileUpdate";
import Login from "../pages/Login/Login";

const Router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          { 
            index: true,
            element: <Login />
          },
          { 
            path: "chat", 
            element: <Chat /> },
          { 
            path: "profile", 
            element: <ProfileUpdate /> 
          },
        ],
      },
    ],
  },
]);

export default Router;
