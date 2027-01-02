---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a11912357cc83b1a62212a15251d767aa91b11176597b3fd7f81b90d03725f4b
title: Casos de uso e fontes de dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_use_cases.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_use_cases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7aa7c2598b2a345d7cfbbfdab4fa94d2b7a6735dd5fec90defc4043c69af34df
description: Blueprint guidance on identifying initial Tableau use cases and data sources with the Planner worksheet.
---
[Pular para o conteúdo principal](#main-content)

# Casos de uso e fontes de dados do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Para identificar casos de uso iniciais, uma vez que o dados da [Pesquisa de dados e análise do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_data_analytics_survey.htm) tiverem sido coletados para cada departamento/equipe, a equipe de projeto deve preencher a planilha de Casos de uso e fontes de dados, disponível no [Planificador do Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_pt-BR.xlsx), para descobrir e priorizar quais fontes de dados terão maior impacto para as equipes de negócios participantes. Ao priorizar fontes de dados para publicação e certificação no Tableau Server ou no Tableau Cloud, comece com baixa complexidade e alto impacto primeiro para demonstrar ganhos rápidos. Publique e certifique fontes de dados, crie pastas de trabalho para responder a perguntas de negócios. Novas fontes de dados podem ser adicionadas ao longo do tempo à medida que forem identificadas. Além dos casos de uso iniciais, isso fornece um processo repetível para adicionar novas fontes de dados à medida que a implantação evolui

## Casos de uso

Se você está migrando de uma abordagem de BI tradicional de cima para baixo conduzida pela TI ou prefere uma delegação de responsabilidades em fases ao autoatendimento governado, é vantajoso para a TI ou para uma equipe centralizada de BI criar os casos de uso iniciais entre os departamentos, incluindo fontes de dados e painéis certificados.

Com o tempo, à medida que as habilidades analíticas aumentam e os usuários são incentivados a fazer suas próprias perguntas e obter respostas sozinhos, o domínio do conteúdo confiável disponível crescerá organicamente, oferecendo acesso a uma maior variedade de conteúdo analítico para autoatendimento.

![Um diagrama ilustra como criadores e exploradores podem interagir com conteúdo confiável e ad hoc.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_use_cases_1.png)

Dos casos de uso iniciais ao autoatendimento

## Ideias para casos de uso iniciais

O Tableau oferece ainda [Modelos básicos de painel](https://www.tableau.com/pt-br/products/dashboard-starters) para aplicativos de linha de negócios populares de modo a acelerar a criação de conteúdo. Os consumidores de conteúdo podem visualizar e interagir com os casos de uso iniciais enquanto desenvolvem suas habilidades analíticas. Uma vez concluídos alguns treinamentos, os casos de uso iniciais podem se tornar o ponto de partida para a criação de novo conteúdo. Confira abaixo uma lista com alguns casos de uso iniciais comuns por departamento: 

- TI — Inventário de ativos de hardware/software, volume de chamadas/tempo de resolução do suporte, alocação de recursos, conformidade com patches de segurança
- Finanças — Planejamento de orçamento e gastos, contas a pagar, despesas de viagem
- Marketing — Engajamento com a campanha, engajamento na Web, clientes em potencial
- Recursos humanos — Taxa de rotatividade, vagas em aberto, retenção de novos funcionários e satisfação dos funcionários
- Vendas — rastreamento de vendas/cotas, cobertura de pipeline, volume de transação médio, taxa de ganhos/perdas

- Operações das instalações — Localizações físicas, distribuição de volume/carga de trabalho da central de atendimento, volume da solicitação de trabalho/tempo de resolução

Para mais soluções para setores e departamentos, consulte [Como as pessoas usam o Tableau](https://www.tableau.com/pt-br/solutions).

No caso do CRM Analytics, os modelos de aplicativos de análise estão disponíveis para determinados casos de uso e setores a fim de acelerar o ROI. Esses aplicativos são imediatamente configuráveis e podem ser usados​para criar conjuntos de dados a partir dos seus dados e gerar painéis e previsões pré-modelados.

- [Aplicativo de análise de vendas do CRM Analytics - Sales Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_sales_wave.htm&type=5). O Sales Analytics traz a eficiência do Analytics para o Sales Cloud em todos os dispositivos compatíveis com o Analytics. Com visualizações intuitivas baseadas em seus dados do Salesforce, o Sales Analytics permite que você passe da percepção para a ação rapidamente e ajuda a transformar dados em vendas mais inteligentes.
- [Aplicativo de serviços do CRM Analytics - Service Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_service_wave.htm&type=5). O modelo do Service Analytics permite começar a usar o Analytics rapidamente e fornece um caminho claro através dos dados de Service Cloud em qualquer dispositivo. Seja você um gerente de serviço ou um agente, em um único lugar você tem tudo o que é necessário para obter percepções de dados importantes que ajudarão a expandir seus negócios.
- [CRM Analytics para Financial Services](https://help.salesforce.com/articleView?id=sf.bi_app_financial_services_analytics.htm&type=5). O CRM Analytics para Financial Services oferece a consultores financeiros e banqueiros pessoais uma solução abrangente de inteligência dos clientes baseada na plataforma do CRM Analytics. Ela inclui o Einstein Discovery, que permite criar modelos de inteligência artificial automatizados sobre qualquer conjunto de dados sem precisar de programação.
- [Revenue Operations Analytics](https://help.salesforce.com/articleView?id=sf.bi_template_rev_ops.htm&type=5). Use o modelo do Revenue Operations Analytics para ajudar as equipes de vendas a entender melhor o desempenho e criar pipelines mais fortes, melhorar a precisão das previsões e gerar mais receita.
- [Aplicativo B2B Marketing Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_B2B_marketing_wave.htm&type=5). B2B Marketing Analytics fornece análises avançadas para profissionais de marketing baseados em dados, permitindo que explorem dados de marketing e de vendas em um único lugar. Com painéis poderosos que consolidam os dados do Pardot e do Sales Cloud, você pode explorar dados rapidamente, entender o impacto do marketing sobre a receita e tomar medidas imediatas para impulsionar os resultados de marketing.
- [Modelo do Analytics para Retail Banking](https://help.salesforce.com/articleView?id=sf.bi_app_financial_retail_banking_analytics.htm&type=5). O Analytics para Retail Banking faz parte de um conjunto de aplicativos do CRM Analytics para clientes do Financial Services Cloud. Seus painéis visualizam todas as métricas e principais indicadores de desempenho (KPIs) de que os banqueiros pessoais precisam para expandir os relacionamentos com os clientes.
- [Modelo do Consumer Banking Starter Analytics](https://help.salesforce.com/articleView?id=sf.bi_template_retail_banking.htm&type=5). O Consumer Banking Starter Analytics faz parte de um pacote de aplicativos do CRM Analytics para clientes do Financial Services Cloud. Ele oferece uma maneira rápida de criar uma solução de análise que banqueiros pessoais podem usar para elevar os clientes na cadeia de valor.

Veja mais modelos de aplicativos de análise em [Implantar aplicativos pré-desenvolvidos do CRM Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_prebuilt.htm&type=5).