# How to run

Step 1: Use docker-compose to install and start MongoDB

```sh
docker-compose up -d
```

Step 2: Run npm install

```sh
npm install
```

Step 2: Initialize database

```sh
cd backend
node db/dbLoad.js
cd ..
```

Step 3: Run backend and frontend

```sh
npm run start
```

Step 4: Go to http://127.0.0.1:3000
