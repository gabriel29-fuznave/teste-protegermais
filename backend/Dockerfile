# Use uma imagem base oficial do Node.js.
# Escolha uma versão específica para builds reproduzíveis (ex: 20-alpine)
FROM node:20-alpine

# Define o diretório de trabalho no contêiner
WORKDIR /app

# Copia o package.json e o package-lock.json (se existir)
COPY package*.json ./

# Instala as dependências do projeto
# O uso de 'npm ci' é recomendado para builds de CI/CD pois instala as versões exatas do package-lock.json
RUN npm ci

# Copia o restante do código-fonte da aplicação
COPY . .

# Expõe a porta que a aplicação irá rodar
EXPOSE 4000

# Comando para iniciar a aplicação
# Substitua 'npm start' pelo comando real que inicia sua aplicação (ex: 'node server.js')
CMD [ "npm", "start" ]
