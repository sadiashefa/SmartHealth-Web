# eHealth Application

## Overview
This eHealth application is built using React and connects to Firebase for user authentication and data storage. The application features responsive sign-up and sign-in pages, allowing users to create accounts and log in securely. User data is stored in the Firebase "users" collection.

## Project Structure
The project is organized as follows:

```
ehealth-app
├── public
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src
│   ├── assets
│   │   └── styles
│   │       ├── global.css
│   │       └── theme.js
│   ├── components
│   │   ├── common
│   │   │   ├── Button.jsx
│   │   │   ├── FormInput.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── NavBar.jsx
│   │   ├── auth
│   │   │   ├── LoginForm.jsx
│   │   │   └── SignupForm.jsx
│   │   └── layout
│   │       ├── Footer.jsx
│   │       └── Header.jsx
│   ├── config
│   │   └── firebase.js
│   ├── contexts
│   │   └── AuthContext.jsx
│   ├── hooks
│   │   └── useAuth.js
│   ├── pages
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── NotFound.jsx
│   ├── services
│   │   ├── auth.service.js
│   │   └── user.service.js
│   ├── utils
│   │   ├── constants.js
│   │   └── validators.js
│   ├── App.jsx
│   ├── index.js
│   └── routes.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── firebase.json
```

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd ehealth-app
   ```

2. **Install Dependencies**
   Make sure you have Node.js installed. Then run:
   ```bash
   npm install
   ```

3. **Firebase Configuration**
   Place your Firebase service account credentials in the `src/config/firebase.js` file. Ensure that the Firebase project is set up correctly and the necessary services are enabled.

4. **Run the Application**
   Start the development server:
   ```bash
   npm start
   ```

5. **Access the Application**
   Open your browser and navigate to `http://localhost:3000` to view the application.

## Features
- Responsive design for sign-up and sign-in pages.
- User authentication using Firebase.
- User data is stored in the Firebase "users" collection.
- A dashboard page accessible after user login.
- Error handling for undefined routes with a 404 page.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.