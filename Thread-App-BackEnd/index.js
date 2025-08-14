const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const express = require("express");
const gql = require("graphql-tag");

const init = async () => {
    const app = express();
    const PORT = process.env.PORT || 3000;

    // Apply JSON middleware globally
    app.use(express.json());

    // GraphQL schema
    const typeDefs = gql`
        type Query {
            hello: String
            say(name: String): String
        }
    `;

    // GraphQL resolvers
    const resolvers = {
        Query: {
            hello: () => "Hello world!",
            say: (_, args) => `Hey ${args.name} how are you`
        },
    };

    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    // Simple REST endpoint
    app.get("/", (req, res) => {
        res.json({ message: "Hello World" });
    });

    // GraphQL endpoint - no need for express.json() again
    app.use(
        "/graphql",
        expressMiddleware(server)
    );

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
    });
};

init();