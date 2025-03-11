# Build Stage
FROM node:22.13.1 AS build
WORKDIR /app
COPY ./back-office/package*.json ./
RUN npm install
COPY ./back-office/* .
RUN npm run build

# Production Stage
FROM forge-registry.iut-larochelle.fr/nginx/nginx-1.23.3 AS production
COPY --from=build /app/dist /var/www/html
COPY nginx.conf /etc/nginx/sites-available/back-office
COPY nginx.conf /etc/nginx/sites-enabled/back-office
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]