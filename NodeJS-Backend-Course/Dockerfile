# Use the lightweight Alpine image for Node.js 22 (LTS)
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install build dependencies for bcrypt (if needed on Alpine)
# RUN apk add --no-cache python3 make g++

# Copy package files first to leverage cache
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on
EXPOSE 5001

# Command to run the application
CMD ["node", "src/server.js"]
