import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StoryCard from "./components/StoryCard";
import PostCard from "./components/PostCard";
import RightSidebar from "./components/RightSidebar";

function App() {
  const stories = [
    {
      name: "Ali",
      image: "https://picsum.photos/200/300?random=1",
      avatar: "https://i.pravatar.cc/100?img=1",
    },
    {
      name: "Sara",
      image: "https://picsum.photos/200/300?random=2",
      avatar: "https://i.pravatar.cc/100?img=2",
    },
    {
      name: "Usman",
      image: "https://picsum.photos/200/300?random=3",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
    {
      name: "Ayesha",
      image: "https://picsum.photos/200/300?random=4",
      avatar: "https://i.pravatar.cc/100?img=4",
    },
  ];

  return (
    <>
      <Header />

      <div className="main-layout">
        <Sidebar />

        <main className="feed">
          <div className="create-post">
            <img src="https://i.pravatar.cc/100?img=12" alt="profile" />
            <input type="text" placeholder="What's on your mind?" />
          </div>

          <div className="stories">
            {stories.map((story, index) => (
              <StoryCard
                key={index}
                name={story.name}
                image={story.image}
                avatar={story.avatar}
              />
            ))}
          </div>

          <PostCard
            name="Sara Ahmed"
            avatar="https://i.pravatar.cc/100?img=5"
            text="Beautiful day with amazing people ❤️"
            postImage="https://picsum.photos/700/350?random=10"
          />
        </main>

        <RightSidebar />
      </div>
    </>
  );
}

export default App;