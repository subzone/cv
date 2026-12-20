# Build stage
FROM node:22-alpine AS build
WORKDIR /app
COPY . /app/
RUN npm ci --no-audit --no-fund
RUN npm run build

# Serve stage
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]