# API de Amigo Secreto

API simples para gerenciar sorteio de amigo secreto.

## Instalação

```bash
npm install
```

## Executar

```bash
npm start
```

A API estará disponível em: `http://localhost:3000`

## Endpoints

### 1. Adicionar Participante
**POST** `/participantes`
```json
{
  "nome": "João"
}
```

### 2. Listar Participantes
**GET** `/participantes`

### 3. Remover Participante
**DELETE** `/participantes/{nome}`

### 4. Realizar Sorteio
**POST** `/sortear`

### 5. Ver Resultado
**GET** `/resultado/{nome}`

### 6. Resetar Sistema
**POST** `/resetar`

## Exemplo de Uso

```bash
# Adicionar participantes
curl -X POST http://localhost:3000/participantes -H "Content-Type: application/json" -d "{\"nome\":\"João\"}"
curl -X POST http://localhost:3000/participantes -H "Content-Type: application/json" -d "{\"nome\":\"Maria\"}"
curl -X POST http://localhost:3000/participantes -H "Content-Type: application/json" -d "{\"nome\":\"Pedro\"}"

# Realizar sorteio
curl -X POST http://localhost:3000/sortear

# Ver resultado
curl http://localhost:3000/resultado/João
```
