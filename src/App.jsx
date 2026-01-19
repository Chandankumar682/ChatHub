import { useContext, useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./config/firebase";
import { AppContext } from "./context/AppContext";

const App = () => {
  const navigate = useNavigate();
  const { loadUserData, setChatUser, setMessagesId } =
  useContext(AppContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        loadUserData(user.uid);
      } else {
        setChatUser(null);
        setMessagesId(null);
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      <Outlet />
    </>
  );
};

export default App;
