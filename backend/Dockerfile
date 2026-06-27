FROM node:18-slim

# Install Poppler (pdftoppm) and Tesseract for OCR
RUN apt-get update \
  && apt-get install -y --no-install-recommends poppler-utils tesseract-ocr \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

# install only production dependencies
COPY package*.json ./
RUN npm ci --production

# copy source
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "src/server.js"]
