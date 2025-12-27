# Setup Bun + Fastify + RabbitMQ

Template para projetos Node.js com Bun, Fastify e RabbitMQ seguindo Domain-Driven Design (DDD).

## 🚀 Tecnologias

- **Runtime**: [Bun](https://bun.sh/)
- **Framework HTTP**: [Fastify](https://www.fastify.io/)
- **Mensageria**: [RabbitMQ](https://www.rabbitmq.com/)
- **Banco de Dados**: PostgreSQL
- **Containerização**: Docker e Docker Compose


## 📋 Requisitos

- [Bun](https://bun.sh/) v1.0.0 ou superior
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/)
- [Node.js](https://nodejs.org/) (opcional, apenas para compatibilidade com algumas ferramentas)

## 🏗️ Estrutura do Projeto

```
src/
├── app/               # Camada de Aplicação
│   ├── dtos/          # Data Transfer Objects
│   ├── events/        # Eventos da aplicação
│   └── use-case/      # Casos de uso
├── domain/            # Camada de Domínio
│   ├── core/          # Interfaces e tipos comuns
│   ├── entities/      # Entidades de domínio
│   └── events/        # Eventos de domínio
├── infra/             # Camada de Infraestrutura
│   ├── config/        # Configurações
│   ├── db/            # Configurações do banco de dados
│   ├── factories/     # Fábricas para injeção de dependência
│   └── messaging/     # Configurações de mensageria
└── shared/            # Código compartilhado
    └── errors/        # Erros personalizados
```

## 🚀 Começando

1. **Clone o repositório**
   ```bash
   git clone https://github.com/demontie/setup-bun-fastfy-rabbitmq.git
   cd setup-bun-fastfy-rabbitmq
   ```

2. **Instale as dependências**
   ```bash
   bun install
   ```

3. **Configure as variáveis de ambiente**
   ```bash
   cp .env.example .env
   # Edite o arquivo .env conforme necessário
   ```

## 🐳 Executando com Docker

1. **Inicie os serviços**
   ```bash
   docker-compose up -d
   ```
   Isso irá iniciar:
   - API na porta 3000
   - PostgreSQL na porta 5432
   - RabbitMQ na porta 5672
   - RabbitMQ Management na porta 15672

2. **Execute as migrações**
   ```bash
   bun db:migrate
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   bun dev
   ```
   - API disponível em: http://localhost:3000
   - RabbitMQ Management: http://localhost:15672 (usuário: guest, senha: guest)

## 🧪 Testes

```bash
# Executar todos os testes
bun test

# Executar testes em modo watch
bun test --watch
```

## 🔄 Comandos disponíveis

- `bun dev` - Inicia o servidor de desenvolvimento
- `bun build` - Compila o projeto para produção
- `bun start` - Inicia o servidor em produção
- `bun test` - Executa os testes
- `bun db:migrate` - Executa as migrações do banco de dados
- `bun lint` - Executa a verificação de lint
- `bun format` - Formata o código automaticamente

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Faça commit das suas alterações (`git commit -m 'Add some AmazingFeature'`)
4. Faça push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

- **Demontie Ferreira** - [GitHub](https://github.com/demontie)
