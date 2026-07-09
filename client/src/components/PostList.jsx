import PostCard from './PostCard';
import { FileQuestion, AlertCircle } from 'lucide-react';

function PostList({ posts, loading, error }) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map(n => (
          <div key={n} className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-200"></div>
              <div className="space-y-2">
                <div className="h-3 w-24 bg-slate-200 rounded"></div>
                <div className="h-2 w-16 bg-slate-200 rounded"></div>
              </div>
            </div>
            <div className="h-6 w-3/4 bg-slate-200 rounded mb-4"></div>
            <div className="space-y-2">
              <div className="h-4 w-full bg-slate-200 rounded"></div>
              <div className="h-4 w-5/6 bg-slate-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 flex items-start gap-3">
        <AlertCircle className="mt-0.5 flex-shrink-0" size={20} />
        <div>
          <h4 className="font-medium">Failed to load posts</h4>
          <p className="text-sm mt-1 opacity-90">{error}</p>
        </div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-white border border-slate-200 rounded-2xl border-dashed">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4 text-slate-400">
          <FileQuestion size={32} />
        </div>
        <h3 className="text-lg font-medium text-slate-900 mb-1">No posts yet</h3>
        <p className="text-slate-500">Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
