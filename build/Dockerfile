# Build Stage
FROM node:22.13.1 AS build
WORKDIR /app
COPY ../back-office/package*.json ./
RUN npm install
COPY ../back-office .
RUN npm run build
 
# Production Stage
FROM nginx:stable-alpine AS production
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]