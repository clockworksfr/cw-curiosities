# Build context: repository root
#   docker build -f .docker/deploy/Dockerfile -t cw-curiosities .

# ---- Build: compile the Angular app to static files ----
# Angular 14 does not support anything newer than Node 16.
FROM node:16-bullseye AS build

USER node
WORKDIR /home/node

# Install dependencies first so this layer is cached until the lockfile changes
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY --chown=node:node . .
RUN npm run build:prod

# ---- Runtime: serve the static bundle with nginx ----
FROM nginx:1.30-alpine

LABEL maintainer="Simon Dupont <simon@clockworks.fr>"

COPY .docker/deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /home/node/dist/cw-curiosities /usr/share/nginx/html

EXPOSE 80
