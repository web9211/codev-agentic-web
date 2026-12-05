import React, { useEffect, useMemo, useState } from 'react';
import ForgeReconciler, {
  Text,
  Heading,
  Stack,
  Box,
  Spinner,
  Button,
  Link,
  Textfield,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const PAGE_SIZE = 5;

const App = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expanded, setExpanded] = useState([]);

  const loadArticles = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await invoke('getArticles');

      if (!result || !result.success) {
        throw new Error(result?.message || 'Unable to load articles.');
      }

      setArticles(Array.isArray(result.articles) ? result.articles : []);
      setExpanded([]);
    } catch (err) {
      setError(err.message || 'Unable to load codev articles.');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, selectedTag]);

  const allTags = useMemo(() => {
    return [
      ...new Set(
        articles.flatMap(article =>
          Array.isArray(article.tags) ? article.tags : []
        )
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter(article => {
      const tags = Array.isArray(article.tags) ? article.tags : [];

      const matchesTag =
        !selectedTag || tags.includes(selectedTag);

      const searchableText = [
        article.title,
        article.authorName,
        article.content,
        ...tags,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesTag && matchesSearch;
    });
  }, [articles, search, selectedTag]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const toggleExpanded = id => {
    setExpanded(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  return (
    <Stack space="space.200">
      <Box>
        <Heading size="large">codev Articles</Heading>
        <Text>
          Discover and explore developer knowledge from the codev community.
        </Text>
      </Box>

      <Textfield
        placeholder="Search articles, authors, tags, or content"
        value={search}
        onChange={event => setSearch(event.target.value)}
      />

      {allTags.length > 0 && (
        <Stack space="space.100">
          <Text>Filter by topic</Text>

          <Box>
            <Button
              appearance={!selectedTag ? 'primary' : 'default'}
              onClick={() => setSelectedTag('')}
            >
              All topics
            </Button>

            {allTags.map(tag => (
              <Button
                key={tag}
                appearance={selectedTag === tag ? 'primary' : 'default'}
                onClick={() =>
                  setSelectedTag(selectedTag === tag ? '' : tag)
                }
              >
                {tag}
              </Button>
            ))}
          </Box>
        </Stack>
      )}

      <Button
        appearance="primary"
        onClick={loadArticles}
        isDisabled={loading}
      >
        Refresh articles
      </Button>

      {loading && (
        <Box>
          <Spinner label="Loading articles" />
          <Text>Loading codev articles...</Text>
        </Box>
      )}

      {!loading && error && (
        <Stack space="space.100">
          <Text>{error}</Text>
          <Button onClick={loadArticles}>Retry</Button>
        </Stack>
      )}

      {!loading && !error && articles.length === 0 && (
        <Box>
          <Text>No articles available yet.</Text>
        </Box>
      )}

      {!loading && !error && articles.length > 0 &&
        filteredArticles.length === 0 && (
          <Box>
            <Text>No articles match your search or selected topic.</Text>
          </Box>
        )}

      {!loading && !error && visibleArticles.map(article => {
        const isExpanded = expanded.includes(article.id);
        const tags = Array.isArray(article.tags) ? article.tags : [];

        return (
          <Box key={article.id}>
            <Stack space="space.150">
              <Heading size="medium">
                {article.title || 'Untitled article'}
              </Heading>

              <Text>
                Author: {article.authorName || 'Unknown author'}
              </Text>

              {tags.length > 0 && (
                <Text>Topics: {tags.join(' · ')}</Text>
              )}

              {article.contentError && (
                <Text>{article.contentError}</Text>
              )}

              {article.content && (
                <Box>
                  <Text>
                    {isExpanded
                      ? article.content
                      : article.content.slice(0, 250) +
                        (article.content.length > 250 ? '…' : '')}
                  </Text>

                  {article.content.length > 250 && (
                    <Button
                      onClick={() => toggleExpanded(article.id)}
                    >
                      {isExpanded ? 'Show less' : 'Show preview'}
                    </Button>
                  )}
                </Box>
              )}

              {article.confluenceUrl && (
                <Link href={article.confluenceUrl}>
                  Open full article in Confluence
                </Link>
              )}
            </Stack>
          </Box>
        );
      })}

      {!loading && !error && filteredArticles.length > visibleCount && (
        <Button
          onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
        >
          Load more articles
        </Button>
      )}

      {!loading && !error && articles.length > 0 && (
        <Text>
          Showing {visibleArticles.length} of {filteredArticles.length}
          {' '}matching articles ({articles.length} total).
        </Text>
      )}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
