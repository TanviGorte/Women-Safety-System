// controllers/features.controller.js
import axios from 'axios';
import User from '../models/user.model.js';
import { errorHandler } from '../utils/error.js';
import { mail } from '../utils/mail.js';
import createMessage, { createCall } from '../utils/sms.js';

export const getNews = async (req, res) => {
  const NEWS_API_KEY = process.env.NEWS_API_KEY;
  try {
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: 'women safety',
        sortBy: 'publishedAt',
        pageSize: 10,
        apiKey: NEWS_API_KEY,
      },
    });

    const articles = response.data.articles.map((article) => ({
      title: article.title,
      snippet: article.description,
      publisher: article.source.name,
      newsUrl: article.url,
      images: {
        thumbnailProxied: article.urlToImage || '',
      },
      timestamp: new Date(article.publishedAt).getTime(),
    }));

    res.status(200).json({ items: articles });
  } catch (err) {
    console.error('Error fetching news:', err.message);
    res.status(500).json({ message: 'Failed to fetch news articles' });
  }
};

export const sendAlert = async (req, res, next) => {
  const userId = req.user.id;
  const { lon, lat } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return next(errorHandler(401, 'Unauthorized'));

    const locationUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    await createMessage(locationUrl);
    res.status(200).json('Message sent successfully');
  } catch (err) {
    console.error('sendAlert error:', err);
    next(err);
  }
};

export const fakeCall = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const user = await User.findById(userId);
    if (!user) return next(errorHandler(401, 'Unauthorized'));

    await createCall();
    res.status(200).json('Call made successfully');
  } catch (err) {
    console.error('fakeCall error:', err);
    next(err);
  }
};

export const getTutorials = async (req, res, next) => {
  const keywords = [
    'Women safety tutorials and techniques',
    'Self-defense tutorials for women',
    'Women safety survival skills',
    'Self-defense training',
    'Safety techniques for women',
  ];

  const query = keywords[Math.floor(Math.random() * keywords.length)];
  const YT_API_KEY = process.env.YOUTUBE_API_KEY;

  try {
    const response = await axios.get(
      'https://www.googleapis.com/youtube/v3/search',
      {
        params: {
          part: 'snippet',
          q: query,
          type: 'video',
          maxResults: 12,
          key: YT_API_KEY,
        },
      }
    );

    res.status(200).json({ videos: response.data.items });
  } catch (err) {
    console.error('YouTube API error:', err);
    next(err);
  }
};

export const sendMail = async (req, res, next) => {
  const userId = req.user?.id;
  const { lon, lat } = req.body;

  if (!userId) return next(errorHandler(401, 'Unauthorized'));
  if (!lon || !lat) return next(errorHandler(400, 'Coordinates required'));

  try {
    const user = await User.findById(userId);
    if (!user) return next(errorHandler(401, 'Unauthorized'));

    const contacts = user.emergencyContacts;
    if (!contacts || contacts.length === 0)
      return next(errorHandler(400, 'No emergency contacts found'));

    const locationUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    const username = user.name;

    await Promise.all(contacts.map((c) => mail(username, c, locationUrl)));
    res.status(200).json('Mail sent successfully');
  } catch (err) {
    console.error('sendMail error:', err);
    next(errorHandler(500, 'Internal Server Error'));
  }
};
