import Resolver from '@forge/resolver';
import { fetch } from '@forge/api';

const resolver = new Resolver();

resolver.define('getArticles', async () => {
  const apiUrl = "https://codev-dabb.onrender.com/api/forge/articles";
  const apiKey = process.env.CODEV_FORGE_KEY || "";

  if (!apiUrl || !apiKey) {
    return {
      success: false,
      message: 'codev API configuration is missing.',
      articles: [],
    };
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'x-codev-forge-key': apiKey,
      },
    });

    if (!response.ok) {
      return {
        success: false,
        message: `codev API returned HTTP ${response.status}.`,
        articles: [],
      };
    }

    const data = await response.json();

    if (!data.success || !Array.isArray(data.articles)) {
      return {
        success: false,
        message: 'Invalid response received from codev API.',
        articles: [],
      };
    }

    return {
      success: true,
      articles: data.articles.map(article => ({
        id: article.id,
        title: article.title || 'Untitled article',
        content: article.content || '',
        tags: article.tags || [],
        authorName: article.authorName || 'Unknown author',
        confluenceUrl: article.confluenceUrl || '',
        pageId: article.pageId || '',
        createdAt: article.createdAt || null,
        contentError: article.contentError || '',
      })),
    };

  } catch (error) {
    console.error('codev API request failed:', error.message);

    return {
      success: false,
      message: 'Unable to connect to codev.',
      articles: [],
    };
  }
});

export const handler = resolver.getDefinitions();
