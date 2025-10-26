📸 Moments – Frontend

Este é o frontend do projeto Moments, desenvolvido com AngularJS, que se integra à API construída em AdonisJS.
O sistema permite que usuários registrem seus melhores momentos, enviem imagens e interajam com outros usuários por meio de comentários.

---

🚀 Tecnologias Utilizadas

  AngularJS
   – Framework JavaScript para construção de SPAs
  
  HTML5
   e CSS3
  
  TypeScript
  
  Angular HttpClient
   – Comunicação com a API
  
  AdonisJS (Backend)
   – API REST utilizada

---

💡 Funcionalidades

🖼️ Cadastro de Momentos com título, descrição e imagem
  
📃 Listagem de Momentos com informações e data de criação
  
💬 Comentários para interação entre usuários
  
🔍 Visualização individual de momentos
  
🔗 Integração direta com o backend AdonisJS

---

🔗 Endpoints da API

  O frontend consome os seguintes endpoints da API AdonisJS:
  
  | Método     | Endpoint                          | Descrição                                         |
| :--------- | :-------------------------------- | :------------------------------------------------ |
| **GET**    | `/api/moments`                    | Lista todos os momentos cadastrados               |
| **POST**   | `/api/moments`                    | Cria um novo momento (título, descrição e imagem) |
| **GET**    | `/api/moments/:id`                | Retorna os detalhes de um momento específico      |
| **DELETE** | `/api/moments/:id`                | Remove um momento do sistema                      |
| **GET**    | `/api/get-image/:image`           | Retorna a imagem associada a um momento           |
| **POST**   | `/api/moments/:momentId/comments` | Adiciona um comentário a um momento               |

---

🧠 Sobre o Projeto

  O Moments foi criado para proporcionar um ambiente simples e interativo onde os usuários podem registrar momentos importantes de suas vidas e trocar experiências com outras pessoas.