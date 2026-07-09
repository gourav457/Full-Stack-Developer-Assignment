import { useState } from 'react';
import { PenSquare, Send } from 'lucide-react';

function AddPostForm({ onSubmit, loading }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title: title.trim(), content: content.trim() });
    setTitle('');
    setContent('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
      <div className="bg-slate-50/80 border-b border-slate-100 p-4 flex items-center gap-2">
        <PenSquare size={18} className="text-indigo-600" />
        <h2 className="font-semibold text-slate-800">Create Post</h2>
      </div>
      <form onSubmit={handleSubmit} className="p-5">
        <div className="mb-4">
          <label htmlFor="title" className="sr-only">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Article Title..."
            className="w-full text-lg font-medium placeholder:text-slate-400 border-0 border-b-2 border-transparent hover:border-slate-100 focus:border-indigo-600 focus:ring-0 px-0 py-2 transition-colors bg-transparent outline-none"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="content" className="sr-only">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="What's on your mind?"
            rows={focused || content ? 6 : 3}
            className="w-full resize-none placeholder:text-slate-400 border-0 focus:ring-0 px-0 py-2 transition-all bg-transparent text-slate-700 outline-none"
            required
          />
        </div>
        <div className="flex justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={loading || !title.trim() || !content.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={16} />
            )}
            <span>{loading ? 'Publishing...' : 'Publish'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPostForm;
