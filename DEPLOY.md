# Deploy no Easypanel

## 🚀 Passos para Deploy

### 1. Subir para o Git

```bash
git add .
git commit -m "feat: apresentação finalizada e pronta para deploy"
git push origin main
```

### 2. Configurar no Easypanel

1. **Criar novo App** no Easypanel
2. **Conectar ao Repositório Git**
3. **Configurações:**
   - **Tipo**: Docker
   - **Porta**: 80
   - **Dockerfile**: Usa o `Dockerfile` na raiz do projeto
   - **Build Args**: Nenhum necessário

### 3. Variáveis de Ambiente

Nenhuma variável de ambiente necessária - tudo está configurado no build.

### 4. Deploy

O Easypanel vai:

- Clonar o repositório
- Executar o build do Docker (Node.js)
- Criar a build de produção com Vite
- Servir com Nginx otimizado
- Expor na porta 80

## 📝 Detalhes Técnicos

- **Node**: 20-alpine
- **Servidor**: Nginx Alpine
- **Build**: Multi-stage para otimização
- **Compressão**: Gzip habilitado
- **Cache**: Headers otimizados para assets estáticos
- **SPA**: Routing configurado (fallback para index.html)

## ✅ Features Incluídas

- ✅ Compressão Gzip
- ✅ Cache de assets (1 ano)
- ✅ Security headers
- ✅ Health check endpoint (`/health`)
- ✅ SPA routing
- ✅ Build otimizado e minificado

## 🔍 Verificar Deploy

Após deploy, acesse:

- **Site**: `https://seu-dominio.com`
- **Health Check**: `https://seu-dominio.com/health`
