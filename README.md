Sistema de Registro de Visitas Técnicas
Este projeto é uma aplicação Full Stack desenvolvida para o gerenciamento e registro de visitas técnicas. O sistema permite o cadastro de usuários, autenticação e o registro de visitas com geolocalização (mapas) e captura de fotos.

Tecnologias Utilizadas
Frontend (Mobile)
React Native com Expo (Router)

1.Expo Camera: Para captura de fotos das visitas.

2.React Native Maps: Para seleção da localização no mapa.

3.AsyncStorage: Armazenamento local do ID do usuário.

Backend (API)
Node.js com Express

1.MySQL: Banco de dados relacional.

2.Multer: Upload e gerenciamento de arquivos de imagem.

3.CORS: Permissão de acesso entre plataformas.

🛠️ Configuração do Ambiente

   Banco de Dados (MySQL)
   Execute o script abaixo no seu MySQL para criar a estrutura necessária:

SQL
CREATE DATABASE VisitasTecnicas;
USE VisitasTecnicas;

CREATE TABLE usuarios (
id INT AUTO_INCREMENT PRIMARY KEY,
email VARCHAR(255) UNIQUE NOT NULL,
senha VARCHAR(255) NOT NULL,
criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE visitas (
id INT AUTO_INCREMENT PRIMARY KEY,
usuario_id INT NOT NULL,
nome_local VARCHAR(255) NOT NULL,
observacao TEXT,
latitude DECIMAL(10, 8) NOT NULL,
longitude DECIMAL(11, 8) NOT NULL,
foto_url VARCHAR(500),
data_hora DATETIME NOT NULL,
FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
); 2. Backend (Node.js)
Acesse a pasta do servidor.

Crie um arquivo .env na raiz com as suas credenciais:

Code snippet
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=VisitasTecnicas
PORT=3000
Instale as dependências e inicie o servidor:

Bash
npm install
node index.js 3. Frontend (React Native / Expo)
Acesse a pasta do app.

No arquivo de conexão (Cadastro/Visitas), certifique-se de que a URL aponte para o IP da sua máquina na rede:
const API_URL = 'http://192.168.10.127:3000';

Instale as dependências e inicie:

Bash
npm install
npx expo start
📸 Funcionalidades
Cadastro e Login: Sistema de autenticação de funcionários.

Mapa Interativo: Permite marcar o local exato da visita técnica.

Captura de Foto: Uso da câmera do dispositivo para registrar a visita.

Upload de Imagens: Armazenamento das fotos no servidor backend.

Histórico: Visualização das visitas enviadas ao banco de dados.
