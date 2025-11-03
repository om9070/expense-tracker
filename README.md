*Backend------------------------------------------------------------------*
This is the backend service built using Node.js, Express.js, and MongoDB.
It provides RESTful APIs for managing transactions and integrates seamlessly with the frontend React application.

🧩 Tech Stack
Runtime: Node.js
Framework: Express.js
Database: MongoDB using Mongoose
Environment Variables: dotenv
Validation: Joi
Logging: Morgan
CORS Handling: cors

1️⃣ Clone the repository
git clone <repository-url>
cd backend


2️⃣ Install dependencies
npm install


3️⃣ Configure environment variables
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development

4️⃣ Run the server
npm run dev

🧠 Features
✅ RESTful API architecture
✅ MongoDB database connection using Mongoose
✅ Centralized error handling middleware
✅ Input validation with Joi
✅ CORS and Morgan integration
✅ Ready to connect with frontend (React.js)


*Frontend----------------------------------------------------------------------*
This project is the frontend of a full-stack web application built using React.js.
It connects with a backend API hosted at http://localhost:5000 to manage data and operations.

🧩 Tech Stack
Frontend Framework: React.js
State Management: Redux Toolkit,useState
Styling: Tailwind CSS
Forms: Formik
Charts and Data Visualization: Recharts

1️⃣ Clone the repository
git clone <repository-url>
cd client

2️⃣ Install dependencies
npm install
npm start

📦 Build for Production
npm run build


