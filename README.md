# 🛍️ ShopPremium
**Plateforme E-Commerce Full-Stack Premium**

Une expérience d'achat moderne, performante et esthétiquement soignée, propulsée par un backend robuste et une interface utilisateur réactive.
---

## 📖 À Propos du Projet

**ShopPremium** est une application web e-commerce complète conçue avec les dernières technologies du web. L'objectif principal de ce projet est d'offrir une interface utilisateur (UI) d'une grande fluidité et d'une esthétique "premium" (utilisant le glassmorphisme, des animations subtiles et une palette de couleurs moderne), tout en s'appuyant sur une architecture backend solide et sécurisée.

Ce projet démontre des compétences avancées en développement full-stack, allant de la conception d'interfaces réactives complexes à la gestion de bases de données NoSQL, en passant par la création d'une API RESTful complète.

## ✨ Fonctionnalités Principales

### 💻 Expérience Client (Frontend)
- **Design Ultra-Premium & Réactif** : Interface conçue "Mobile-First" avec Tailwind CSS, intégrant des dégradés subtils, des micro-animations et une typographie soignée.
- **Catalogue & Recherche Dynamique** : Navigation instantanée entre les catégories, filtrage en temps réel et barre de recherche performante.
- **Gestion Avancée du Panier** : Ajout/suppression de produits, modification des quantités, calcul automatique du total et persistance des données.
- **Espace Membre Sécurisé** : Système complet d'inscription, de connexion et gestion de profil utilisateur.

### 🛡️ Administration & Tableau de Bord
- **Dashboard Analytique** : Visualisation des statistiques de la boutique via des graphiques interactifs (Recharts).
- **Gestion du Catalogue (CRUD)** : Interface dédiée pour ajouter, modifier, visualiser ou supprimer des produits de la base de données.
- **Contrôle d'Accès** : Sécurisation des routes et fonctionnalités réservées aux administrateurs.

### ⚙️ Architecture Backend
- **API RESTful Sécurisée** : Serveur Node.js/Express structuré selon le design pattern MVC (Modèles, Vues, Contrôleurs).
- **Base de Données Performante** : Intégration de MongoDB avec Mongoose pour des requêtes optimisées et une validation stricte des schémas.
- **Sécurité** : Hachage des mots de passe, gestion sécurisée des environnements et protection des routes API.

---

## 🛠️ Stack Technologique

**Frontend :**
*   **React 19** : Bibliothèque UI
*   **Vite** : Outil de build ultra-rapide
*   **Tailwind CSS** : Framework CSS utilitaire
*   **React Router v7** : Routage côté client
*   **Lucide React** : Bibliothèque d'icônes
*   **Recharts** : Visualisation de données

**Backend :**
*   **Node.js & Express.js** : Environnement serveur et framework API
*   **MongoDB & Mongoose** : Base de données NoSQL et ODM
*   **Bcrypt.js & JWT** : Sécurité et authentification (prêt à l'intégration)
*   **Cors & Dotenv** : Configuration et sécurité inter-domaines

---

## 📂 Structure du Monorepo

```text
appweb/
├── client/                 # Application Frontend (React/Vite)
│   ├── src/
│   │   ├── components/     # Composants réutilisables (Navbar, ProductCard...)
│   │   ├── context/        # Gestion de l'état global (Panier)
│   │   ├── pages/          # Vues principales (Home, Admin, Login...)
│   │   ├── services/       # Services de communication API (Axios)
│   │   └── App.jsx         # Point d'entrée React et Routage
│   └── package.json
│
├── server/                 # Serveur Backend (Node/Express)
│   ├── config/             # Configuration (Connexion MongoDB)
│   ├── controllers/        # Logique métier (ProductController, AuthController)
│   ├── models/             # Schémas de base de données Mongoose
│   ├── routes/             # Définition des endpoints de l'API
│   ├── seedData.js         # Script d'injection de données de test
│   └── server.js           # Point d'entrée de l'application serveur
│
├── package.json            # Scripts de gestion globaux du monorepo
└── .gitignore              # Règles d'exclusion de fichiers
```

---

## 🚀 Guide d'Installation et de Démarrage

Grâce à une configuration optimisée, le lancement de l'application est simplifié à l'extrême.

### 1. Prérequis
- [Node.js](https://nodejs.org/) (version 18+ recommandée)
- Une instance [MongoDB](https://www.mongodb.com/) (locale ou Atlas cloud)

### 2. Configuration de l'Environnement (Sécurité)
> ⚠️ **Note pour l'évaluation :** Les fichiers contenant des variables d'environnement (`.env`) ont été volontairement exclus de ce dépôt Git via le fichier `.gitignore` afin de respecter les bonnes pratiques de sécurité (ne jamais exposer d'identifiants de base de données en clair).

Dans le répertoire `server/`, un fichier d'exemple a été laissé pour vous guider. Copiez ce fichier d'exemple et configurez vos variables :
```bash
# Depuis la racine du projet
cp server/.env.example server/.env
```
Éditez le fichier `server/.env` avec votre URI MongoDB :
```env
PORT=5000
MONGO_URI=votre_chaine_de_connexion_mongodb
```

### 3. Installation Rapide
Depuis la **racine du projet**, installez simultanément les dépendances du client et du serveur :
```bash
npm run install-all
```

### 4. (Optionnel) Initialisation des Données
Pour avoir des produits de démonstration dans votre boutique dès le lancement :
```bash
cd server
node seedData.js
cd ..
```

### 5. Lancement de l'Application
Démarrez les environnements de développement (Frontend + Backend) en une seule commande depuis la racine :
```bash
npm run dev
```

L'application sera disponible aux adresses suivantes :
- **Application Web (Client)** : `http://localhost:5173`
- **Serveur API (Backend)** : `http://localhost:5000`

---
*Développé avec passion pour offrir la meilleure expérience e-commerce possible.*
