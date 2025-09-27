# Stage 1: build the application
FROM node:18 AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the source code and build the React app
COPY . .
RUN npm run build

# Stage 2: serve with nginx web server
FROM nginx:alpine

# Copy the build output from the previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 to be accessible outside the container
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
