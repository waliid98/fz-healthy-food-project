import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Plus, Edit2, Trash2, X, Save, RotateCcw, AlertTriangle, Upload, Image as ImageIcon, Utensils, Newspaper } from 'lucide-react';
import { useMenu } from '../hooks/useMenu';
import { useBlog } from '../hooks/useBlog';
import { Link } from 'react-router-dom';

export default function AdminPage() {
  const { menu, addDish, updateDish, deleteDish, resetMenu } = useMenu();
  const { blogs, addBlog, updateBlog, deleteBlog, resetBlogs } = useBlog();
  
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' ou 'blog'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);
  
  const initialMenuState = {
    name: '',
    category: 'Entrées',
    price: '',
    image: '/assets/logo.jpeg'
  };

  const initialBlogState = {
    title: '',
    category: 'Notre Philosophie',
    date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
    content: '',
    image: '/assets/logo.jpeg'
  };

  const [formData, setFormData] = useState(initialMenuState);
  const [imagePreview, setImagePreview] = useState(null);
  
  const menuCategories = ['Entrées', 'Plats Principaux', 'Desserts', 'Boissons'];
  const blogCategories = ['Notre Philosophie', 'Nutrition', 'Événements', 'Astuces'];

  // Inverser l'ordre des listes pour avoir du plus récent au plus ancien
  const reversedMenu = [...menu].reverse();
  const reversedBlogs = [...blogs].reverse();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOpenAdd = () => {
    setFormData(activeTab === 'menu' ? initialMenuState : initialBlogState);
    setEditingId(null);
    setImagePreview(activeTab === 'menu' ? initialMenuState.image : initialBlogState.image);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    if (activeTab === 'menu') {
      setFormData({
        name: item.name || '',
        category: item.category || 'Entrées',
        price: item.price || '',
        image: item.image || '/assets/logo.jpeg'
      });
    } else {
      setFormData({
        title: item.title || '',
        category: item.category || 'Notre Philosophie',
        date: item.date || '',
        content: item.content || '',
        image: item.image || '/assets/logo.jpeg'
      });
    }
    setEditingId(item.id);
    setImagePreview(item.image || '/assets/logo.jpeg');
    setIsFormOpen(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${name}" ?`)) {
      if (activeTab === 'menu') deleteDish(id);
      else deleteBlog(id);
    }
  };

  const handleReset = () => {
    if (window.confirm(`ATTENTION : Voulez-vous vraiment réinitialiser ${activeTab === 'menu' ? 'le menu' : 'les blogs'} et effacer vos modifications locales ?`)) {
      if (activeTab === 'menu') resetMenu();
      else resetBlogs();
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert("Veuillez sélectionner un fichier image valide.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      if (base64String.length > 2000000) {
        alert("L'image est trop volumineuse pour être stockée en mémoire locale. Veuillez choisir une image plus petite (moins de 1 Mo idéalement).");
        return;
      }
      setImagePreview(base64String);
      setFormData(prev => ({ ...prev, image: base64String }));
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'menu') {
      if (!formData.name || !formData.price) {
        alert("Veuillez remplir au moins le nom et le prix.");
        return;
      }
      if (editingId) updateDish(editingId, formData);
      else addDish(formData);
    } else {
      if (!formData.title || !formData.content) {
        alert("Veuillez remplir au moins le titre et le contenu.");
        return;
      }
      if (editingId) updateBlog(editingId, formData);
      else addBlog(formData);
    }
    
    setIsFormOpen(false);
    setFormData(activeTab === 'menu' ? initialMenuState : initialBlogState);
    setImagePreview(null);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-32 pb-32 bg-[#F5F5DC] min-h-screen relative font-sans text-[#64731e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Admin */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-2"
            >
              <Settings className="w-8 h-8 text-[#64731e]" />
              <span className="font-bold tracking-[0.2em] uppercase">Espace Administrateur</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif italic tracking-tight"
            >
              Tableau de Bord
            </motion.h1>
            <p className="mt-4 opacity-70 text-sm max-w-xl">
              Mode Présentation : Les modifications effectuées ici sont sauvegardées dans la mémoire locale (LocalStorage) de votre navigateur. Idéal pour une démonstration.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 border border-red-500/50 text-red-700 bg-red-500/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Réinitialiser {activeTab === 'menu' ? 'le menu' : 'les articles'}
            </button>
            <button 
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-6 py-3 bg-[#64731e] text-[#F5F5DC] rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#4a5616] transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Ajouter {activeTab === 'menu' ? 'un plat' : 'un article'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-[#64731e]/10 pb-4 overflow-x-auto hide-scrollbar">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTab === 'menu' ? 'bg-[#64731e] text-[#F5F5DC]' : 'bg-[#64731e]/5 text-[#64731e] hover:bg-[#64731e]/10'}`}
          >
            <Utensils className="w-4 h-4" />
            Gestion du Menu
          </button>
          <button 
            onClick={() => setActiveTab('blog')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${activeTab === 'blog' ? 'bg-[#64731e] text-[#F5F5DC]' : 'bg-[#64731e]/5 text-[#64731e] hover:bg-[#64731e]/10'}`}
          >
            <Newspaper className="w-4 h-4" />
            Gestion du Blog
          </button>
        </div>

        {/* Modal Form (Add/Edit) */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#F5F5DC] border border-[#64731e]/20 rounded-3xl p-8 w-full max-w-xl shadow-2xl relative max-h-[90vh] overflow-y-auto"
              >
                <button 
                  onClick={() => setIsFormOpen(false)}
                  className="absolute top-6 right-6 p-2 bg-[#64731e]/10 rounded-full hover:bg-[#64731e]/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <h2 className="text-3xl font-serif font-bold italic mb-8 border-b border-[#64731e]/10 pb-4">
                  {editingId 
                    ? (activeTab === 'menu' ? 'Modifier le plat' : 'Modifier l\'article') 
                    : (activeTab === 'menu' ? 'Nouveau plat' : 'Nouvel article')}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {activeTab === 'menu' ? (
                    <>
                      {/* Menu Fields */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Nom du plat *</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                          placeholder="Ex: Salade Quinoa"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Catégorie</label>
                          <select 
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                          >
                            {menuCategories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Prix *</label>
                          <input 
                            type="text" 
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                            placeholder="Ex: 45 DH"
                            required
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Blog Fields */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Titre de l'article *</label>
                        <input 
                          type="text" 
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                          placeholder="Ex: Les bienfaits du matcha"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Catégorie</label>
                          <select 
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                          >
                            {blogCategories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Date *</label>
                          <input 
                            type="text" 
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                            placeholder="Ex: 15 Avril 2026"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Contenu *</label>
                        <textarea 
                          name="content"
                          value={formData.content}
                          onChange={handleChange}
                          rows="4"
                          className="w-full bg-white border border-[#64731e]/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#64731e]/50"
                          placeholder="Texte de l'article..."
                          required
                        ></textarea>
                      </div>
                    </>
                  )}

                  {/* Common Image Upload Field */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Image</label>
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 flex-shrink-0 bg-[#64731e]/5 border border-[#64731e]/20 rounded-xl overflow-hidden flex items-center justify-center">
                        {imagePreview ? (
                          <img src={imagePreview} alt="Aperçu" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-8 h-8 opacity-30" />
                        )}
                      </div>
                      
                      <div className="flex-grow flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={triggerFileInput}
                          className="flex items-center justify-center gap-2 w-full py-3 bg-white border border-dashed border-[#64731e]/40 rounded-xl text-sm font-semibold hover:bg-[#64731e]/5 transition-colors"
                        >
                          <Upload className="w-4 h-4" />
                          Choisir une image sur ce PC
                        </button>
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          accept="image/*"
                          className="hidden" 
                        />
                        <p className="text-[10px] opacity-60 italic text-center">
                          L'image sera stockée localement (idéal &lt; 1Mo). 
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#64731e]/10 flex justify-end gap-4">
                    <button 
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-6 py-3 border border-[#64731e]/30 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#64731e]/5 transition-colors"
                    >
                      Annuler
                    </button>
                    <button 
                      type="submit"
                      className="flex items-center gap-2 px-8 py-3 bg-[#64731e] text-[#F5F5DC] rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#4a5616] transition-colors shadow-md"
                    >
                      <Save className="w-5 h-5" />
                      {editingId ? 'Mettre à jour' : 'Ajouter'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table of Items */}
        <div className="bg-white rounded-3xl shadow-xl border border-[#64731e]/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#64731e]/5 border-b border-[#64731e]/10">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest opacity-70">Image</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest opacity-70">{activeTab === 'menu' ? 'Nom' : 'Titre'}</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest opacity-70">Catégorie</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest opacity-70">{activeTab === 'menu' ? 'Prix' : 'Date'}</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest opacity-70 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#64731e]/5">
                {(activeTab === 'menu' ? reversedMenu : reversedBlogs).map((item) => (
                  <tr key={item.id} className="hover:bg-[#64731e]/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#64731e]/10">
                        <img src={item.image} alt={item.name || item.title} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold">{item.name || item.title}</td>
                    <td className="px-6 py-4">
                      <span className="bg-[#64731e]/10 text-[#64731e] px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold">{item.price || item.date}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleOpenEdit(item)}
                          className="p-2 text-[#64731e] hover:bg-[#64731e]/10 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id, item.name || item.title)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {(activeTab === 'menu' ? reversedMenu : reversedBlogs).length === 0 && (
            <div className="p-12 text-center flex flex-col items-center">
              <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4 opacity-50" />
              <p className="text-lg font-medium opacity-70">La liste est actuellement vide.</p>
              <p className="text-sm opacity-50 mt-1">Ajoutez un élément ou réinitialisez la liste.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}