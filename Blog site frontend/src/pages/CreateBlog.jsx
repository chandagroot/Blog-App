import { useState } from "react";
import axios from "axios";
import "./CreateBlog.css";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const navigate = useNavigate();

  const handleCreate = async () => {
    const blogData = {
      title,
      content,
      userId: localStorage.getItem("userId"),
      imageUrl: imageUrl || "https://stock.adobe.com/fr/images/solo-tourist-with-travel-backpack-walk-along-high-altitude-mountain-track-outdoor-mountains-explorer-traveling-among-snowy-summit-rock/542163916",
      createdAt: new Date().toISOString()
    };

    await axios.post("http://localhost:5289/api/blog", blogData);

    alert("Blog Created Successfully!");

    setTimeout(() => {
      navigate("/profile");
    }, 500);
  };

  return (
  <div className="create-blog-container">
    <div className="create-blog-card">
      <h1>Create Blog</h1>

      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        placeholder="Image URL"
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button onClick={handleCreate}>Post Blog</button>
    </div>
  </div>

  );
}

export default CreateBlog;