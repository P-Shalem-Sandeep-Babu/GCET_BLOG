import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Layout from './components/Common/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Profile from './pages/Profile.jsx';
import Login from './components/Auth/Login.jsx';
import Register from './components/Auth/Register.jsx';
import PostList from './components/Blog/PostList.jsx';
import PostDetail from './components/Blog/PostDetail.jsx';
import CreatePost from './components/Blog/CreatePost.jsx';
import EditPost from './components/Blog/EditPost.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import AdminDashboard from './components/Dashboard/AdminDashboard.jsx';
import EditorDashboard from './components/Dashboard/EditorDashboard.jsx';
import SearchResults from './components/Search/SearchResults.jsx';
import NotFound from './pages/NotFound.jsx';
import { ProtectedRoute }from "./utils/ProtectedRoute.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="posts" element={<PostList />} />
          <Route path="posts/:id" element={<PostDetail />} />
          <Route path="search" element={<SearchResults />} />
          
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          <Route path="profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          <Route path="create-post" element={
            <ProtectedRoute allowedRoles={['contributor', 'editor', 'admin']}>
              <CreatePost />
            </ProtectedRoute>
          } />
          
          <Route path="edit-post/:id" element={
            <ProtectedRoute allowedRoles={['contributor', 'editor', 'admin']}>
              <EditPost />
            </ProtectedRoute>
          } />
          
          <Route path="dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="admin-dashboard" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="editor-dashboard" element={
            <ProtectedRoute allowedRoles={['editor', 'admin']}>
              <EditorDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;