# Build Stage
FROM node:22.13.1 AS build
WORKDIR /app
COPY ./back-office/package*.json ./
RUN npm install
COPY ./back-office/* .
RUN npm run build

# Production Stage
FROM nginx:stable-perl AS production
RUN apt update && apt upgrade -y && apt install nano -y
COPY --from=build /app/dist /var/www/html
COPY nginx.conf /etc/nginx/sites-available/back-office
COPY nginx.conf /etc/nginx/sites-enabled/back-office
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]