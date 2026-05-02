import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../../components/Navbar";

const UserPageIndex = () => {
  const [filterText, setFilterText] = useState("");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Navbar logout={logout} />
      <Outlet context={[filterText, setFilterText]} />
    </>
  );
};

export default UserPageIndex;