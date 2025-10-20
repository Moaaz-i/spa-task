import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const Layout = () => {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: "92px" }}>
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
