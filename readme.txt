CRUD/
├── server.js                  # Entry point - starts Express server
├── .env                       # MongoDB URI + port config
├── package.json
├── config/
│   └── db.js                  # MongoDB connection logic
├── models/
│   └── Student.js             # Mongoose schema (name, age, grade, email)
├── controllers/
│   └── studentController.js   # CRUD logic (list, add, edit, delete)
├── routes/
│   └── studentRoutes.js       # Route definitions
└── views/
    ├── index.ejs              # List all students
    ├── add.ejs                # Add student form
    └── edit.ejs               # Edit student form


    To run:

Make sure MongoDB is running locally
npm start (or npm run dev for auto-reload)
Visit http://localhost:5000