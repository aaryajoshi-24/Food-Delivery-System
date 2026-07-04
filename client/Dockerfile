# Build stage
FROM node:20-alpine AS build-stage

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy full application codebase
COPY . .

# Compile Vite production bundle
RUN npm run build

# Production stage
FROM nginx:1.25-alpine AS production-stage

# Copy nginx config file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output to Nginx document root
COPY --from=build-stage /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
