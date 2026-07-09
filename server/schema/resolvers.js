const Post = require('../models/Post');

const formatPost = (post) => {
  if (!post) return null;
  return {
    id: post.id,
    title: post.title,
    content: post.content,
    createdAt: post.createdAt ? post.createdAt.toISOString() : null,
    updatedAt: post.updatedAt ? post.updatedAt.toISOString() : null,
  };
};

const root = {
  posts: async () => {
    const posts = await Post.find().sort({ createdAt: -1 });
    return posts.map(formatPost);
  },
  post: async ({ id }) => {
    const post = await Post.findById(id);
    return formatPost(post);
  },
  createPost: async ({ input }) => {
    const post = new Post({
      title: input.title,
      content: input.content,
    });
    const saved = await post.save();
    return formatPost(saved);
  },
};

module.exports = root;
