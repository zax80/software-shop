# SoftwareShop

## Application Purpose
The goal of the application is to provide a platform where users can browse, 
buy and manage software products. Users can explore a catalog of software, 
view product details, add products to their shopping cart, and authenticated 
users can create, edit and delete their own products.

## User Roles

### Guest (Not Authenticated User)
- Can view the Home page
- Can browse the Catalog
- Can view product Details
- Can add products to Cart
- Can Register or Login

### Authenticated User
- Can do everything a Guest can
- Can create new products
- Can edit their own products
- Can delete their own products

## Public Features
- Home page with featured categories
- Catalog page displaying all software products
- Details page showing full information for a specific product
- Shopping Cart
- Login page
- Registration page

## Authenticated User Features
- Create new software products
- Edit own products
- Delete own products
- Access to Add Product page

## Main Application Flow
1. User opens the Home page
2. User navigates to the Catalog page
3. User selects a product and opens the Details page
4. User adds a product to the Shopping Cart
5. User registers or logs in
6. Authenticated user creates a new product
7. The product appears in the Catalog

## Data Structure

### Product Object
- _id
- name
- description
- price
- category (Antivirus, Office, Design, Development, Games, Other)
- imageUrl
- owner (reference to User)
- createdAt
- updatedAt

### User Object
- _id
- username
- email
- password (hashed)
- createdAt
- updatedAt

## Project Architecture
- `src/app/core/` - guards, interceptors, services
- `src/app/features/` - components (home, auth, catalog, cart...)
- `src/app/shared/` - interfaces, pipes, validators
- `src/app/layout/` - header, footer
- `server/` - Node.js backend

## Technologies Used
- Angular 19
- TypeScript
- RxJS
- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT Authentication
- CSS

## How to Run the Project

### Backend
1. Navigate to server folder
cd server

2. Install dependencies
npm install

3. Create `.env` file with:
MONGO_URI=mongodb+srv://test_db_user_one:f2fHcsyR5dF.Dsu@software-shop.wwt9ctt.mongodb.net/software-shop?retryWrites=true&w=majority&appName=software-shop
JWT_SECRET=super_secret_key_123
PORT=3000

4. Start the server
node index.js

### Frontend
1. Install dependencies
npm install

2. Start the application
ng serve

3. Open the application at `http://localhost:4200`

## Test Credentials

### Test User
- **Email:** test@test.com
- **Password:** 123456

### Sample Products
The catalog already contains several software products for testing.

