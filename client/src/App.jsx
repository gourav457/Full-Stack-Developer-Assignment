import { useState, useEffect } from 'react';
import AddPostForm from './components/AddPostForm';
import PostList from './components/PostList';
import { GET_POSTS, CREATE_POST } from './graphql/queries';
import { BookOpen } from 'lucide-react';

const GRAPHQL_URL = import.meta.env.VITE_GRAPHQL_URL || '/graphql';

async function fetchGraphQL(query, variables = {}) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(result.errors.map((e) => e.message).join(', '));
  }

  return result.data;
}

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchGraphQL(GET_POSTS);
      setPosts(data.posts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPost = async (input) => {
    try {
      setSubmitting(true);
      setError(null);
      const data = await fetchGraphQL(CREATE_POST, { input });
      setPosts((prev) => [data.createPost, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <BookOpen size={20} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              DevBlog
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Senior Developer Assignment
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column - Form */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <AddPostForm onSubmit={handleAddPost} loading={submitting} />
          </div>

          {/* Right Column - Feed */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Recent Posts</h2>
              <div className="text-sm text-slate-500 bg-slate-200/50 px-3 py-1 rounded-full font-medium">
                Feed
              </div>
            </div>
            {error && (
              <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl mb-6 border border-red-100">
                {error}
              </div>
            )}
            <PostList posts={posts} loading={loading} error={error} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
