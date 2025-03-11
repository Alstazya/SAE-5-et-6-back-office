# Build Stage
FROM node:22.13.1 AS build
WORKDIR /app
COPY ./back-office/package*.json ./
RUN npm install
COPY ./back-office/* .
RUN npm run build

# Production Stage
FROM nginx:stable-alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/sites-available/back-office
RUN sudo ln -s /etc/nginx/sites-available/back-office /etc/nginx/sites-enabled/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]