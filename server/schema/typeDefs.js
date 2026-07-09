const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Post {
    id: ID!
    title: String!
    content: String!
    createdAt: String
    updatedAt: String
  }

  input PostInput {
    title: String!
    content: String!
  }

  type Query {
    posts: [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    createPost(input: PostInput!): Post!
  }
`);

module.exports = schema;
