---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8142431d978394786659c6a13faeb94333145b9ef3dd67a2bbc92ef28b408585
title: Ajuste de desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad80b75eff84f6ec1f4e0b8512000abc37406cc4dbafbbbc71aa1d7586ac9d74
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Ajuste de desempenho

Esta seção descreve como usar os dados de desempenho coletados para identificar formas de melhorar o desempenho do Tableau Server. Como dois ambientes de servidor nunca são idênticos, não podemos oferecer regras rápidas e diretas para ajustar o desempenho do servidor. No entanto, é possível chegar a conclusões sobre o desempenho de padrões nos dados coletados.

Por exemplo, há aumentos recorrentes? Algum dos padrões observados nas exibições administrativas corresponde a padrões similares no , uma ferramenta de monitoramento? Observar esses tipos de padrões pode orientá-lo em testes e ajustes incrementais.

A maior parte do ajuste de desempenho do Tableau Server resume-se a duas abordagens gerais:

- **[Otimizar para o tráfego de usuários](https://help.tableau.com/current/server-linux/pt-br/perf_optimize_user_traffic.htm):** isso ajusta o servidor para responder às solicitações de usuários e para mostrar as exibições com rapidez.
- **[Otimizar para extrações](https://help.tableau.com/current/server-linux/pt-br/perf_optimize_extracts.htm):** isso ajusta o servidor para atualizar extrações de fontes de dados publicadas. Se a sua organização tiver uma grande quantidade de dados e esses precisarem ser atualizados o mais rápido possível, talvez queira otimizar para atualizações de extração.
- **[Otimizar para ambientes - com muitas consultas de extração](https://help.tableau.com/current/server-linux/pt-br/perf_tuning_long_queries_for_extracts.htm):** esta é uma configuração de servidor especializada para otimizar para desempenho de consulta de pastas de trabalho que usam extrações como sua fonte de dados.

A renderização de exibições e a atualização de extrações são responsáveis pela maior parte da carga no servidor, portanto você deve otimizar para a tarefa que gera mais interesse na sua organização.

Como uma prática recomendada, otimize suas pastas de trabalho para desempenho. Para obter mais informações e recursos sobre como otimizar as pastas de trabalho, consulte [Otimizar o desempenho da pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/performance_tips.htm).

## Outros artigos nesta seção