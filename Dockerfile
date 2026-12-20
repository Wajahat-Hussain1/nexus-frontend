# ============================================================
# Stage 1 - BUILD: compile the React (Vite) app into static files
# ============================================================
FROM node:20-alpine AS build
WORKDIR /app

# Copy only the dependency manifests first so this layer is cached
# until package.json / package-lock.json actually change
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the source and create the production build (-> /app/dist)
COPY . .
RUN npm run build

# ============================================================
# Stage 2 - RUNTIME: serve only the built files with Nginx
# (Node, source code and node_modules are NOT in the final image)
# ============================================================
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
