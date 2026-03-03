function PostCard({ post }) {
  return (
    <div className="postCard">
      <p>{post.text}</p>

      {post.image && (
        <img src={post.image} alt="post" />
      )}

      <div className="postActions">
        ❤️ Like  •  💬 Comment  •  🔗 Share
      </div>
    </div>
  );
}

export default PostCard;