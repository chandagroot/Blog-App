import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import "./Home.css";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [commentText, setCommentText] = useState({});
  

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchBlogs = async () => {
    const userId = localStorage.getItem("userId");

    try {
      if (userId) {
        const res = await axios.get(
          `http://localhost:5289/api/blog/feed/${userId}`
        );
        setBlogs(res.data);
      } else {
        const res = await axios.get("http://localhost:5289/api/blog");
        setBlogs(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleLike = async (id) => {
    if (!token) {
      navigate("/login");
      return;
    }

    const userId = localStorage.getItem("userId");

    await axios.post(`http://localhost:5289/api/blog/${id}/like/${userId}`);
    fetchBlogs();
  };

  const handleComment = async (id) => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!commentText[id]?.trim()) {
      alert("Please write a comment");
      return;
    }

    await axios.post(`http://localhost:5289/api/blog/${id}/comment`, {
      text: commentText[id],
      userName: localStorage.getItem("userName"),
    });

    fetchBlogs();

    setCommentText({
      ...commentText,
      [id]: "",
    });
  };

  const handleDeleteComment = async (commentId) => {
    await axios.delete(`http://localhost:5289/api/blog/comment/${commentId}`);
    fetchBlogs();
  };

  return (
    <div>
      {/* <nav className="navbar">
        <h2>Blog</h2>

        <div>
          {token ? (
            <>
              <button className="nav-btn" onClick={() => navigate("/create")}>
                Create Blog
              </button>

              <button className="nav-btn" onClick={() => navigate("/profile")}>
                Profile
              </button>
            </>
          ) : (
            <>
              <button className="nav-btn" onClick={() => navigate("/login")}>
                Login
              </button>

              <button className="nav-btn" onClick={() => navigate("/signup")}>
                Signup
              </button>
            </>
          )}
        </div>
      </nav> */}

      <div className="blog-container">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            <img
              src={
                blog.imageUrl ||
                "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
              }
              alt=""
              className="blog-img"
            />

            <div className="blog-content">
              <h2>{blog.title}</h2>
              <p>{blog.content.slice(0, 100)}...</p>

              <div className="blog-actions">
                <button onClick={() => handleLike(blog.id)} className="like-btn">
                <FaRegHeart style={{ color: "black", fontSize: "20px" }} />
                <span style={{ marginLeft: "6px" }}>{blog.likes}</span>

                </button>
              </div>

              <input
                type="text"
                placeholder="Write a comment..."
                value={commentText[blog.id] || ""}
                onChange={(e) =>
                  setCommentText({
                    ...commentText,
                    [blog.id]: e.target.value,
                  })
                }
              />

              <button onClick={() => handleComment(blog.id)}>
                💬 Comment
              </button>

              {blog.comments?.map((c) => (
                <p key={c.id}>
                  <b>{c.userName}</b>: {c.text}

                  <button onClick={() => handleDeleteComment(c.id)}>
                    🗑️
                  </button>
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;