import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: process.env.PORT || 4000,
  postgresUrl: process.env.POSTGRES_URL!,
  pineconeApiKey: process.env.PINECONE_API_KEY!,
  pineconeEnv: process.env.PINECONE_ENV!
};
