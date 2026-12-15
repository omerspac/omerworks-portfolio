# Use Node.js
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Build Next.js application
RUN npm run build

# Expose application port
EXPOSE 3000

# Start production server
CMD ["npm", "run", "start"]

