# Base Node.js image
FROM node:20-alpine

# Set directory context
WORKDIR /app

# Copy dependency locks
COPY package*.json ./

# Install dependencies (only production for smaller size)
RUN npm ci --only=production

# Copy rest of backend logic
COPY . .

# Expose port
EXPOSE 5000

# Run Express server
CMD ["node", "server.js"]
