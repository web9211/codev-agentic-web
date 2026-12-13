import Resolver from '@forge/resolver';
import { fetch } from '@forge/api';

const resolver = new Resolver();

const CODEV_PUBLIC_ARTICLES_URL = 'https://codev-agentic-web.onrender.com/api/public/v1/articles';
const MAX_QUERY_LENGTH = 250;
const MAX_RESULTS = 5;
const MAX_EXCERPT_LENGTH = 520;

const SEARCH_STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'could', 'do',
  'does', 'for', 'from', 'how', 'i', 'in', 'into', 'is', 'it', 'me', 'of',
  'on', 'or', 'please', 'should', 'that', 'the', 'their', 'this', 'to',
  'use', 'using', 'was', 'what', 'when', 'where', 'which', 'who', 'why',
  'with', 'would', 'find', 'search', 'show', 'article', 'articles',
  'tutorial', 'tutorials', 'documentation', 'docs', 'developer', 'developers',
  'codev', 'related', 'relevant', 'about', 'explain', 'explanation', 'understand'
]);

// Existing Confluence macro resolver. Kept unchanged.
resolver.define('getArticles', async () => {
  const apiUrl = process.env.API_URL;
  const apiKey = process.env.API_KEY || '';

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
        Accept: 'application/json',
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

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTags(value) {
  if (Array.isArray(value)) {
    return value
      .map(tag => String(tag ?? '').trim())
      .filter(Boolean)
      .slice(0, 20);
  }

  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed
          .map(tag => String(tag ?? '').trim())
          .filter(Boolean)
          .slice(0, 20);
      }
    } catch {
      // A plain-text tag is still useful as a single tag.
    }

    return value.trim() ? [value.trim()] : [];
  }

  return [];
}

function getSearchTerms(query) {
  const matches = normalizeText(query).match(/[\p{L}\p{N}][\p{L}\p{N}+#.-]*/gu) || [];

  return [...new Set(matches.filter(term =>
    term.length >= 2 && !SEARCH_STOP_WORDS.has(term)
  ))];
}

function tokenize(value) {
  return normalizeText(value).match(/[\p{L}\p{N}][\p{L}\p{N}+#.-]*/gu) || [];
}

function scoreArticle(article, normalizedQuery, terms) {
  const title = normalizeText(article.title);
  const content = normalizeText(article.content || article.excerpt);
  const tags = normalizeTags(article.tags).map(normalizeText);
  const titleTerms = new Set(tokenize(title));
  const contentTerms = new Set(tokenize(content));
  const tagTerms = new Set(tags.flatMap(tokenize));

  let score = 0;

  if (title.includes(normalizedQuery)) score += 20;
  if (content.includes(normalizedQuery)) score += 5;

  for (const term of terms) {
    if (titleTerms.has(term)) score += 8;
    if (tagTerms.has(term)) score += 7;
    if (contentTerms.has(term)) score += 2;
  }

  return score;
}

function getSafeArticleUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';

  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.toString() : '';
  } catch {
    return '';
  }
}

function makeExcerpt(article, terms) {
  const content = String(article.content || article.excerpt || '')
    .replace(/\s+/g, ' ')
    .trim();

  if (content.length <= MAX_EXCERPT_LENGTH) return content;

  const lowerContent = content.toLowerCase();
  const hitPositions = terms
    .map(term => lowerContent.indexOf(term.toLowerCase()))
    .filter(position => position >= 0);
  const firstHit = hitPositions.length ? Math.min(...hitPositions) : 0;

  let start = Math.max(0, firstHit - 170);
  let end = Math.min(content.length, start + MAX_EXCERPT_LENGTH);

  if (start > 0) {
    const nextSpace = content.indexOf(' ', start);
    if (nextSpace >= 0 && nextSpace < start + 40) start = nextSpace + 1;
  }

  if (end < content.length) {
    const previousSpace = content.lastIndexOf(' ', end);
    if (previousSpace > start) end = previousSpace;
  }

  const excerpt = content.slice(start, end).trim();
  return `${start > 0 ? '…' : ''}${excerpt}${end < content.length ? '…' : ''}`;
}

export const searchCodevArticles = async (payload = {}) => {
  const rawQuery = typeof payload.query === 'string' ? payload.query : '';
  const query = rawQuery.trim().slice(0, MAX_QUERY_LENGTH);

  if (query.length < 2) {
    return {
      success: false,
      message: 'Please provide a more specific technical search query.',
      coverage: 'Not searched',
      articles: [],
    };
  }

  const normalizedQuery = normalizeText(query);
  const terms = getSearchTerms(query);

  if (terms.length === 0) {
    return {
      success: false,
      message: 'The query does not contain enough searchable technical terms.',
      coverage: 'Not searched',
      articles: [],
    };
  }

  try {
    const fetchPage = async (page) => {
      const pageUrl = new URL(CODEV_PUBLIC_ARTICLES_URL);
      pageUrl.searchParams.set('limit', '50');
      pageUrl.searchParams.set('page', String(page));

      const response = await fetch(pageUrl.toString(), {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Codev API returned HTTP ' + response.status);
      }

      const data = await response.json();

      if (
        !data?.success ||
        !Array.isArray(data.articles) ||
        Number(data.page) !== page ||
        !Number.isInteger(Number(data.total)) ||
        Number(data.total) < 0 ||
        !Number.isInteger(Number(data.limit)) ||
        Number(data.limit) < 1
      ) {
        throw new Error('Invalid paginated Codev article response.');
      }

      return data;
    };

    const firstPage = await fetchPage(1);
    const total = Number(firstPage.total);
    const pageSize = Number(firstPage.limit);
    const pageCount = Math.ceil(total / pageSize);
    const allArticles = [...firstPage.articles];

    for (let page = 2; page <= pageCount; page++) {
      const nextPage = await fetchPage(page);

      if (
        Number(nextPage.total) !== total ||
        Number(nextPage.limit) !== pageSize ||
        Number(nextPage.page) !== page
      ) {
        throw new Error('Article count or pagination changed during search.');
      }

      allArticles.push(...nextPage.articles);
    }

    if (allArticles.length !== total) {
      throw new Error(
        'Incomplete Codev search: expected ' + total +
        ' articles but retrieved ' + allArticles.length + '.'
      );
    }

    const ranked = allArticles
      .map(article => ({
        article,
        score: scoreArticle(article, normalizedQuery, terms),
      }))
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score);

    const articles = ranked.slice(0, MAX_RESULTS).map(({ article }) => ({
      source: 'Codev',
      id: String(article.id || ''),
      title: String(article.title || 'Untitled article').slice(0, 200),
      author: String(article.authorName || 'Unknown author').slice(0, 100),
      tags: normalizeTags(article.tags),
      excerpt: makeExcerpt(article, terms),
      url: getSafeArticleUrl(article.confluenceUrl),
      createdAt: article.createdAt || null,
      updatedAt: article.updatedAt || null,
    }));

    return {
      success: true,
      query,
      coverage: 'All ' + total + ' public Codev articles',
      searchedArticleCount: allArticles.length,
      totalAvailableArticleCount: total,
      totalMatches: ranked.length,
      returnedCount: articles.length,
      articles,
    };
  } catch (error) {
    console.error('Codev Rovo article search failed:', error.message);

    return {
      success: false,
      message: 'Unable to complete the full Codev article search.',
      coverage: 'Search incomplete',
      articles: [],
    };
  }
};

export const handler = resolver.getDefinitions();
