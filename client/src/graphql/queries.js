export const GET_POSTS = `
  query {
    posts {
      id
      title
      content
      createdAt
    }
  }
`;

export const CREATE_POST = `
  mutation CreatePost($input: PostInput!) {
    createPost(input: $input) {
      id
      title
      content
      createdAt
    }
  }
`;
