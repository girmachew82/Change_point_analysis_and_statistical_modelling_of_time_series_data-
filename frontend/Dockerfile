# Build Stage
FROM node:20 AS build

WORKDIR /app

COPY . .
RUN npm install
RUN npm run build

# Production Stage
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html

# Expose frontend port
EXPOSE 80
