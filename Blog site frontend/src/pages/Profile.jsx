import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/");
    window.location.reload();
  };
  useEffect(() => {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    console.log("No userId found in localStorage");
    return;
  }

  axios
    .get(`http://localhost:5289/api/blog/user/${userId}`)
    .then((res) => setBlogs(res.data))
    .catch((err) => console.log(err));
}, []);


  const handleDeleteBlog = async (id) => {
  try {
    await axios.delete(`http://localhost:5289/api/blog/${id}`);

    // refresh blogs after delete
    setBlogs(blogs.filter((b) => b.id !== id));
  } catch (err) {
    console.log(err);
  }
};

  return (
  <div className="profile-container">

    <div className="profile-header">
      <h1>My Profile</h1>

      <div>
        
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>

    <div className="blog-container">
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-card">
          <img
            src={
              blog.imageUrl ||
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
            }
            className="blog-img"
          />

          <h2>{blog.title}</h2>
          <p>{blog.content}</p>

           <button
            className="delete-blog-btn"
            onClick={() => handleDeleteBlog(blog.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>

  </div>
);
}

export default Profile;