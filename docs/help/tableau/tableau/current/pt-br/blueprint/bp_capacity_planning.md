---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 158d9ccb54aea1f912c0b9aaf2a6cdaaefd2e4d6dd69630321ca7eea0d2c9111
title: Planejamento de capacidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e542b95d6bb1493317e503bfc48cc66bc0571d9503f0707c72103b3543d2ec2
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Pular para o conteúdo principal](#main-content)

# Planejamento de capacidade

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

Para garantir um desempenho ideal do Tableau Server e capacidade suficiente para lidar com cargas de trabalho maiores, você deve se planejar para o crescimento. O planejamento de capacidade permite escalonar sua infraestrutura diante do aumento do uso de análises e da rápida adoção em toda a organização, garantindo que haja espaço de manobra suficiente e reduzindo a probabilidade de contenção de recursos e conflitos em relação aos recursos compartilhados. Dados de desempenho, agendas de integração de usuários e resultados de testes de carga são usados para determinar o dimensionamento futuro do servidor e o plano de capacidade.

Fatores que podem influenciar o planejamento de capacidade:

- Um conjunto de fontes de dados recém-lançado, juntamente com um painel que chama a atenção de toda a empresa.
- Um aumento nas habilidades analíticas e no uso de análises, que passam a estar integradas às operações cotidianas da empresa.
- Novos recursos lançados na plataforma, que podem aumentar a interatividade do usuário de modo geral.
- Mudança da estratégia de dados subjacentes que alimenta esses painéis, quer seja em termos de volume, complexidade, mudança na tecnologia de banco de dados, segurança do usuário etc.

Para preencher a tabela abaixo, você deve agregar a contagem de usuários da guia [Usuários do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_users.htm) no [Planificador do Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_pt-BR.xlsx).

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Ano 1*</p></th><th><p>Ano 2</p></th><th><p>Ano 3</p></th></tr></thead><tbody><tr><td><p>Total de usuários</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Nós</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Núcleos totais</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Observação: dependendo do número de usuários e da taxa de integração, você pode escolher entre intervalos semestrais, trimestrais ou mensais.