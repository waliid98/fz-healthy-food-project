import { useState, useEffect } from 'react';
import defaultMenuData from '../data/menu.json';

export function useMenu() {
  const [menu, setMenu] = useState(() => {
    // Essayer de récupérer le menu sauvegardé dans le navigateur
    const savedMenu = localStorage.getItem('fz_restaurant_menu');
    if (savedMenu) {
      try {
        return JSON.parse(savedMenu);
      } catch (e) {
        console.error('Erreur lors du parsing du menu sauvegardé', e);
      }
    }
    // S'il n'y a rien, retourner le menu par défaut du fichier JSON
    return defaultMenuData;
  });

  // À chaque fois que 'menu' change, on le sauvegarde dans le navigateur
  useEffect(() => {
    localStorage.setItem('fz_restaurant_menu', JSON.stringify(menu));
  }, [menu]);

  // Ajouter un nouveau plat
  const addDish = (newDish) => {
    const dishWithId = {
      ...newDish,
      id: `custom_${Date.now()}` // Créer un ID unique
    };
    setMenu([...menu, dishWithId]);
  };

  // Mettre à jour un plat existant
  const updateDish = (id, updatedDishData) => {
    setMenu(menu.map(dish => dish.id === id ? { ...dish, ...updatedDishData } : dish));
  };

  // Supprimer un plat
  const deleteDish = (id) => {
    setMenu(menu.filter(dish => dish.id !== id));
  };

  // Réinitialiser le menu (revenir au fichier JSON)
  const resetMenu = () => {
    setMenu(defaultMenuData);
  };

  return {
    menu,
    addDish,
    updateDish,
    deleteDish,
    resetMenu
  };
}
