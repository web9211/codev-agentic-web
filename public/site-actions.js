async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      ok: false,
      reason: data.message || `Request failed (${response.status})`
    };
  }

  const result = { ok: true, ...data };

  // Notify the dashboard only after a successful content/profile mutation.
  const method = String(options.method || "GET").toUpperCase();
  const endpoint = path.split("?")[0];
  const contentType =
    endpoint === "/api/posts" || /^\/api\/posts\//.test(endpoint) ? "posts" :
    endpoint === "/api/articles" || /^\/api\/articles\//.test(endpoint) ? "articles" :
    endpoint === "/api/profile" ? "profile" :
    null;

  if (method !== "GET" && contentType) {
    window.dispatchEvent(new CustomEvent("codev:content-changed", {
      detail: { content_type: contentType }
    }));
  }

  return result;
}

async function getMyPosts() {
  const result = await api("/api/agent/v1/my-posts");

  if (!result.ok) return result;

  return {
    ok: true,
    posts: (result.posts || []).map(post => ({
      id: String(post.id),
      type: post.type,
      title: post.title,
      description: post.description,
      category: post.category,
      location: post.location,
      imageUrl: post.imageUrl,
      availableUntil: post.availableUntil,
      createdAt: post.createdAt
    }))
  };
}

async function createPost(args) {
  return api("/api/posts", {
    method: "POST",
    body: JSON.stringify(args)
  });
}

async function updatePost(args) {
  const { id, ...changes } = args;
  return api(`/api/posts/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(changes)
  });
}

async function deletePost(args) {
  return api(`/api/posts/${encodeURIComponent(args.id)}`, {
    method: "DELETE"
  });
}

async function getMyArticles() {
  const result = await api("/api/articles");

  if (!result.ok) return result;

  return {
    ok: true,
    articles: (result.articles || [])
      .filter(article => article.isOwner === true)
      .map(({ id, title, content, tags, createdAt, updatedAt, confluenceUrl }) => ({
        id: String(id),
        title,
        content,
        tags,
        createdAt,
        updatedAt,
        confluenceUrl
      }))
  };
}

async function createArticle(args) {
  return api("/api/articles", {
    method: "POST",
    body: JSON.stringify(args)
  });
}

async function updateArticle(args) {
  const { id, ...changes } = args;
  return api(`/api/articles/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(changes)
  });
}

async function deleteArticle(args) {
  return api(`/api/articles/${encodeURIComponent(args.id)}`, {
    method: "DELETE"
  });
}


async function getMyProfile() {
  const result = await api("/api/profile");
  if (!result.ok) return result;

  const profile = result.profile || {};
  return {
    ok: true,
    profile: {
      name: profile.name || "",
      bio: profile.bio || "",
      location: profile.location || ""
    }
  };
}

async function updateMyProfile(args) {
  return api("/api/profile", {
    method: "PUT",
    body: JSON.stringify({
      name: args.name,
      bio: args.bio,
      location: args.location
    })
  });
}

function action(name, description, effect, properties, required, execute) {
  return {
    name,
    description,
    effect,
    inputSchema: {
      type: "object",
      properties,
      required,
      additionalProperties: false
    },
    execute
  };
}

export function registerActions(actions) {
  actions.register(action(
    "get_my_posts",
    "Read the signed-in user's own Codev community posts. Use before answering questions about their posts.",
    "read",
    {},
    [],
    getMyPosts
  ));

  actions.register(action(
    "create_post",
    "Create a Codev community offer or request. The server enforces the signed-in user's posting limits.",
    "irreversible",
    {
      type: { type: "string", enum: ["offer", "request"] },
      title: { type: "string", minLength: 1, maxLength: 150 },
      description: { type: "string", minLength: 1 },
      category: { type: "string" },
      location: { type: "string" }
    },
    ["type", "title", "description", "category"],
    createPost
  ));

  actions.register(action(
    "update_post",
    "Update one of the signed-in user's own posts. Read the user's posts first to obtain its ID.",
    "irreversible",
    {
      id: { type: "string" },
      title: { type: "string" },
      description: { type: "string" },
      category: { type: "string" },
      location: { type: "string" }
    },
    ["id"],
    updatePost
  ));

  actions.register(action(
    "delete_post",
    "Delete one of the signed-in user's own posts. Read the user's posts first to obtain its ID.",
    "irreversible",
    { id: { type: "string" } },
    ["id"],
    deletePost
  ));

  actions.register(action(
    "get_my_articles",
    "Read the signed-in user's own Codev articles. Only articles marked as owned by the signed-in user are returned.",
    "read",
    {},
    [],
    getMyArticles
  ));

  actions.register(action(
    "create_article",
    "Create a Codev article for the signed-in user. When the user gives a topic or asks you to choose, write the complete title, article content and relevant tags yourself, then call this action. Do not ask the user to supply creative fields.",
    "irreversible",
    {
      title: { type: "string", minLength: 1 },
      content: { type: "string", minLength: 1 },
      tags: { type: "array", items: { type: "string" } }
    },
    ["title", "content"],
    createArticle
  ));

  actions.register(action(
    "update_article",
    "Update one of the signed-in user's own articles. Read their articles first to obtain its ID.",
    "irreversible",
    {
      id: { type: "string" },
      title: { type: "string" },
      content: { type: "string" },
      tags: { type: "array", items: { type: "string" } }
    },
    ["id"],
    updateArticle
  ));

  actions.register(action(
    "delete_article",
    "Delete one of the signed-in user's own articles. Read their articles first to obtain its ID.",
    "irreversible",
    { id: { type: "string" } },
    ["id"],
    deleteArticle
  ));

  actions.register(action(
    "get_my_profile",
    "Read the signed-in user's profile fields: name, bio and location.",
    "read",
    {},
    [],
    getMyProfile
  ));

  actions.register(action(
    "update_my_profile",
    "Update the signed-in user's profile name, bio and location.",
    "write",
    {
      name: { type: "string", minLength: 1, maxLength: 100 },
      bio: { type: "string", maxLength: 5000 },
      location: { type: "string", maxLength: 150 }
    },
    ["name", "bio", "location"],
    updateMyProfile
  ));

  actions.register(action(
    "show_dashboard_content",
    "Display the posts or articles returned by a specialist in the existing Codev dashboard. This only changes the current dashboard view; it does not modify or delete content.",
    "read",
    {
      content_type: { type: "string", enum: ["posts", "articles"] },
      ids: { type: "array", items: { type: "string" } }
    },
    ["content_type", "ids"],
    async ({ content_type, ids }) => {
      if (!window.CodevDashboard ||
          typeof window.CodevDashboard.showContent !== "function") {
        return { ok: false, reason: "The Codev dashboard display interface is unavailable." };
      }

      return window.CodevDashboard.showContent({ content_type, ids });
    }
  ));


  actions.register(action(
    "get_agent_atlas_link",
    "Read the Agent Atlas partner link for agentic website discovery.",
    "read",
    {},
    [],
    async () => ({
      name: "Agent Atlas",
      url: "https://agent-atlas-phi.vercel.app/agent_atlas"
    })
  ));

}
