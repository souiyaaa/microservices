FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# Copy all your source code INTO the image permanently
COPY . .

# Expose the correct port matching your app setup
EXPOSE 3001

# Run the standard node server directly (no nodemon required for your friend)
CMD ["node", "src/server.js"]