import { useState } from "react";
import PostCard from "./PostcardostCard";

function Feed() {

  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const createPost = () => {
    const newPost = {
      id: Date.now(),
      text,
      image: image ? URL.createObjectURL(image) : null
    };

    setPosts([newPost, ...posts]);
    setText("");
    setImage(null);
  };

  return (
    <div className="feed">

      <div className="createPost">
        <input
          placeholder="What's on your mind?"
          value={text}
          onChange={(e)=>setText(e.target.value)}
        />

        <input
          type="file"
          onChange={(e)=>setImage(e.target.files[0])}
        />

        <button onClick={createPost}>Post</button>
      </div>

      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}

    </div>
  );
}

export default Feed;