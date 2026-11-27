# Plano de Implementacao - SilosTech

## Objetivo do plano
Definir, sem implementar neste momento, como integrar ponta a ponta a solucao de monitoramento de silos (Arduino -> banco -> API -> dashboard), com base em `especificacao.md`.

## Arquivos a alterar ou criar

### Banco de dados
- Alterar: `Algoritmo/web-data-viz/src/database/Silos-Techbd.sql`
  - Consolidar estrutura final das tabelas `empresa`, `usuario`, `silo`, `sensor`, `leitura`, `usuario_silo`.
  - Adicionar seeds minimas para ambiente local de validacao.

### Aquisicao de dados (Arduino API)
- Alterar: `Arquitetura Computacional/dat-acqu-ino/main.js`
  - Parametrizar `fkSensor` por ambiente (evitar valores fixos no codigo).
  - Garantir tratamento de erro serial e reconexao basica.
- Alterar (opcional para observabilidade): `Arquitetura Computacional/dat-acqu-ino/index.html`
  - Usar como painel tecnico de leitura serial durante testes.

### Backend web-data-viz
- Alterar: `Algoritmo/web-data-viz/app.js`
  - Registrar rotas novas e middleware de autenticacao (quando aplicavel).
- Alterar: `Algoritmo/web-data-viz/src/database/config.js`
  - Padronizar tratamento de erro e logs de banco.
- Alterar/Criar:
  - `Algoritmo/web-data-viz/src/routes/medidas.js`
  - `Algoritmo/web-data-viz/src/controllers/medidaController.js`
  - `Algoritmo/web-data-viz/src/models/medidaModel.js`
  - Migrar da logica de aquario para logica de silo/sensor/leitura.
- Alterar/Criar:
  - `Algoritmo/web-data-viz/src/routes/usuariosSilos.js`
  - `Algoritmo/web-data-viz/src/controllers/usuarioSiloController.js`
  - `Algoritmo/web-data-viz/src/models/usuarioSiloModel.js`
  - Consolidar vinculo N:N usuario <-> silo e consulta por usuario logado.

### Front-end (dashboard e cadastro)
- Alterar: `Algoritmo/web-data-viz/public/dashboard2.html`
  - Trocar dados mockados por dados da API.
  - Aplicar filtros de periodo (7/12) sobre dados reais.
  - Exibir status de ocupacao: Risco/Normal/Atencao.
- Alterar: `Algoritmo/web-data-viz/public/css/style2.css`
  - Ajustes visuais de estados (cores por nivel).
- Alterar: `Algoritmo/web-data-viz/public/login.html`
  - Garantir persistencia de dados de sessao relevantes (idUsuario, fkEmpresa, perfil).
- Alterar: `Algoritmo/web-data-viz/public/cadEmpresa.html`, `Algoritmo/web-data-viz/public/cadastroUsuario.html`, `Algoritmo/web-data-viz/public/cadSilo.html`
  - Completar fluxo real de cadastro em 3 etapas e vinculo inicial usuario-silo.

## Componentes da solucao
- Coleta: Arduino + HC-SR04 com envio serial.
- Ingestao: API `dat-acqu-ino` consumindo serial e gravando em `leitura`.
- Persistencia: MySQL com historico por sensor/silo/empresa.
- API web: `web-data-viz` expondo endpoints de autenticacao, vinculos e metricas.
- Visualizacao: dashboard web com KPIs, grafico e status operacional.

## Fluxo funcional proposto
- Cadastro: empresa -> usuario -> silo -> sensor -> vinculo usuario_silo.
- Operacao: Arduino mede distancia -> `dat-acqu-ino` grava leitura -> backend agrega dados -> dashboard consulta e renderiza KPIs/grafico.
- Gestao: usuario autenticado ve apenas silos vinculados.
- Alerta: classificacao por ocupacao e destaque visual no dashboard.

## Regras de negocio (implementacao)
- Formula tonelada: `((400 - valorLeitura) / 400) * 35`.
- Formula ocupacao: `((400 - valorLeitura) / 400) * 100`.
- Faixas de ocupacao:
  - Risco: abaixo de 40%
  - Normal: entre 40% e 80%
  - Atencao: acima de 80%
- Leitura deve ter timestamp e `fkSensor` valido.
- Cada `sensor` pertence a um `silo`; cada `silo` pertence a uma `empresa`.
- Acesso ao dashboard exige autenticacao.
- Usuario visualiza apenas silos ativos no vinculo `usuario_silo`.

## Decisoes tecnicas
- Manter stack atual (Node.js + Express + mysql2 + Chart.js).
- Evitar quebra de contrato: criar endpoints novos para silo sem remover os existentes ate migracao completa.
- Centralizar calculos no backend para consistencia (frontend apenas exibe).
- Usar desvinculo logico (`ativo = 0`) em `usuario_silo` para manter historico.
- Padronizar nomes de campos/retornos da API para reduzir adaptacoes no front.

## Etapas de implementacao e validacao

1. Consolidar schema SQL e relacionamento N:N
- Entrega: script SQL unico e executavel com `usuario_silo` e constraints.
- Validacao: executar script do zero em banco limpo; inserir dados de teste e validar FKs/UNIQUE/CHECK.

2. Ajustar aquisicao de dados Arduino
- Entrega: gravacao robusta em `leitura` com `fkSensor` parametrizado.
- Validacao: subir `dat-acqu-ino`, simular leituras, confirmar inserts e timestamps no MySQL.

3. Refatorar modulo de medidas para silos
- Entrega: endpoints de ultimas leituras e tempo real por silo/sensor/usuario.
- Validacao: testar com cliente HTTP (status 200/204/500), conferir payload e ordenacao temporal.

4. Integrar vinculo usuario-silo na API
- Entrega: endpoints de vincular/listar/desativar com regras de acesso.
- Validacao: criar vinculo, listar por usuario, desativar e confirmar que nao aparece em consultas ativas.

5. Integrar dashboard com dados reais
- Entrega: `dashboard2.html` consumindo API para KPIs, grafico 7/12 dias e status de ocupacao.
- Validacao: comparar valores da tela com query SQL de referencia para o mesmo periodo.

6. Completar fluxo de cadastro em 3 etapas
- Entrega: telas de cadastro persistindo empresa, usuario, silo e vinculo inicial.
- Validacao: executar fluxo completo via navegador e confirmar registros em todas as tabelas.

7. Aplicar regras de autenticacao e escopo de visualizacao
- Entrega: bloqueio de acesso ao dashboard sem sessao e filtro por usuario logado.
- Validacao: tentar acesso sem login (bloqueado) e com login (acesso apenas aos silos vinculados).

8. Homologacao funcional e nao funcional
- Entrega: checklist final com criterios da especificacao.
- Validacao: teste de regressao dos fluxos principais, responsividade basica (desktop/mobile) e tempo de atualizacao aceitavel.

## Criterios de pronto (DoD)
- KPIs e grafico exibem dados reais e consistentes com o banco.
- Classificacao Risco/Normal/Atencao aplicada corretamente.
- Fluxo de cadastro e login funcional de ponta a ponta.
- Relacao N:N usuario-silo ativa e usada para controle de escopo.
- Evidencias de teste registradas (prints, queries e resultados de chamadas HTTP).
