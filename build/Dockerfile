FROM node:22.13.1

# Login to container as root user
USER root

ENV NODE_ENV=DEV

WORKDIR /app/app

COPY ./back-office/* /app/app


RUN groupmod -g 1001 node \
  && usermod -u 1001 -g 1001 node

RUN npm install

CMD ["npm", "run", "dev"]
EXPOSE 5173