---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e0afc98b44612d77f55dce94c8851c706cabfe61485ae400804c534ca5a747b
title: Criar exibições e explorar dados com o Tableau Agent
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b3eec22d276e4e210f46443e6e2e3cbb6eea5ee044f637a7dbc7efdac8b6560
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar exibições e explorar dados com o Tableau Agent

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

_Compatível com o Tableau Desktop versão 2025.1 e posterior._

O Tableau Agent é um recurso de IA generativa disponível no Tableau Desktop, Tableau Cloud e Tableau Server (versão 2025.3 e posterior) que pode ajudar você a descobrir informações com a ajuda de um assistente via conversa.

Com o Tableau Agent, você pode:

- Explorar os dados
- Criar visualizações
- Criar e explicar cálculos
- Defina as configurações do Tableau Agent em painéis.

Conecte-se a uma pasta de trabalho ou fonte de dados e use linguagem natural para realizar análises visuais.Use o Tableau Agent e a UI do Tableau juntos para obter informações com mais rapidez.Com o Tableau Agent, olhar para uma tela em branco se torna coisa do passado.

![Planilha do Tableau Desktop mostrando a tela de boas-vindas do Tableau Agent.](/tableau/current/pt-br/pro/desktop/pt-br/Img/tab_gai_desktop_welcome.png "guia")

O Tableau Agent pode ajudar nas seguintes tarefas:

- **Iniciar sua análise**: o Tableau Agent pode sugerir questões analíticas com base em seus dados
- **Criar uma visualização**: “Quantos filmes de ação cada diretor?”
- **Escolher o melhor tipo de gráfico para uma análise**: “Mostre-me a distribuição das notas dos alunos”
- **Realizar análise de série temporal**: “Qual mês teve o maior crescimento em número de doadores em relação ao mês anterior?”
- **Criar campos calculados**: “Crie um campo que calcule a diferença entre as datas de abertura e encerramento do caso e arredonde para semanas”
- **Explicar os cálculos**: “Explicar o cálculo de ‘Dias para envio real’”
- **Filtrar e classificar dados**: “Olhe apenas para Água Salgada e me mostre os peixes com as menores opções de aquário”

## Tableau Agent em painéis

O Tableau Agent em painéis permite que os usuários do painel obtenham um resumo sobre o painel ou encontrem informações rapidamente.Eles também podem fazer perguntas detalhadas sobre seus dados usando linguagem natural.

**Observação**: a partir da versão 2026.3, no Tableau Desktop, só é possível configurar o Tableau Agent nas configurações do painel.Para acessar esse recurso, você precisará estar conectado a um site do Tableau Cloud com o Tableau Cloud+ ou Tableau+ (ou um site de avaliação do Tableau Cloud) com o Tableau Agent em Painéis ativado.O Tableau Agent em Painéis não está disponível quando conectado a um site do Tableau Server.Para usar todos os recursos do Tableau Agent em Painéis, abra seu painel na Web.Para obter mais informações, consulte [Tableau Agent em painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).

### Configurar o Tableau Agent em painéis

Para permitir que os usuários do painel acessem os recursos Visão geral do painel, Dashboard Insights e Perguntas e respostas sobre painéis, você pode ativar ou desativar cada recurso.

**Observação**: você também deve conceder a eles as permissões Acesso à inteligência artificial e Consultar dados completos.Ao conceder essas permissões aos usuários, todos os recursos são ativados por padrão e disponibilizados no painel.A partir da versão 2026.3.1, os usuários também podem solicitar permissões diretamente no Tableau Agent.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).

O Tableau Agent em painéis oferece suporte aos seguintes recursos:

- **Perguntas e respostas sobre painéis**: permite que os usuários façam perguntas do tipo “O quê” e “Por quê” usando linguagem natural.Por exemplo, “Quais unidades da Califórnia classificadas como atendimento de urgência apresentam um tempo médio de > 90 minutos?”.“Por que o “Cliente A” tem um lucro negativo grande?Este recurso permite que os usuários se aprofundem nos dados do painel, bem como na fonte de dados subjacente, se receberem as permissões Consultar dados completos.
- **Visão geral do painel**: digitaliza as visualizações em um painel e retorna um resumo para informar ao visualizador sobre o que o painel trata.Isso os ajuda a entender rapidamente o contexto do painel e saber que ele foi feito para eles.
- **Dashboard Insights**: cria um conjunto de informações de resumo com base nas visualizações do painel.Com o Dashboard Insights, os consumidores de painel podem se concentrar rapidamente nas informações mais importantes, visualização por visualização
    
    ![Painel Definir configurações do Tableau Agent.](/tableau/current/pt-br/pro/desktop/pt-br/Img/tab_gai_dashboard_config_desktop_264.png)

Como criador de painel, você também pode modificar as configurações de insights para incluir apenas as visualizações que deseja que o recurso Dashboard Insights considere.

