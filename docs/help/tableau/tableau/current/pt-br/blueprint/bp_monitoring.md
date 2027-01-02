---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e5d1fd5dc1edd0dc1d6bc3191b90793920c2d9f15bfc2977efafb5f9f17893a
title: Monitoramento do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6c64e047821e96829e0c3e9f4efae19a2f158ad1ffe6b44f6d6e163d57a2acf
description: Blueprint guidance on why monitoring is essential as Tableau becomes mission-critical for decisions.
---
[Pular para o conteúdo principal](#main-content)

# Monitoramento do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

À medida que cada vez mais usuários são integrados e o uso de análises cresce em toda a organização, o Tableau se torna essencial para possibilitar decisões baseadas em dados. Sem monitoramento, a falta de supervisão constante da implantação configurada poderá resultar em recursos inadequados que não comportam a carga de trabalho de usuários que fazem um uso intensivo da análise. É necessário um monitoramento proativo e contínuo para operar e dar suporte à sua implantação de forma escalonável e atender às expectativas da sua comunidade de usuários.

Como o Tableau está integrado à arquitetura da sua empresa (incluindo hardware, rede, bancos de dados e aplicativos), entender a interoperacionalidade de todos os elementos é essencial para o monitoramento rotineiro do desempenho à solução de problemas. A função de monitoramento concentra-se nesses sistemas e em sua integração com o Tableau Server ou o Tableau Cloud. É principalmente de natureza técnica e desempenhada por funções de TI. Os administradores do Tableau Server ou os administradores de site do Tableau Cloud trabalharão juntos para garantir que a plataforma atenda às necessidades corporativas em evolução.

PRÁTICA RECOMENDADA SUGERIDA:

Combine dados de monitoramento com a [Avaliação do engajamento e da adoção do Tableau pelos usuários](https://help.tableau.com/current/blueprint/pt-br/bp_measure_user_engagement.htm) para moldar novos comportamentos e acelerar em direção ao seu objetivo de se tornar mais baseado em dados, levando essas informações para as [Atividades internas da Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_internal_tableau_activities.htm), como reuniões de grupo de administradores, usuários e defensores.

Por exemplo, se você encontrou várias fontes de dados com atualizações agendadas e pastas de trabalho que não foram acessadas em 180 dias, você pode adicionar uma sessão na política de gerenciamento de conteúdo para arquivar e excluir conteúdo desatualizado.

Para o Tableau Server, você pode usar uma combinação de monitoramento da utilização de hardware, dados do Repositório do Tableau Server e ferramentas externas para entender e monitorar a integridade do Tableau Server e como as análises estão sendo consumidas. Licenciada como parte do [Tableau Advanced Management](https://help.tableau.com/current/server/pt-br/itm_intro.htm), a [Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-intro.htm) é um aplicativo de monitoramento baseado em agente. A Resource Monitoring Tool oferece informações aprimoradas sobre a integridade e o desempenho de um cluster do Tableau Server, interpretando e analisando os registros gerados pelo uso do Tableau Server e combinando esses dados com o monitoramento do uso do sistema físico (uso de CPU, RAM, E/S de disco etc.). Além disso, plataformas de monitoramento empresarial padrão, como Splunk, New Relic ou outros utilitários baseados em agente, podem ser usadas para monitoramento. Com todos os dados que o Tableau e essas soluções coletam, o Tableau Desktop deve ser usado para analisar a atividade em seu Tableau Server.

Monitorar as coisas que dão certo é tão importante quanto monitorar as que dão errado. Com a adoção viral do Tableau em sua organização, você precisará responder às cargas de trabalho crescentes e escalonar a implantação de forma proativa para evitar restrições de recursos. Por outro lado, supondo que uma configuração de hardware de tamanho correto seja aplicada desde início, a falta de monitoramento do uso de hardware e das cargas de trabalho de usuários, pastas de trabalho ineficientes, um design de extração de dados inadequado e agendamentos de atualizações no horário de pico podem ter um grande impacto no desempenho do servidor e na experiência do usuário, causando a degradação do desempenho devido ao efeito cumulativo dos diversos incidentes.

Para monitoramento e operações do Tableau Server, os administradores de sistemas e administradores do Tableau Server devem realizar as seguintes tarefas:

- Configurar ferramentas para monitorar a utilização de hardware e garantir espaço de manobra suficiente para crescimento futuro e picos de uso.
- Configurar alertas e incidentes integrados para receber notificações sobre eventos e limites.
- Usar exibições administrativas padrão para identificar êxito/falha de tarefas em segundo plano e enfileiramento de tarefas, pastas de trabalho lentas, uso de disco e alocações de licença.
- Cria exibições administrativas personalizadas usando dados do repositório para análises mais detalhadas sobre sua implantação e defina alertas acionados por dados personalizados para as políticas e metas específicas da sua organização.
- Solução de problemas com registros do Tableau Server.

Como o Tableau Cloud é uma plataforma de análise SaaS, a Tableau monitora a infraestrutura e as operações. No entanto, as implantações do Tableau Cloud ainda têm tarefas de monitoramento:

- Assine as atualizações do [Salesforce Trust](https://status.salesforce.com/products/tableau) para receber notificações por e-mail ou SMS quando o Tableau criar, atualizar ou resolver um incidente. Acesse a página [](https://trust.tableau.com/)[Salesforce Trust](https://status.salesforce.com/products/tableau) sempre que quiser para ver o status do sistema.
- Monitore outros sistemas integrados ao Tableau Cloud, como autenticação, banco de dados e conectividade de rede.
- Usar exibições administrativas padrão para identificar êxito/falha de tarefas em segundo plano e enfileiramento de tarefas, pastas de trabalho lentas, uso de disco e alocações de licença.
- Crie exibições administrativas personalizadas usando informações administrativas do Tableau Cloud para realizar análises mais detalhadas da implantação e defina alertas acionados por dados personalizados para as políticas e metas específicas da sua organização.

## Outros artigos nesta seção