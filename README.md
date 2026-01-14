# Movie Database API - React App

A React application that allows users to search for movies using The Movie Database (TMDB) API and tracks trending searches using Appwrite as the backend database.

## Features

- 🔍 Search for movies in real-time
- 🎬 Display movie details with posters
- 📊 Track and display trending movie searches
- ⚡ Built with React + Vite for fast development
- 🎨 Styled with Tailwind CSS
- 🔄 Debounced search for better performance
- ☁️ Appwrite backend integration for analytics

## Prerequisites

Before running this project locally, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- A TMDB API account
- An Appwrite account (or self-hosted instance)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone git@github.com:KushalRegmi61/movie-db-api.git
cd movie-db-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Get TMDB API Key

1. Go to [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Create a free account
3. Navigate to Settings → API
4. Request an API key (choose "Developer" option)
5. Copy your API Read Access Token (Bearer Token)

### 4. Set Up Appwrite

#### Option A: Use Appwrite Cloud
1. Go to [Appwrite Cloud](https://cloud.appwrite.io/)
2. Create a new account or sign in
3. Create a new project
4. Note down your Project ID

#### Option B: Self-hosted Appwrite
1. Follow [Appwrite installation guide](https://appwrite.io/docs/installation)
2. Set up your endpoint URL

#### Create Database and Collection
1. In your Appwrite project, create a new database
2. Create a collection with the following attributes:
   - `searchTerm` (String, required)
   - `count` (Integer, required)
   - `movie_id` (Integer, required)
   - `poster_url` (String, required)
3. Set appropriate permissions for the collection (Read/Write access)
4. Note down your Database ID and Collection ID

### 5. Configure Environment Variables

Create a `.env` file in the root directory of the project:

```bash
# TMDB API Configuration
VITE_TMDB_API_KEY=your_tmdb_api_bearer_token_here

# Appwrite Configuration
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_PROJECT_NAME=your_appwrite_project_name
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
```

**Important:** Never commit your `.env` file to version control. It should already be included in `.gitignore`.

### 6. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is occupied).

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
movie_db_api/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx    # Movie card component
│   │   ├── Search.jsx       # Search input component
│   │   └── Spinner.jsx      # Loading spinner component
│   ├── App.jsx              # Main application component
│   ├── appwrite.js          # Appwrite configuration and API calls
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .env                     # Environment variables (create this)
├── package.json             # Project dependencies
└── vite.config.js           # Vite configuration
```

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Appwrite** - Backend as a Service for database
- **TMDB API** - Movie database and information
- **react-use** - React hooks library for debouncing

## Troubleshooting

### API Key Issues
- Make sure your TMDB API key is a Bearer Token, not the API Key (v3 auth)
- Verify all environment variables are properly set in `.env`
- Restart the dev server after changing `.env` file

### Appwrite Connection Issues
- Verify your Appwrite Project ID is correct
- Check that your database and collection IDs match
- Ensure collection permissions allow read/write operations
- Verify the endpoint URL is correct

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Make sure you're using Node.js version 16 or higher

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to open issues or submit pull requests with improvements!
