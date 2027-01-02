---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1ed4f36e5b9c7973c69558e71ebf87ae821ad8a99b9f79edbfb6f2ee7e621c0
title: Conheça os modelos de licenças
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/pt-br/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c77ba241fc22ed4d8ca98d2ded8407a64ad6de03fae6f1043436b7353e37cec
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Pular para o conteúdo principal](#main-content)

# Conheça os modelos de licenças

Este tópico descreve os diferentes modelos de licenciamento e as chaves do produto ou assinaturas que possam estar associadas a eles. Um visual útil de como as chaves do produto e as assinaturas são representadas emTableau Cloud pode ser encontrado no [Portal do cliente do Tableau](http://customer.tableausoftware.com/).

Ao visualizar as chaves do produto usando o Portal do cliente do Tableau (Tableau Desktop e Tableau Prep Builder), observe os prefixos específicos do produto.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Prefixo da chave do produto</td><td>Descrição</td></tr><tr><td>TC</td><td>A chave do produto Tableau Creator, pode ser usada para ativar ou desativar o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e o <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>A chave do produto <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>chave do produto, pode ser usada para ativar ou desativar o somente <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Essa é uma chave de produto herdada que não é mais vendida ou fornecida.</td></tr></tbody></table>

## Modelos de licenças com prazo

O modelo de licença com prazo do Tableau é definido pela métrica que permite o uso do Tableau Cloud. As licenças com prazo também são chamadas de licenças de assinatura. Atualmente, o Tableau vende acesso ao Tableau Cloud com licenças de assinatura. No modelo de licença por assinatura, os clientes pagam uma taxa de assinatura anual. Se a assinatura expirar, o software deixará de funcionar.

As licenças de assinatura do Tableau Cloud são baseadas em função, núcleo ou capacidade. Uma única chave de licença pode ser adquirida com todas as funções e recursos e essa licença é chamada de Licença de Assinatura Atualizável (USL). Apenas uma chave precisa ser ativada no Tableau Cloud para representar toda a compra.

- Uma _licença baseada em função_ permite adicionar usuários com base nas licenças disponíveis de cada tipo de função.
- Uma _licença baseada em uso_ não impõe restrições sobre o número de contas de usuário de Viewer no Tableau Cloud. Em vez disso, a licença é por uso, mais especificamente impressões analíticas. Um _Licença baseada no uso da Análise inserida_ é um tipo de licença baseada no uso.
- A _licença baseada em capacidade_ fornece usuários de Viewer ilimitados para o Tableau Cloud, substituindo o licenciamento de Viewer por usuário por mês. Em vez de pagar por Viewer, você compra unidades de capacidade que definem a quantidade de uso simultâneo que sua implantação pode aceitar. Pelo menos uma implantação de licença Creator é necessária. Creators e Explorers continuam a ser licenciados por usuário por mês.

### Modelo de licença baseada em função

O Tableau oferece licenças com prazo baseadas em função que fornecem uma série recursos em faixas de preço variadas. Há quatro tipos de licenças com prazo baseadas em funções disponíveis: Display, Viewer, Explorer e Creator.

- _As licenças Display_ permitem que os usuários compartilhem e exibam o conteúdo do Tableau com um público interno amplo de usuários que consomem painéis por meio de exibições compartilhadas sem interação. Não há função de site separada para licenças de exibição; ao usar uma licença Display, os administradores criam uma conta de login dedicada para cada local Display licenciado, que não é o mesmo que a conta de login de um usuário individual, e atribuem a função de site máxima de Viewer.
- As _licenças Viewer_ permitem que os usuários visualizem e interajam com pastas de trabalho no Tableau Cloud. As licenças Viewer permitem que os usuários acessem o Tableau Mobile, adicionem comentários às pastas de trabalho, exportem visuais em diversos formatos, baixem dados de resumo da pasta de trabalho, criem assinaturas para si mesmo e recebam alertas orientados por dados.
- As _licenças Explorer_ são equivalentes às licenças baseadas em usuário disponíveis nas versões anteriores do Tableau Cloud, além de incluírem os recursos fornecidos nas licenças Viewer e funcionalidades adicionais. Uma licença Explorer permite acesso aos recursos de criação da pasta de trabalho usando um navegador da Web, além de um conjunto completo de recursos de colaboração.
- As _licenças Creator_ oferecem uma grande diversidade de recursos ao usar o Tableau Cloud, além de conceder uso do Tableau Desktop e do Tableau Prep Builder. Uma licença Creator permite todos os recursos disponíveis na licença Explorer, além dos seguintes recursos ao usar o Tableau Cloud:
    - Crie e publique novas pastas de trabalho a partir de uma nova fonte de dados.
    - Edite fontes de dados inseridas no painel Dados.
    - Crie e publique novas conexões de dados.
    - Use ativação do gerenciamento de licenças baseadas em logon no Tableau Desktop e Tableau Prep Builder.

### Modelo de licença baseada em uso

Em um modelo de licenciamento baseado em uso (UBL), os Usage Viewers são licenciados por uso medido em impressões analíticas, enquanto os Creators e Explorers são definidos por usuário.

Uma impressão analítica é gerada quando um Viewer de uso (que deve ser um visualizador fora de sua organização) acessa uma ou mais análises inseridas no (ou relacionadas a) seu aplicativo externo. Por exemplo, quando um Viewer está realizando as seguintes ações:

- Carregando um painel.
- Carregando uma planilha.
- Baixar ou exportar uma visualização (painel ou planilha) como uma imagem, PDF, PowerPoint ou pasta de trabalho do Tableau por meio da API ou da interface do usuário.
- Recebendo uma assinatura.
- Solicitações bem-sucedidas de informações detalhadas do Pulse. Uma solicitação de detalhes bem-sucedida pode ocorrer com usuários interagindo com a interface do Pulse no Tableau ou de cenários inseridos em que um aplicativo externo está fazendo solicitações à API do Pulse Insights.
- Obtendo uma resposta de uma solicitação do VizQL Data Service.

**Observação:** o Tableau Pulse estará disponível para sites baseados em uso no lançamento e começará a medir impressões analíticas em junho de 2024.

Os administradores do site receberão [e-mails de visão geral mensais](https://help.salesforce.com/s/articleView?id=000390885&type=1), atualizando-os sobre o consumo de impressões analíticas, para que possam rastrear o uso e gerenciar o orçamento. Você também pode solicitar métricas de uso a qualquer momento de seus gerentes de conta para monitorar o uso.

### Modelo de licença baseada em capacidade

A partir de julho de 2026, o modelo de licenciamento baseado em capacidade oferece aos clientes, que precisam expandir e escalonar seu acesso a análises de forma mais ampla, a opção de comprar unidades baseadas em capacidade.

Em um modelo de licenciamento baseado em capacidade, os usuários Viewer não são licenciados por conta de usuário. Em vez disso, você pode comprar blocos de Viewer baseados em capacidade que definem a quantidade de uso simultâneo que sua implantação precisa aceitar. Com esse modelo, não há limite no número de contas de usuário Viewer que você pode adicionar ao Tableau Cloud.

Creators e Explorers continuam a ser licenciados por usuário e por mês. Pelo menos uma licença Creator é necessária por implantação para comprar blocos de Viewer baseados em capacidade. Uma implantação pode usar o licenciamento de Viewer baseado em capacidade ou baseado em função, mas não ambos.

Cada bloco de Viewer baseado em capacidade define limites para os tipos de ações a seguir. Esses tipos estão sujeitos a alterações à medida que evoluímos nossa infraestrutura.

**Ações de visualização:**

- Abertura e atualização de painéis e exibições
- Chamadas da API do VizQL Data Service (VDS)
- Entendimento das métricas do Pulse
- Chamadas da API de informações do Pulse

**Ações em segundo plano:** 

- Atualizações de extração simultâneas
- Chamadas da API de extração
- Chamadas da API de publicação
- Assinaturas simultâneas
- Resumos do Pulse agendados

O licenciamento baseado em capacidade está disponível nas edições Standard, Enterprise, Cloud+ e no pacote Tableau+. A capacidade é provisionada no nível do locatário e pode ser alocada a sites individuais pelos administradores de nuvem do Tableau no Tableau Cloud Manager (TCM). Para obter mais informações sobre tipos e limites específicos de capacidade, consulte [Capacidade do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm).

## Análise inserida

A oferta de Análise inserida do Tableau é uma licença de uso limitado do Tableau Cloud disponibilizada para clientes que desejam inserir a análise do Tableau Cloud em uma solução externa para fornecer conteúdo e informações do Tableau aos clientes fora da empresa.

**Observação:** as licenças de Análise inserida não podem ser usadas no mesmo ambiente que as licenças de uso completo. Para mudar para uma licença de Análise inserida, primeiro desative suas licenças de uso total existentes e depois ative a licença de Análise inserida.

Por exemplo, considere uma empresa que executa um serviço onde analisa dados do consumidor e gera relatórios sobre padrões comportamentais em relação a diferentes demografias dos consumidores. Neste cenário, o Tableau Cloud atua no suporte a um aplicativo proprietário específico intitulado 'Analisador demográfico' e se conecta a arquivos TXT exportados e um banco de dados SQL. A empresa disponibiliza visualizações aos clientes em um portal seguro, onde eles fazem logon para gerenciar a conta e visualizar os resultados. Os usuários finais são identificados exclusivamente pela conta que usam para acessar o portal.

Para verificar a licença, entre em contato com o [Sucesso do cliente](https://www.tableau.com/pt-br/support/customer-success).

## Edições de licença

As edições de licença incluem um conjunto de recursos e funcionalidades aos quais os usuários têm direito. As edições de licença não podem ser misturadas em uma implantação, o que significa que todos os usuários de uma implantação devem estar na mesma edição de licença. Considere as necessidades de toda a sua implantação ao selecionar a edição da licença.

### Edições de licença do Tableau Cloud

- #### Licença Tableau Standard Edition
    
    A edição Tableau Standard é a edição base do Tableau Cloud. Ela fornece acesso ao Tableau Cloud para cada usuário licenciado, governança, colaboração, preparação de dados e funcionalidade de análise visual.
- #### Licença Tableau Enterprise Edition
    
    A edição Enterprise foi projetada para ambientes de negócios sofisticados no Tableau Cloud. É ideal para organizações que exigem funcionalidades avançadas de administração, segurança e gerenciamento de dados para escalar para mais usuários em ambientes de dados mais complexos e atender aos padrões empresariais.
    
    Para obter mais informações e uma lista de recursos incluídos no Tableau Enterprise, consulte [Sobre o Tableau Enterprise](https://help.tableau.com/current/online/pt-br/to_tab_enterprise_features.htm).
- #### Licença Tableau Cloud+ Edition
    
    A edição Tableau Cloud+ está disponível exclusivamente para o Tableau Cloud. É feita sob medida para a adoção completa de análises de autoatendimento baseadas em IA. Abrange recursos premium adaptados para implantações maiores ou mais complexas, como funcionalidade premium de IA com o Tableau Agent, limite de 50 sites, Release Preview e Premier Success para Tableau Cloud.
    
    Para obter mais informações e uma lista de recursos incluídos na edição Tableau Cloud+, consulte [Sobre a edição Tableau Cloud+](https://help.tableau.com/current/online/pt-br/to_tab_cloud_plus_features.htm).
- #### Licença Tableau+ Bundle
    
    O Tableau+ Bundle está disponível para o Tableau Cloud. Inclui análise de agentes com Tableau Next e a licença da Tableau Cloud+ Edition.
    
    Para obter mais informações e uma lista de recursos incluídos no pacote Tableau+, consulte [Sobre o Tableau+ Bundle](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm).

### Edições de licença do Tableau Server

- #### Licença Tableau Standard Edition
    
    A edição Tableau Standard é a edição base do Tableau Server. Ela fornece acesso ao Tableau Server para cada usuário licenciado, governança, colaboração, preparação de dados e funcionalidade de análise visual.
- #### Licença Tableau Enterprise Edition
    
    A edição Enterprise foi projetada para ambientes de negócios sofisticados no Tableau Server. É ideal para organizações que exigem funcionalidades avançadas de administração, segurança e gerenciamento de dados para escalar para mais usuários em ambientes de dados mais complexos e atender aos padrões empresariais.
    
    Para obter mais informações e uma lista de recursos incluídos no Tableau Enterprise, consulte [Sobre o Tableau Enterprise](https://help.tableau.com/current/online/pt-br/to_tab_enterprise_features.htm).
- #### Licença da edição Tableau Server+
    
    A edição Server+ foi projetada para organizações que desejam todo o potencial do Tableau Server com flexibilidade e inteligência para escalar ainda mais. É ideal para empresas que exigem ambientes de implantação expandidos (1 produção e até 6 ambientes adicionais de não produção para teste), configuração acelerada com contêineres pré-criados, e suporte premium de sucesso para impulsionar a adoção e maximizar o valor em toda a organização.
    
    Para obter mais informações e uma lista de recursos incluídos na edição Tableau Server+, consulte [Sobre a edição Tableau Server+](https://help.tableau.com/current/online/pt-br/tab_server_plus_features.htm "Link para o tópico que abrange os recursos do Tableau Server+") na Ajuda do Tableau Server.

## Licenciamento da conexão privada

Se você possui o Tableau Cloud com uma edição Tableau Enterprise ou Tableau Cloud+, ou o pacote Tableau+, o Private Connect está disponível para compra como uma licença adicional. Você precisa de uma licença complementar para cada Conexão privada.

Também precisa comprar blocos de uso de dados para enviar e receber dados pela Conexão privada. O uso de dados da conexão privada é cobrado por terabyte.

Os resumos mensais de uso são enviados conforme descrito em [Perguntas frequentes sobre o resumo mensal da conta](https://help.salesforce.com/s/articleView?id=000390885&type=1). Os administradores de nuvem que desejam estatísticas mais frequentes e granulares podem usar o [Registro de atividade](https://help.tableau.com/current/online/pt-br/activity_log_overview.htm) para obter o uso. A ID do endpoint da Conexão privada que aparece na lista de conexões privadas no Tableau Cloud Manager mapeia para `endpointID` em eventos do registro de atividades.

## Licenças de recursos

**Importante:** a partir de 16 de setembro de 2024, o Advanced Management e o Data Management não estarão mais disponíveis como opções complementares independentes. Os recursos do Advanced Management e do Data Management só estarão disponíveis se você os adquiriu anteriormente ou se você comprar determinadas edições de licença: Tableau Enterprise, Tableau Cloud+ ou Tableau+ Bundle (disponível para Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponível para Tableau Server).

As licenças de recursos são vendidas de forma diferente das outras licenças. Os recursos com licenças independentes devem ser licenciados para cada usuário na implantação.

Esses recursos são licenciados anualmente e no contexto do licenciamento, a disponibilidade desses recursos para a base de usuários é "tudo ou nada".

- Data Management
- Advanced Management
- Gerenciamento de licenças baseadas em logon

**Observação:** as licenças de assinatura atualizáveis incluem recursos e funções em uma licença. Você não precisa mais ativar várias licenças e chaves de produto para diferentes recursos e suas funções associadas.

### Data Management

A licença do Data Management inclui Tableau Catalog e Tableau Prep Conductor. Para obter mais informações, consulte [Sobre Data Management](https://help.tableau.com/current/online/pt-br/dm_overview.htm).

### Advanced Management

Tableau Cloud Advanced Management é licenciado de acordo com a implantação. Para obter mais informações sobre Advanced Management e os recursos incluídos, consulte [Sobre o Tableau Advanced Management no Tableau Cloud](https://help.tableau.com/current/online/pt-br/itm_intro.htm).

### Gerenciamento de licenças baseadas em logon

O Gerenciamento de licenças baseadas em logon (LBLM) simplifica o licenciamento do Tableau Desktop e do Tableau Prep Builder. Em vez de os usuários finais precisarem ativar as chaves do produto, os Cloud Creators podem ativar e usar Tableau Desktop e Tableau Prep Builder ao entrar no site de nuvem (LBLM).

Para obter mais informações, consulte [Ativar o Tableau usando o Gerenciamento de licenças baseado em logon](https://help.tableau.com/current/online/pt-br/license_lblm.htm).