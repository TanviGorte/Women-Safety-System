import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FaCalendarAlt, FaNewspaper } from 'react-icons/fa';
import Header from '../components/shared/Header';
import { Audio } from 'react-loader-spinner';
import { API_URL } from '../utils/utils';

const NewsArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/feature/get-news`, {
          credentials: 'include',
        });

        if (!res.ok) throw new Error('Failed to fetch articles');

        const data = await res.json();
        if (data?.items?.length > 0) {
          setArticles(data.items);
        } else {
          throw new Error('No articles found');
        }
      } catch (err) {
        toast.error(err.message || 'Failed to load articles');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-white text-lg text-gray-700">
        <Audio height="80" width="80" color="#1ccee6" ariaLabel="loading" />
        <p className="mt-4 text-gray-600">Fetching latest news articles...</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-200 min-h-screen">
        <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
          Latest News Articles
        </h1>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <a
                href={article.newsUrl}
                target="_blank"
                rel="noopener noreferrer"
                key={`${article.title}-${index}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:scale-105 focus:outline-none"
              >
                <img
                  src={article.images?.thumbnailProxied || '/fallback-news.jpg'}
                  alt={article.title || 'News Image'}
                  className="w-full h-52 object-cover"
                  onError={(e) => {
                    e.target.src = '/fallback-news.jpg';
                  }}
                />
                <div className="p-5">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {article.snippet || 'No description available.'}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaNewspaper className="text-blue-500" />
                      <span>{article.publisher || 'Unknown'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-pink-500" />
                      <span>
                        {article.timestamp
                          ? new Date(parseInt(article.timestamp)).toLocaleDateString()
                          : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center mt-20 text-gray-600 text-lg">
            <p>No articles available at the moment. Please check back later!</p>
          </div>
        )}
      </div>
    </>
  );
};

export default NewsArticles;
