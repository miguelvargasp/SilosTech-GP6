# Especificação do Projeto SilosTech

## Título do projeto
Monitoramento Inteligente de Estoque em Silos de Soja com Sensor Ultrassônico

## Contexto
O agronegócio representa parcela relevante da economia brasileira, e a soja é um dos principais produtos armazenados em silos. Nesse cenário, perdas por falhas de controle de estoque, medições manuais imprecisas e inspeções presenciais em ambientes de risco impactam custos, segurança e tomada de decisão.

O projeto SilosTech nasce para resolver esse problema por meio de monitoramento contínuo de nível de grãos com sensor ultrassônico HC-SR04, integração com Arduino e visualização em dashboard web, reduzindo dependência de estimativas manuais e aumentando a confiabilidade operacional.

## Objetivo
Desenvolver uma solução de baixo custo para monitorar continuamente o nível de ocupação de silos de soja, transformar medições físicas em dados digitais, armazenar histórico em banco de dados e disponibilizar indicadores para gestão de estoque, previsão de reposição e prevenção de perdas.

## Escopo
### Dentro do escopo
- Captura de distância com sensor ultrassônico HC-SR04.
- Processamento de dados em microcontrolador Arduino Uno R3.
- Envio de leituras para banco de dados relacional.
- Sistema web com autenticação e dashboard de acompanhamento.
- Exibição de KPIs e gráfico histórico de ocupação.
- Geração de alertas para condições fora do padrão.
- Fluxo inicial de cadastro com ordem: empresa, usuário e silo.

### Fora do escopo
- Correção automática de problemas operacionais no silo.
- Automação física de carga/descarga de grãos.
- Substituição da inspeção técnica quando houver necessidade operacional.
- Manutenção elétrica/mecânica da infraestrutura do cliente.

## Funcionalidades (conforme PDF)
- Sistema de login para acesso ao painel.
- Leitura de distância utilizando HC-SR04.
- Processamento e armazenamento de valores coletados.
- Comparação das medições com limites definidos.
- Emissão de alertas para anomalias.
- Acompanhamento histórico por dashboard.
- Suporte ao cliente 24/7.

### Indicadores e visualizações esperados
- KPI de estoque atual (última leitura de 7 ou 12 dias).
- KPI de capacidade ocupada (%).
- KPI de valor monetário em estoque.
- KPI de média mínima (menor nível de ocupação no período).
- KPI de silo monitorado (vinculado à empresa).
- KPI de capacidade utilizada em toneladas.
- KPI de espaço disponível em toneladas.
- KPI de status do silo.
- Gráfico com as últimas leituras do sensor (7 ou 12 pontos conforme filtro).

## Regras de negócio
- O cálculo de toneladas deve seguir:

```text
toneladas = ((400 - valorLeitura) / 400) * 35
```

- O cálculo de ocupação percentual deve seguir:

```text
ocupacaoPercentual = ((400 - valorLeitura) / 400) * 100
```

- Valores de leitura devem ser persistidos com data/hora e vínculo ao sensor.
- Cada sensor deve estar vinculado a um silo, e cada silo a uma empresa.
- Alertas devem ser exibidos quando a ocupação sair da faixa operacional definida.
- O sistema deve permitir filtrar e comparar períodos (ex.: 7 e 12 dias).
- A autenticação é obrigatória para acesso ao dashboard.
- O monitoramento deve ser contínuo, com atualização periódica das leituras.

## Interface
### Telas principais
- Página inicial institucional do projeto.
- Tela de cadastro de empresa.
- Tela de cadastro de usuário.
- Tela de cadastro de silo.
- Tela de login.
- Dashboard com KPIs, status e gráfico histórico.

### Diretrizes de interação
- Fluxo de entrada orientado por etapas para reduzir erro de cadastro.
- Exibição de métricas críticas em destaque no topo do dashboard.
- Filtro de período para análise de tendência de ocupação.
- Indicação visual clara de estado operacional do silo (normal/alerta).
- Navegação simples entre páginas institucionais e painel monitorado.

## Critérios de Avaliação
### Funcionais
- Capturar leitura de sensor e registrar no banco sem falhas críticas.
- Exibir dashboard com KPIs consistentes com as leituras armazenadas.
- Aplicar corretamente os cálculos de porcentagem e tonelagem.
- Permitir autenticação de usuário e acesso controlado ao painel.
- Exibir histórico de leituras por período configurável.

### Não funcionais
- Disponibilidade do serviço de monitoramento e dashboard.
- Tempo de atualização de dados adequado para acompanhamento operacional.
- Interface responsiva para desktop e mobile.
- Segurança básica de acesso (credenciais e restrição de rotas autenticadas).

### Métricas de sucesso
- Redução da dependência de medição manual no processo de controle de estoque.
- Diminuição de divergência entre estoque físico e estoque monitorado.
- Apoio efetivo à tomada de decisão para reposição de grãos.
- Evidência de prevenção de perdas por acompanhamento contínuo.
