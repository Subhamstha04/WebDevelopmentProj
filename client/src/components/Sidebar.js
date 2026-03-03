function Sidebar() {
  return (
    <div className="sidebar">

      <div className="profileSection">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
        />
        <h4>Your Name</h4>
      </div>

      <div className="menu">
        <p>📊 Dashboard</p>
        <p>🏠 Home</p>
        <p>👤 Profile</p>
        <p>❤️ Friends</p>
        <p>⚙ Settings</p>
      </div>

    </div>
  );
}

export default Sidebar;