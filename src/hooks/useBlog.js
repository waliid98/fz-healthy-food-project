import { useState, useEffect } from 'react';
import defaultBlogsData from '../data/blogs.json';

export function useBlog() {
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem('fz_restaurant_blogs');
    if (savedBlogs) {
      try {
        return JSON.parse(savedBlogs);
      } catch (e) {
        console.error('Erreur lors du parsing des blogs sauvegardés', e);
      }
    }
    return defaultBlogsData;
  });

  useEffect(() => {
    localStorage.setItem('fz_restaurant_blogs', JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = (newBlog) => {
    const blogWithId = {
      ...newBlog,
      id: `custom_blog_${Date.now()}`
    };
    setBlogs([...blogs, blogWithId]);
  };

  const updateBlog = (id, updatedBlogData) => {
    setBlogs(blogs.map(blog => blog.id === id ? { ...blog, ...updatedBlogData } : blog));
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
  };

  const resetBlogs = () => {
    setBlogs(defaultBlogsData);
  };

  return {
    blogs,
    addBlog,
    updateBlog,
    deleteBlog,
    resetBlogs
  };
}
