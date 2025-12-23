# Random User API Integration Project

## Overview
This project integrates multiple APIs to display comprehensive information about randomly generated users, including their profile details, country information, currency exchange rates, and relevant news headlines.

## Features
1. **Random User Generator** - Fetches and displays random user profiles
2. **REST Countries API** - Retrieves detailed country information based on user's location
3. **Exchange Rate API** - Shows currency conversions to USD and KZT
4. **News API** - Displays latest news headlines related to the user's country

## Project Structure
```
project/
│
├── server.js           # Main server file with all API logic
├── package.json        # Project dependencies
├── .env               # Environment variables (API keys)
├── README.md          # Project documentation
│
└── public/
    ├── index.html     # Frontend HTML structure
    └── app.js         # Frontend JavaScript logic
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- News API key from https://newsapi.org/

### Installation Steps

1. **Extract or Clone the Project**
   ```bash
   cd random-user-api-assignment
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   - Create a `.env` file in the root directory
   - Add your News API key:
     ```
     NEWS_API_KEY=your_actual_api_key_here
     ```
   - Get a free API key from https://newsapi.org/register

4. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Access the Application**
   - Open your browser and navigate to: `http://localhost:3000`

## API Usage Details

### 1. Random User API
- **Endpoint**: https://randomuser.me/api/
- **Purpose**: Generates random user profiles
- **Data Retrieved**:
  - Personal information (name, gender, age, DOB)
  - Location details (city, country, address)
  - Profile picture

### 2. REST Countries API
- **Endpoint**: https://restcountries.com/v3.1/name/{country}
- **Purpose**: Provides detailed country information
- **Data Retrieved**:
  - Country name and capital
  - Official languages
  - Currency information
  - National flag

### 3. Exchange Rate API
- **Endpoint**: https://api.exchangerate-api.com/v4/latest/{currency}
- **Purpose**: Converts user's local currency to USD and KZT
- **Note**: No API key required for basic usage

### 4. News API
- **Endpoint**: https://newsapi.org/v2/everything
- **Purpose**: Fetches news headlines related to user's country
- **Requirements**: API key (stored in .env)
- **Parameters**:
  - Query: User's country name
  - Language: English
  - Page size: 5 articles


## API Flow

1. User clicks "Get Random User" button
2. Frontend sends request to `/api/user` endpoint
3. Server executes the following sequence:
   - Fetches random user from RandomUser API
   - Uses country name to query REST Countries API
   - Uses currency code to get exchange rates
   - Searches for news using country name
4. Server combines all data and sends to frontend
5. Frontend displays all information in organized sections

## Error Handling

The application handles various error scenarios:
- **API Unavailability**: Gracefully continues with available data
- **Missing Data**: Displays "N/A" for unavailable fields
- **Network Errors**: Shows user-friendly error messages
- **Invalid Responses**: Validates data before processing

## Dependencies Explained

- **express**: Web server framework
- **dotenv**: Environment variable management
- **node-fetch**: HTTP request library for Node.js
- **nodemon** (dev): Auto-restart server during development

## Testing the Application

1. Click "Get Random User" button
2. Verify all sections populate with data:
   - User profile with picture
   - Country information with flag
   - Exchange rates (if available)
   - News headlines (requires API key)

## Troubleshooting

### News not showing
- Verify NEWS_API_KEY is set in .env file
- Check API key is valid at https://newsapi.org/
- Ensure .env file is in root directory

### Server won't start
- Check port 3000 is not in use
- Verify all dependencies are installed
- Check Node.js version (v14+)

### Exchange rates not displaying
- Some currencies may not be available in the API
- Check console for error messages

## Future Enhancements
- Add CSS styling for better visual appeal
- Implement caching to reduce API calls
- Add more filtering options for news
- Include weather information
- Add user favorites/history feature


## License
This project is created for educational purposes as part of Assignment 2.