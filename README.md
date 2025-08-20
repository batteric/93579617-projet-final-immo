# Plateforme Immobilière – API (93579617)


## Pile technologique
- Node.js, Express, MongoDB Atlas, Mongoose
- Authentification JWT (access + refresh)
- Rôles: client, agent, proprietaire, admin
- Sécurité: helmet, cors, rate limiting, validation (express-validator)
- Features: pagination, tri, filtrage, populate
- Docs: Swagger `/api/docs`


##  Installation
```bash
cp .env.example .env
DB_URI=mongodb+srv://azougoulrich:6MGSnixm8eFU5yor@cluster0.fpv9rdu.mongodb.net/evaluation_finale?retryWrites=true&w=majority&ap
 pName=Cluster0 
npm install
npm run dev
```


##  Endpoints principaux
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`
- Users (admin): CRUD `/api/users`
- Properties: CRUD `/api/properties` (+ filtres, tri, pagination)
- Visits: CRUD `/api/visits`
- Contracts: CRUD `/api/contracts`


##  Sécurité
- CORS configuré (env `CORS_ORIGIN`)
- Rate limiter global (configurable via env)
- Validation/sanitisation des entrées


##  Nommage des collections
- 93579617_users, 93579617_properties, 93579617_visits, 93579617_contracts, 93579617_agents


##  Déploiement
- Render.com (Node + Web Service)
- Variables d’environnement à fournir: PORT, DB_URI, JWT_SECRET, REFRESH_JWT_SECRET, etc.


##  Postman



---