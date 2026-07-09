import { Calendar, UserCircle } from 'lucide-react';

function PostCard({ post }) {
  const date = post.createdAt ? new Date(post.createdAt) : null;
  const formattedDate = date && !isNaN(date.getTime())
    ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
    : 'Just now';

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-300 group">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
          <UserCircle size={24} />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">Anonymous Author</p>
          <div className="flex items-center text-xs text-slate-500 mt-0.5">
            <Calendar size={12} className="mr-1" />
            <time>{formattedDate}</time>
          </div>
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
        {post.title}
      </h3>
      <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
        {post.content}
      </p>
    </article>
  );
}

export default PostCard;
