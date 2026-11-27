# Relatorio de Implementacao - SilosTech

## Arquivos alterados

### Banco de dados
- `Algoritmo/web-data-viz/src/database/Silos-Techbd.sql`

### Aquisicao de dados (Arduino API)
- `Arquitetura Computacional/dat-acqu-ino/main.js`

### Backend web-data-viz
- `Algoritmo/web-data-viz/app.js`
- `Algoritmo/web-data-viz/src/database/config.js`
- `Algoritmo/web-data-viz/src/models/empresaModel.js`
- `Algoritmo/web-data-viz/src/controllers/empresaController.js`
- `Algoritmo/web-data-viz/src/models/usuarioModel.js`
- `Algoritmo/web-data-viz/src/controllers/usuarioController.js`
- `Algoritmo/web-data-viz/src/models/medidaModel.js`
- `Algoritmo/web-data-viz/src/controllers/medidaController.js`
- `Algoritmo/web-data-viz/src/routes/medidas.js`
- `Algoritmo/web-data-viz/src/models/usuarioSiloModel.js`
- `Algoritmo/web-data-viz/src/controllers/usuarioSiloController.js`
- `Algoritmo/web-data-viz/src/routes/usuariosSilos.js`
- `Algoritmo/web-data-viz/src/models/siloModel.js`
- `Algoritmo/web-data-viz/src/controllers/siloController.js`
- `Algoritmo/web-data-viz/src/routes/silos.js`
- `Algoritmo/web-data-viz/src/middlewares/autenticacao.js`

### Front-end
- `Algoritmo/web-data-viz/public/dashboard2.html`
- `Algoritmo/web-data-viz/public/login.html`
- `Algoritmo/web-data-viz/public/cadEmpresa.html`
- `Algoritmo/web-data-viz/public/cadastroUsuario.html`
- `Algoritmo/web-data-viz/public/cadSilo.html`

## Decisoes tomadas fora do plano
- O plano previa leitura em `docs/especificacao.md` e `docs/plano-implementacao.md`, mas os arquivos existentes estavam na raiz (`especificacao.md` e `plano-implementacao.md`). A implementacao seguiu esses arquivos existentes.
- Para cumprir o fluxo `empresa -> usuario -> silo -> sensor -> vinculo`, foi criado um modulo dedicado de silos (`/silos`) com criacao de sensor no mesmo fluxo de cadastro.
- Para autenticacao basica sem JWT/sessao de servidor, foi aplicado middleware por header `x-usuario-id` nas rotas de dashboard e listagem de silos por usuario.

## Validacoes executadas

### Etapa 1 - Schema SQL e N:N
- Validacao tentada com cliente MySQL local.
- Resultado: ambiente sem cliente `mysql` instalado (`mysql: command not found`).
- Validacao estrutural realizada por revisao do script consolidado com constraints `FK`, `UNIQUE`, `CHECK` e seeds minimas.

### Etapa 2 - Aquisicao Arduino
- Comando: `node main.js` em `Arquitetura Computacional/dat-acqu-ino`.
- Resultado: API sobe na porta `3300`, reconexao serial ativa e endpoint disponivel.
- Comando: `curl -i http://localhost:3300/sensores/digital`.
- Resultado: `HTTP/1.1 200 OK` com payload `[]`.

### Etapas 3 e 4 - Medidas e vinculo usuario-silo
- Validacao de sintaxe JS com `node --check` para controllers/models/routes alterados.
- Resultado: sem erros de sintaxe.
- Comando: `curl -i http://localhost:3333/medidas/dashboard/usuario/1?periodo=7` sem header.
- Resultado: `401 Unauthorized` (middleware de autenticacao funcionando).
- Comando: `curl -i http://localhost:3333/usuarios-silos/usuario/1` sem header.
- Resultado: `401 Unauthorized` (escopo protegido).

### Etapas 5, 6 e 7 - Dashboard real, cadastro e autenticacao
- Validacao de sintaxe backend concluida com sucesso (`node --check`).
- Fluxo front-end implementado para cadastro em 3 etapas e persistencia de sessao.
- Dashboard atualizado para consumir `/medidas/dashboard/usuario/:fkUsuario` com filtro 7/12 e classificacao de ocupacao.

### Etapa 8 - Homologacao funcional e nao funcional
- Tentativa de execucao do backend `web-data-viz` realizada.
- Resultado: endpoints respondem, mas as chamadas de dados reais retornam erro por banco indisponivel no ambiente atual (`Unknown database 'db_silostech'`).

## Pendencias
- Subir MySQL local e executar `Algoritmo/web-data-viz/src/database/Silos-Techbd.sql` para criar `db_silostech`.
- Revalidar Etapa 1 de forma completa (execucao do script do zero e teste de constraints no banco).
- Revalidar Etapas 3, 4, 5, 6 e 7 com banco ativo para confirmar payloads reais e fluxo ponta a ponta.
- Testar comparacao dos KPIs da tela com query SQL de referencia (criterio da Etapa 5).
- Validar responsividade final do dashboard em desktop e mobile com dados reais.
