import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static('public'));

// Main route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to get random user data
app.get('/api/user', async (req, res) => {
  try {
    // 1. Fetch random user
    const userResponse = await fetch('https://randomuser.me/api/');
    const userData = await userResponse.json();
    const user = userData.results[0];
    
    // Extract user information
    const userInfo = {
      firstName: user.name.first,
      lastName: user.name.last,
      gender: user.gender,
      picture: user.picture.large,
      age: user.dob.age,
      dateOfBirth: user.dob.date,
      city: user.location.city,
      country: user.location.country,
      address: `${user.location.street.number} ${user.location.street.name}`
    };
    
    // 2. Fetch country data from REST Countries API
    const countryResponse = await fetch(`https://restcountries.com/v3.1/name/${userInfo.country}?fullText=true`);
    const countryData = await countryResponse.json();
    
    let countryInfo = {
      name: 'N/A',
      capital: 'N/A',
      languages: 'N/A',
      currency: 'N/A',
      currencyCode: null,
      flag: ''
    };
    
    if (countryData && countryData.length > 0) {
      const country = countryData[0];
      countryInfo = {
        name: country.name.common || 'N/A',
        capital: country.capital ? country.capital[0] : 'N/A',
        languages: country.languages ? Object.values(country.languages).join(', ') : 'N/A',
        currency: country.currencies ? Object.values(country.currencies)[0].name : 'N/A',
        currencyCode: country.currencies ? Object.keys(country.currencies)[0] : null,
        flag: country.flags.png || ''
      };
    }
    
    // 3. Fetch exchange rates if currency code is available
    let exchangeRates = null;
    if (countryInfo.currencyCode) {
      try {
        const exchangeResponse = await fetch(`https://api.exchangerate-api.com/v4/latest/${countryInfo.currencyCode}`);
        const exchangeData = await exchangeResponse.json();
        
        if (exchangeData && exchangeData.rates) {
          exchangeRates = {
            baseCurrency: countryInfo.currencyCode,
            USD: exchangeData.rates.USD || 'N/A',
            KZT: exchangeData.rates.KZT || 'N/A'
          };
        }
      } catch (error) {
        console.error('Exchange rate error:', error.message);
        exchangeRates = null;
      }
    }
    
    // 4. Fetch news headlines
    const newsApiKey = process.env.NEWS_API_KEY;
    let newsHeadlines = [];
    
    console.log('News API Key exists:', !!newsApiKey);
    console.log('Fetching news for country:', userInfo.country);

    if (newsApiKey) {
      try {
        const newsResponse = await fetch(
          `https://newsapi.org/v2/everything?q=${encodeURIComponent(userInfo.country)}&language=en&pageSize=5&apiKey=${newsApiKey}`
        );
        const newsData = await newsResponse.json();
        
        if (newsData && newsData.articles) {
          newsHeadlines = newsData.articles.map(article => ({
            title: article.title,
            description: article.description || 'No description available',
            image: article.urlToImage || '',
            url: article.url,
            source: article.source.name
          }));
        }
      } catch (error) {
        console.error('News API error:', error.message);
      }
    }
    
    // Send combined response
    res.json({
      user: userInfo,
      country: countryInfo,
      exchangeRates: exchangeRates,
      news: newsHeadlines
    });
    
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});