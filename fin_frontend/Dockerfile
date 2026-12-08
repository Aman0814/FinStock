FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci && npm cache clean --force

COPY . .
ARG VITE_API_URL=http://localhost:5167
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build && rm -rf node_modules

FROM nginx:1.29-alpine AS final
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
