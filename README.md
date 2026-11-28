# Trabalho G2 — CRUD de Pontos Geográficos
**Consumo da GeoPoint API com HTML, CSS e JavaScript puro**

| Campo | |
|---|---|
| **Disciplina** | Desenvolvimento Frontend |
| **Professor** | Matheus |
| **Aluno(s)** | Antonio Carlos P Vancini |

---
## Como Rodar
    LINK DA APRESENTAÇAO:
    https://drive.google.com/file/d/1pO5yQQvetfMoc1_AEkY0Ymet-2rk4zEg/view?usp=sharing
    
## Tecnologias

- HTML5 com tags semânticas
- CSS3 externo (sem frameworks)
- JavaScript Vanilla — `fetch`, `async/await`, manipulação de DOM

---

## Como Rodar

O frontend consome uma API já publicada. Não é necessário rodar nenhum backend localmente.

1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` diretamente no navegador, ou use a extensão **Live Server** do VS Code.

---

## API

- **Base URL:** `https://geopoint-api-lvlo.onrender.com`
- **Recurso:** `https://geopoint-api-lvlo.onrender.com/api/points`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/points` | Lista todos os pontos |
| GET | `/api/points/{id}` | Busca um ponto por ID |
| POST | `/api/points` | Cadastra novo ponto |
| PUT | `/api/points/{id}` | Atualiza um ponto |
| DELETE | `/api/points/{id}` | Remove um ponto |

---

## Estrutura de Pastas

```
├── index.html           → Listagem de pontos
├── pages/
│   ├── formulario.html  → Cadastro e edição (mesmo arquivo)
│   └── detalhe.html     → Visualização e exclusão
├── css/
│   └── style.css
└── js/
    ├── api.js           → Todas as chamadas fetch centralizadas
    ├── lista.js         → Lógica da listagem e filtro
    ├── formulario.js    → Lógica de POST e PUT
    └── detalhe.js       → Lógica de GET por ID e DELETE
```

---

## Telas da Aplicação

### 1. Listagem de Pontos (`index.html`)
### 1. Listagem sem pontos cadastrados
![Tela inicial sem pontos cadastrados](prints/Tela%20inicial%20sem%20pontos%20cadastrados.png)

### 2. Listagem com pontos cadastrados
![Tela inicial com pontos cadastrados](prints/Tela%20inicial%20com%20pontos%20cadastrados.png)

### 3. Cadastro de Novo Ponto
![Cadastrar novo ponto](prints/Cadastrar%20novo%20ponto.png)

### 4. Edição de Ponto
![Editar ponto](prints/Editar%20ponto.png)

### 5. Detalhes do Ponto
![Descrição do ponto](prints/Descri%C3%A7ao%20do%20ponto.png)
