FROM nginx:alpine
RUN echo 'server { listen 80; location / { proxy_pass https://monogram-pbpu.onrender.com; proxy_ssl_server_name on; proxy_set_header Host monogram-pbpu.onrender.com; proxy_http_version 1.1; proxy_set_header Upgrade $http_upgrade; proxy_set_header Connection "upgrade"; } }' > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
