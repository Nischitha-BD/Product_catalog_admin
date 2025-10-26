Product Catalog Admin:
A simple admin catalog Next.js 14 and TypeScript project simulating a product catalog with CRUD and Role-Based Access Control 

Features:
Login system: Admin / Editor / Viewer
Create, edit, and view products
Admin can publish/archive products
Role-Based Access Control enforced on frontend
Backend using json-server
Used Plain CSS styling

Tech Stack
Next.js 14 + TypeScript + React 18,json-server, CSS

Steps to run project:
In one terminal run:
git clone https://github.com/Nischitha-BD/Product_catalog_admin.git
cd product-catalog-admin
npm install
npx json-server --watch db.json --port 3001
Open another terminal and run:
npm run dev

And then Open: http://localhost:3000

Login Credentials:
Username	Password	  Role
admin	    admin123	  Admin
editor	  editor123	  Editor
viewer	  viewer123 	Viewer

File Structure
app/ → Pages
components/ → UI
lib/ → API & auth
styles/ → CSS
db.json → Mock data