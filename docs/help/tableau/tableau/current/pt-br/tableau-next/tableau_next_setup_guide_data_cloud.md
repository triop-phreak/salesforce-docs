---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae9441bf1cd2e8430fb1653d1966ddfe62b3f9801d7fc35a19ac5d2f07d01ead
title: "Etapa 6: conectar, transformar e harmonizar dados no Data Cloud"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6aea265ff9d6d273587d4f05d0a3be7f2c32d37d0e566f9df1a0f172872c999d
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 6: conectar, transformar e harmonizar dados no Data Cloud

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Qualquer usuário com um conjunto de permissões de arquiteto do Data Cloud.

**Sobre esta etapa:** o Tableau Next depende de dados no Data Cloud. Antes de usar todas as funcionalidades do Tableau Next, você precisa de dados para trabalhar. No entanto, essas etapas não precisam ser executadas como parte da configuração.

**Observação:** o Data Cloud é um produto complexo e poderoso por si só. Como o Data Cloud e o Tableau Next não podem funcionar sem dados no Data Cloud, as etapas gerais para adicionar dados ao Data Cloud são listadas. As informações nesta página são fornecidas em um nível alto e não se destinam a ser suficientes para implementação. Consulte a documentação mais detalhada para obter detalhes e etapas completos.

### Trazer dados para o Data Cloud

**Por quê:** para começar a usar o Data Cloud, conecte uma fonte de dados. Durante a ingestão de dados, os dados são colocados no Data Cloud em sua forma original e armazenados em um objeto de data lake (DLO).

Como fazer

1. [Planejar sua estratégia do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Conectar dados](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

Saiba mais: [Noções básicas sobre os termos de dados do Salesforce](https://help.tableau.com/current/online/pt-br/tableau_next_sf_datacloud_terms.htm)

### Configurar objetos de modelo de dados (DMOs)

**Por quê:** crie, visualize e gerencie objetos de modelo de dados (DMOs). Os DMOs são fundamentais para o Data Cloud. Familiarize-se com as definições, os conceitos e os recursos relacionados aos DMOs antes de criá-los ou trabalhar com eles.

Como fazer

1. [Preparar e modelar dados](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Criar, visualizar e gerenciar DMOs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Criar um modelo semântico

**Por quê:** a Semântica do Tableau é uma nova camada do Data Cloud, onde você define, governa e consulta todas as métricas do seu negócio. A Semântica do Tableau opera sobre as fontes de dados do Data Cloud e potencializa todas as experiências de consumo que originam dados do Data Cloud. É aplicada sobre todas as fontes de dados que você conecta ou ingere no Data Cloud e serve como uma única fonte de verdade para todas as suas camadas de consumo.

Como fazer

1. No Data Cloud, na guia Camada semântica, clique em **Novo modelo**.
2. Selecione **Começar com um novo modelo** e, em seguida, clique em **Avançar**.
3. Selecione os objetos de dados para seu modelo semântico.
4. Desmarque os campos que não deseja incluir no modelo semântico.
5. Clique em **Avançar** e insira as informações do modelo.
6. Dê ao modelo um nome descritivo e um nome de API e insira uma descrição opcional. Não é possível alterar o nome da API depois que o modelo é criado.
7. Clique em **Criar**.
8. Depois que seu modelo for criado, você poderá adicionar objetos de dados e alterar as definições.

Saiba mais: [Criar um modelo semântico no Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Habilitar a prontidão do agente de análise

**Por quê:** opcional, mas obrigatório para Concierge. Execute esta tarefa para verificar a prontidão do seu modelo e marcá-lo como maduro e pronto para uso pelo agente de análise.

Como fazer

1. No Data Cloud, na guia Camada semântica, selecione o modelo semântico relevante clicando em seu nome.
2. No Criador de modelo semântico, clique no ícone da área de transferência ![Um ícone da área de transferência.](/tableau/current/pt-br/tableau-next/pt-br/Img/TabNext_Analytics_Agent_Readiness.png). A tela Prontidão do agente de análise é aberta.
3. Leia cada item da lista de verificação. Com base em seu próprio julgamento, marque a caixa de cada item para confirmar se o modelo semântico atende aos critérios recomendados.
4. Somente depois que todas as caixas estiverem marcadas, o botão Habilitar será ativado.
5. O Criador de modelo semântico exibe uma dica de ferramenta indicando que um agente de análise tem permissão para responder a perguntas com base nesse modelo semântico.

Saiba mais: [Habilitar a prontidão do agente de análise](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## Concluído!

Parabéns! Você trouxe dados para o Data Cloud, configurou um objeto de modelo de dados e criou um modelo semântico para adicionar contexto de negócios aos seus dados.

_Continue com a_ [Etapa 7: criar Tableau Next](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_build.htm)

## Recursos

- [Conectar dados](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) no Data Cloud
- Vídeo: [Guia de início rápido do Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Configuração do Data Cloud para administradores de sistema](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Introdução ao uso do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Limites e diretrizes do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navegar pela configuração](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Planilha: [Lista de verificação e considerações do Data Cloud](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud: conectores e integrações](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (lista completa de conectores nativamente disponíveis, serviços de conectores, integrações e dados corporativos)
- [Configurar e manter o Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)