![O painel de configurações do Tableau Agent mostra as opções para incluir ou excluir visualizações.](/tableau/current/pt-br/pro/desktop/pt-br/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Para obter mais informações, consulte Explorar os painéis com o Tableau Agent (beta).

## Tableau Agent e Confiança

O Tableau Agent (no Tableau Cloud) foi desenvolvido com base na [Camada de confiança do Einstein](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm) e herda todos os seus recursos de segurança governança e confiança.À medida que você interage com o Tableau Agent, os dados e as conversas enviados para o modelo de linguagem grande (LLM) não são salvos no LLM.Nenhum dado do cliente é usado para treinar o modelo.Para obter mais informações sobre IA no Tableau, a camada de confiança do Einstein, consulte [IA no Tableau](https://help.tableau.com/current/tableau/pt-br/about_tableau_gai.htm).

O Tableau Agent no Tableau Server (versão 2025.3 e posterior) não usa a Camada de confiança do Einstein.Em vez disso, você se conecta diretamente ao provedor do modelo de linguagem grande.Para obter mais informações, consulte [IA no Tableau e confiança](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm) e [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

## Considerações sobre cobrança do Tableau Agent

**Observação**: a partir de outubro de 2025, a IA no Tableau não consome mais créditos de solicitação do Einstein para uso de IA.Outros serviços, como Data 360, ainda podem consumir outros tipos de créditos.Os créditos do Data 360 incluem créditos de serviço de dados e Flex.O tipo e o número de créditos consumidos variam de acordo com o modelo de crédito escolhido para sua organização do Salesforce.Para obter mais informações, consulte [Perguntas frequentes sobre solicitação do Einstein e atualizações de cartões de taxa de crédito Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) e [Considerações de cobrança para auditoria e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) na Central de Ajuda do Salesforce.

Quando você usar recursos de IA generativa quando conectado ao Tableau Cloud, ele poderá consumir créditos de Data 360 se você estiver usando o recurso de coleta e armazenamento de dados do Einstein (também conhecido como trilha de auditoria) como parte de sua configuração de IA no Tableau.Para obter mais informações, consulte [Uso da IA no Tableau](https://help.tableau.com/current/tableau/pt-br/tableau_gai_usage.htm).

Se estiver usando recursos de IA generativa quando conectado ao Tableau Server, você se conectará ao próprio provedor de LLM da sua organização.As solicitações não passam pela camada de confiança do Einstein nem incorrem em qualquer cobrança associada.Seu uso será cobrado diretamente, de acordo com seu contrato de provedor de LLM específico.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

## Introdução ao Tableau Agent

Você pode abrir o Tableau Agent selecionando o ícone do Agent ![Ícone do Tableau Agent](/tableau/current/pt-br/pro/desktop/pt-br/Img/tab_gai_desktop_agent_icon.png) na barra de ferramentas ao lado de Mostre-me ou na barra superior no editor de cálculo.

O ícone só será exibido ou estará ativo se as seguintes condições forem atendidas:

- **Tableau Cloud**: você tem uma conexão ativa com a Internet e [entrou](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm#tableau-cloud) em um site do Tableau Cloud com o Tableau Cloud+ ou Tableau+ e a AI no Tableau ativados para a criação na Web.Também é necessário ter permissões para acessar o Tableau Agent.Para obter mais informações, consulte [Ativar a IA no Tableau para seu site](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).
    
    - Se você não tem o um site do Tableau Cloud com o Tableau Cloud+ ou Tableau+, mas deseja experimentar os recursos do Tableau Agent, pode se inscrever em uma avaliação gratuita do Tableau Cloud, que inclui os recursos do Tableau Agent.Para iniciar sua avaliação, preencha este [formulário](https://www.tableau.com/pt-br/products/trial) ou entre em contato com seu executivo de conta.
- **Tableau Server** (versão 2025.3 e posterior) Você entrou em um site do Tableau Server com a IA no Tableau configurada e ativada para a criação na Web.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).
- Você está em uma guia de planilha e conectado a uma fonte de dados.
- O Tableau Agent não está disponível para histórias.A partir da versão 2026.3, se você se conectar ao Tableau Cloud, poderá definir as configurações do Tableau Agent em Painéis, mas nenhum outro recurso estará disponível.O Tableau Agent em painéis não está disponível quando conectado a um site do Tableau Server.Para obter mais informações, consulte [Tableau Agent em painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).

O Tableau Agent é recomendado para uso em extração de dados ou dados baseados em arquivo para melhorar o desempenho.O Tableau Agent para criação de visualização também funciona com conexões em tempo real ou arquivos carregados com tipos de arquivo .hyper, .csv, .txt e .xlsx.No momento, cubos não são aceitos.

Para saber mais sobre o que o Tableau Agent pode fazer e como obter os melhores resultados, consulte [Explore seus dados com o Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein.htm) e [Perguntas frequentes sobre o Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein_faq.htm).