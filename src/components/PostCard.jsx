function PostCard(props) {
  return (
    <div className="post-card">
      <div className="post-header">
        <img src={props.avatar} alt={props.name} />
        <div>
          <h4>{props.name}</h4>
          <p>2 hrs ago</p>
        </div>
      </div>

      <p className="post-text">{props.text}</p>

      <img
        className="post-image"
        src={props.postImage}
        alt="Post"
      />
    </div>
  );
}

export default PostCard;