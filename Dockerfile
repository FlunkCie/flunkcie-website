FROM node:22-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY server.js ./
COPY public/ ./public/
COPY content.json ./
COPY pictures/ ./pictures/

EXPOSE 3000
CMD ["node", "server.js"]
