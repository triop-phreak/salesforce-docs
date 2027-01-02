---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2f238f4c5d091388886a510a3d9f2a1d5bbc0f462a35879ed915668128d9fa0
title: Conectar o Tableau Prep aos seus dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ab306d484e25660b2ff8bfc75da5d5148c98e47ec2aaa4365450d5dd99ff80b
description: Start a new flow or open an existing flow in Tableau Prep.
---
[Pular para o conteúdo principal](#main-content)

# Iniciar ou abrir um Fluxo de dados

Para começar a preparar seus dados com Tableau Prep Builder, você pode:

- [Iniciar um novo fluxo](#NewFlow)
- [Abrir um fluxo existente](#Open)

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud. As informações deste tópico se aplicam a todas as plataformas, salvo observação específica. Para obter mais informações sobre os fluxos de criação na Web, consulte **Tableau Prep na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

Você pode abrir várias áreas de trabalho do Tableau Prep Builder para trabalhar em vários fluxos ao mesmo tempo. No Tableau Prep Builder versão 2019.3.1 e anterior, se você selecionar Arquivo > Abrir, Tableau Prep Buildersubstituirá o fluxo aberto atual pelo novo fluxo selecionado.

## Iniciar um novo fluxo

Inicie um novo fluxo conectando-se aos seus dados, assim como no Tableau Desktop.

**Observações**: se você abrir um fluxo em uma versão cujo conector não é suportado, ele poderá abrir com erros ou não executar a menos que as conexões de dados sejam removidas.  
Alguns conectores podem exigir o download e a instalação de um driver antes da conexão. Consulte a página [Download do driver](https://www.tableau.com/pt-br/support/drivers) no site do Tableau para obter links de download do driver e instruções de instalação.

1. Abra o Tableau Prep Builder e clique no botão Adicionar conexão ![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
    
    Em criação na Web, na página Início, clique em Criar > Fluxo ou na página Explorar, clique em Novo > Fluxo. Em seguida, clique em Conectar a dados.
    
    A partir da versão 2021.4, se você tiver o Data Management com o Catálogo habilitado, você também pode clicar em Novo > Fluxo na página Ativos externos na Web para criar um fluxo com uma conexão compatível com o Catalog. Para obter mais informações, consulte **Tableau Catalog**, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).
2. Na lista de conectores, selecione o tipo de arquivo ou servidor que hospeda seus dados. Se solicitado, insira as informações necessárias para acessar seus dados.
    
    **Observação**: na Criação na Web, a lista de conectores de arquivos pode ser diferente.
    
    ![O painel Conectar do Tableau Prep mostra uma lista de fontes de dados disponíveis, de arquivos a servidores.](/tableau/current/pt-br/prep/pt-br/Img/prep_connect_2020.2.2.png)
3. No painel Conexões, realize uma das seguintes ações:
    
    - Caso tenha se conectado a um arquivo, clique duas vezes ou arraste uma tabela até o painel Fluxo. Em tabelas únicas, o Tableau Prep cria automaticamente uma etapa de entrada no painel Fluxo ao adicionar dados ao fluxo.
        
        **Observação**: na criação na Web, para conexões de arquivos, você só pode baixar os arquivos um de cada vez. Conexões diretas a um compartilhamento de rede de arquivos não são aceitas no momento.
    - Caso tenha se conectado a um banco de dados, selecione um banco de dados ou um esquema e, em seguida, clique duas vezes ou arraste uma tabela até o painel Fluxo.
        
        ![A lista suspensa Banco de dados em um fluxo mostra uma lista de bancos de dados para seleção.](/tableau/current/pt-br/prep/pt-br/Img/prep_connect3.png)
        
        **Observação**: em Tableau Prep Builder, você pode unir linhas de vários arquivos ou tabelas de banco de dados a partir de uma única fonte de dados na etapa de entrada usando uma pesquisa curinga. Na criação na Web, você não pode criar ou editar uniões de entrada, mas isso pode ser feito em fluxos publicados do Tableau Prep Builder. Para obter mais informações, consulte [Unir linhas de arquivos e tabelas de banco de dada na etapa de entrada](https://help.tableau.com/current/prep/pt-br/prep_add_input_data.htm#Union).

## Abrir um fluxo existente

No Tableau Prep Builder, é possível ver e acessar os fluxos mais recentes da página inicial. Dessa forma, é simples encontrar trabalhos em andamento. Ao trabalhar com fluxos na Web, todos os seus fluxos são convenientemente listados na página Explorar sob o menu Todos os fluxos. Abra um fluxo

### Abrir um fluxo no Tableau Prep Builder

Na página Iniciar, realize uma das seguintes ações:

- Em Fluxos recentes, selecione um fluxo.
- Clique em Abrir um fluxo para navegar até o arquivo do fluxo e abri-lo.

Depois de se conectar aos dados, use as diversas opções na etapa de entrada para identificar os dados com os quais deseja trabalhar. Em seguida, é possível adicionar uma etapa de limpeza ou outro tipo de etapa para examinar, limpar e moldar os dados.

Quando seus fluxos incluem vários conectores de origem de dados, o Tableau Prep ajuda você a ver facilmente quais conectores e tabelas estão associados às etapas de Entrada. Ao clicar na etapa de Entrada, o conector associado e a tabela de dados são destacados no painel Conexões. Essa opção foi adicionada na versão 2020.1.1 do Tableau Prep Builder e também é compatível ao editar fluxos na Web.

![Um fluxo do Tableau Prep com uma conexão de banco de dados à esquerda e as etapas de transformação de dados à direita.](/tableau/current/pt-br/prep/pt-br/Img/prep_highlight_connection.png)

### Abrir um fluxo no Tableau Prep na Web

1. Para abrir e editar um fluxo existente, na página Explorar, selecione Todos os fluxos no menu suspenso superior e selecione seu fluxo na lista.
    
    ![Um menu suspenso com a opção de exibir todos os fluxos.](/tableau/current/pt-br/prep/pt-br/Img/prep_pwa_open_flow.png)
2. Na página Visão geral do fluxo, clique em Editar para editar o fluxo.
    
    ![A página Visão geral do fluxo na Web mostra o botão Editar fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_pwa_edit_flow.png)

O fluxo será aberto em uma nova guia. Assim que você começar a fazer alterações, o Tableau salvará automaticamente suas alterações a cada poucos segundos e salvará seu fluxo modificado como um rascunho. Os rascunhos só são visíveis para você e seu administrador.

Quando terminar, você pode fechar o fluxo e continuar fazendo alterações mais tarde ou publicar o fluxo para aplicar suas alterações, criando uma nova versão do fluxo.

Como outras ferramentas, a publicação de fluxo usa um método de ordem de chegada. Se outro usuário modificar e republicar o fluxo antes de você, suas alterações são confirmadas primeiro. Mas você pode rastrear e reverter para uma versão anterior usando a página Histórico de revisão. Para obter mais informações, consulte [Trabalhar com revisões de conteúdo](https://help.tableau.com/current/pro/desktop/pt-br/qs_revision_history.htm) na Ajuda do Tableau Desktop.