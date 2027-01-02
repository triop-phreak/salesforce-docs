---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 088c3e62b07ffe6b38f5698fa9d4f2a1079701fe10f24651fb8b2c1376b12b40
title: Descobrir insights mais rápido com Explique os dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/explain_data.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/explain_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fb5f30febe89a9e5a2505a5069173b9b8fa1091ee32da4b373b6c483a712393
description: Use Explain Data to inspect marks and uncover outliers and correlations in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Descobrir insights mais rápido com Explique os dados

Explique os dados no Guia de dados ajuda você a inspecionar, descobrir e aprofundar as marcas em uma visualização à medida que explora seus dados. Você pode usar o Explique os dados para analisar painéis, planilhas ou marcas selecionadas para possíveis discrepâncias e correlações nos dados subjacentes. Explique os dados cria modelos estatísticos e propõe explicações possíveis para marcas individuais em uma visualização, incluindo dados potencialmente relacionados da fonte de dados que não são usados na exibição atual.

Para obter informações sobre como executar o Explique os dados e explorar as explicações, consulte [Introdução a Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_basics.htm).

**Observação**: este tópico descreve como o Explique os dados funciona no Tableau 2021.2 e em versões posteriores. Se você tiver uma versão anterior do Tableau, leia este tópico na [versão 2021.1 da ajuda de Explique os dados](https://help.tableau.com/v2021.1/pro/desktop/pt-br/explain_data.htm "Link para a versão anterior deste tópico de ajuda no Tableau versão 2021.1").

Ao criar diferentes exibições, use o Explique os dados como ponto de partida para ajudar a explorar os dados mais detalhadamente e fazer mais perguntas. Para obter mais informações, consulte [Como o Explique os dados ajuda a aumentar sua análise](#How). Para obter informações sobre quais características tornam uma fonte de dados mais interessante para uso com Explique os dados, consulte [Requisitos e considerações para uso do Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_requirements.htm).

## Acesso para Explique os dados

Explique os dados é habilitado por padrão no nível do site. Os administradores de servidor (Tableau Server) e os administradores de site (Tableau Cloud) podem controlar se Explique os dados está disponível para um site. Para obter mais informações, consulte [Desabilitar ou habilitar Explique os dados para um site](https://help.tableau.com/current/public/desktop/pt-br/explain_data_enable.htm).

Os autores que podem editar pastas de trabalho e têm o recurso de permissão Executar Explique os dados para uma pasta de trabalho podem executar Explique os dados no modo de edição. Todos os usuários com o recurso Executar Explique os dados podem executar dados explicativos no modo de exibição no Tableau Cloud e no Tableau Server.

Quando permitido pelos administradores do site, as explicações podem ser compartilhadas no modo de exibição por e-mail ou Slack com outros usuários do Tableau Cloud e do Tableau Server. Para obter mais informações, consulte [Configure o Tableau para permitir que os usuários compartilhem explicações por e-mail e Slack](https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm#ConfigureSlackEmail) .

Os autores podem usar as configurações de Explique os dados para controlar quais tipos de explicação são exibidos no painel Guia de dados.

Para obter informações sobre como controlar o acesso aos dados explicativos, tipos de explicação e campos, consulte [Controle de acesso a Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_control_access.htm).

## Como o Explique os dados ajuda a aumentar sua análise

Explique os dados é uma ferramenta que revela e descreve os relacionamentos dos seus dados. Não é possível dizer o que está causando os relacionamentos ou como interpretar os dados. **Você é o especialista em seus dados.** O conhecimento de domínio e a intuição são fundamentais para ajudar a decidir quais características podem ser interessantes para explorar ainda mais, usando diferentes exibições. Para obter as informações relacionadas, consulte [Como funciona o Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_explained.htm) e [Requisitos e considerações para uso do Explique os dados](https://help.tableau.com/current/public/desktop/pt-br/explain_data_requirements.htm).

Para obter mais informações sobre como funciona o Explique os dados e como usá-lo para incrementar sua análise, consulte estas apresentações da Conferência do Tableau:

- [From Analyst to Statistician: Explain Data in Practice (1 hour) \[De Analista a Estatístico: o Explique os dados na prática (1 hora)\]](https://www.tableau.com/pt-br/events/tc/2019/analyst-statistician-explain-data-practice)
- [Leveraging Explain Data (45 minutes) \[Uso do Explique os dados (45 minutos)\]](https://www.tableau.com/pt-br/events/tc/2019/leveraging-explain-data)

## Outros artigos nesta seção