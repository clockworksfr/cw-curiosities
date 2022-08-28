FROM node:16

# Fix Timezone
RUN rm /etc/localtime && ln -s /usr/share/zoneinfo/Europe/Paris /etc/localtime

USER node

WORKDIR /home/node

EXPOSE 4200
EXPOSE 9876

ENTRYPOINT npm install && npm run ng -- serve --port 4200 --host 0.0.0.0
