FROM node:16

COPY --chown=node:node . /home/node
WORKDIR /home/node

USER node
RUN npm install

RUN npm run build:prod

FROM nginx:stable

LABEL maintainer="Simon Dupont <simon@clockworks.fr>"

COPY --from=0 /home/node/dist/cw-curiosities /usr/share/nginx/html
COPY .docker/deploy/nginx.conf /etc/nginx/nginx.conf
