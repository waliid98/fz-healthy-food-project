import os
import shutil
import json

source_dir = "assets_extracted/SiteRestaurant"
dest_dir = "public/assets"
data_dir = "src/data"

os.makedirs(dest_dir, exist_ok=True)
os.makedirs(data_dir, exist_ok=True)

categories = {
    "Entrées": "les plats d'entres",
    "Plats Principaux": "Plats principal",
    "Desserts": "Dessert",
    "Boissons": "Les boissons"
}

menu_data = []

for cat_name, folder_name in categories.items():
    cat_path = os.path.join(source_dir, folder_name)
    if os.path.exists(cat_path):
        for idx, filename in enumerate(os.listdir(cat_path)):
            if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.gif', '.webp')):
                safe_name = f"{folder_name.replace(' ', '_').replace('\'', '')}_{idx}.jpg"
                src_file = os.path.join(cat_path, filename)
                dest_file = os.path.join(dest_dir, safe_name)
                shutil.copy2(src_file, dest_file)
                
                menu_data.append({
                    "id": f"{cat_name.replace(' ', '_')}_{idx}",
                    "category": cat_name,
                    "image": f"/assets/{safe_name}"
                })

collabs_data = []
collab_path = os.path.join(source_dir, "Les clubs Collabes")
if os.path.exists(collab_path):
    for idx, filename in enumerate(os.listdir(collab_path)):
        if filename.lower().endswith(('.png', '.jpg', '.jpeg', '.gif', '.webp')):
            safe_name = f"collab_{idx}.jpg"
            src_file = os.path.join(collab_path, filename)
            dest_file = os.path.join(dest_dir, safe_name)
            shutil.copy2(src_file, dest_file)
            
            collabs_data.append({
                "id": f"collab_{idx}",
                "image": f"/assets/{safe_name}"
            })

logo_src = os.path.join(source_dir, "logo.jpeg")
if os.path.exists(logo_src):
    shutil.copy2(logo_src, os.path.join(dest_dir, "logo.jpeg"))

with open(os.path.join(data_dir, "menu.json"), "w") as f:
    json.dump(menu_data, f, indent=2)

with open(os.path.join(data_dir, "collabs.json"), "w") as f:
    json.dump(collabs_data, f, indent=2)

print("Done")
