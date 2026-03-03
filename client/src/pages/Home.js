import { useEffect, useState } from "react";
import axios from "axios";
import { FaHome, FaUserFriends, FaBell, FaSearch } from "react-icons/fa";
import "../styles/Home.css";

function Home() {

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3001/posts")
      .then(res => setPosts(res.data));
  }, []);

  const createPost = () => {
    if (!title || !postText) {
      alert("Please fill all fields");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      postText,
      image: image ? URL.createObjectURL(image) : null
    };

    setPosts([newPost, ...posts]);

    setTitle("");
    setPostText("");
    setImage(null);
  };

  return (
    <div className="appLayout">

      {/* ===== NAVBAR ===== */}
      <div className="navbar">

        <div className="logo">
          Mukhyakitab
        </div>

        <div className="searchBar">
          <FaSearch className="searchIcon" />
          <input placeholder="Search friends..." />
        </div>

        <div className="navIcons">
          <FaHome />
          <FaUserFriends />
          <FaBell />
        </div>

      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="mainContent">

        {/* ===== SIDEBAR ===== */}
        <div className="sideBar">

          <div className="profileSection">
            <img src="https://i.pravatar.cc/80" alt="profile" />
            <h4>Your Name</h4>
          </div>

          <p>📊 Dashboard</p>
          <p>🏠 Home</p>
          <p>👤 Profile</p>
          <p>❤️ Friends</p>
          <p>⚙ Settings</p>
        </div>

        {/* ===== FEED ===== */}
        <div className="feedArea">

          <div className="createPostBox">

            <input
              placeholder="Title"
              value={title}
              onChange={(e)=>setTitle(e.target.value)}
            />

            <textarea
              placeholder="What's on your mind?"
              value={postText}
              onChange={(e)=>setPostText(e.target.value)}
            ></textarea>

            {/* Hidden file input */}
            <input
              type="file"
              id="imageUpload"
              style={{ display: "none" }}
              onChange={(e)=>setImage(e.target.files[0])}
            />

            <div className="postButtons">

              <button
                className="imageBtn"
                onClick={() => document.getElementById("imageUpload").click()}
              >
                📷 Insert Image
              </button>

              <button onClick={createPost}>
                Create Post
              </button>

            </div>

          </div>

          {posts.map(post => (
            <div className="postCard" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.postText}</p>

              {post.image && (
                <img src={post.image} alt="post" className="postImage" />
              )}

              <div className="postActions">
                ❤️ Like • 💬 Comment • 🔗 Share
              </div>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Home;