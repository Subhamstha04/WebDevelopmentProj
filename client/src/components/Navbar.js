import { FaHome, FaUserFriends, FaBell, FaFacebookMessenger } from "react-icons/fa";

function Navbar() {
  return (
    <div className="navbar">

      <div className="logo">
        Mukhyakitab
      </div>

      <div className="searchBar">
        <input placeholder="Search friends..." />
      </div>

      <div className="navIcons">
        <FaHome />
        <FaUserFriends />
        <FaBell />
      </div>

    </div>
  );
}

export default Navbar;