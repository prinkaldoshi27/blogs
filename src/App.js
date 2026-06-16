import About from "./About";
import Home from "./Home";
import Footer from "./Footer";
import Header from "./Header";
import Navbar from "./Navbar";
import PostPage from "./PostPage";
import NewPost from "./NewPost";
import Missing from "./Missing";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from './api/posts';
import Edit from "./Edit";

function App() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');

  const [searchResults, setSearchResults] = useState([]);

  useEffect(()=>{
    const FetchPosts = async () => {
      try {
        const response = await api.get('/posts');
        setPosts(response.data);
      } catch(err) {
        console.log(`Error: ${err.message}`);
      }
    }

    FetchPosts();
  },[])

  useEffect(() => {
    const results = posts.filter((post) =>
      (post.title.toLowerCase()).includes(search.toLowerCase()) 
      || (post.body.toLowerCase()).includes(search.toLowerCase())
    )
    setSearchResults(results.reverse())
  }, [posts, search])

  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const new_id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const newPost = {
      id: new_id.toLocaleString(),
      title: newTitle,
      datetime: new Date().toLocaleString(),
      body: newBody
    }
    try{
      const response = await api.post('/posts', newPost);
      setPosts([...posts, response.data]);
      setNewTitle('');
      setNewBody('');

      navigate('/');
    } catch(err) {
      console.log(`Error: ${err.message}`);
    }
  }

  const handleDelete = async (id) => {
    try {
    const newPosts = posts.filter(post => post.id !== id);
      await api.delete(`/posts/${id}`);
      setPosts(newPosts); 
      navigate('/');
    } catch(err) {
      console.log(`Error: ${err.message}`);
    }
  }

  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');

  const handleEdit = async (id) => {
    const editPost = {
      id: id,
      title: editTitle,
      datetime: new Date().toLocaleString(),
      body: editBody
    }
    try {
      const res = await api.put(`/posts/${id}`, editPost);
      setPosts(posts.map(post => post.id === id ? { ...res.data } : post));
      setEditBody('');
      setEditTitle('');
      navigate('/');
    } catch(err) {
      console.log(`Error: ${err.message}`);
    }
  }

  return (
    <div className="App">
      <Header title="React JS Blog"/>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home posts={searchResults} setPosts={setPosts} />} />
        <Route path="/posts" element={<NewPost newTitle={newTitle} setNewTitle={setNewTitle} newBody={newBody} setNewBody={setNewBody} handleSubmit={handleSubmit} />} />
        <Route path="/post/:id" element={<PostPage posts={posts} handleDelete={handleDelete} handleEdit={handleEdit} />} />
        <Route path="/edit/:id" element={<Edit posts={posts} editTitle={editTitle} setEditTitle={setEditTitle} editBody={editBody} setEditBody={setEditBody} handleEdit={handleEdit} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Missing />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
