function StoryCard(props) {
  return (
    <div
      className="story-card"
      style={{ backgroundImage: `url(${props.image})` }}
    >
      <img src={props.avatar} alt={props.name} />
      <p>{props.name}</p>
    </div>
  );
}

export default StoryCard;