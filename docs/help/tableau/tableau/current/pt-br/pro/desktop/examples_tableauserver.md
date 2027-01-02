---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa3f1198e5f35ec0f17be00c20abcbb73f83fdb93d5b342b3d20c001e14b2d77
title: Conectar-se a dados usando o Tableau Server ou o Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4484f807680896b5bff7b2fbb6a2c9553de70f87b1f811b087a5b579fb55f280
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Conectar-se a dados usando o Tableau Server ou o Tableau Cloud

Quando Tableau Catalog estiver habilitado em seu ambiente, há opções de conexão adicionais.Para obter mais informações, consulte "Sobre o Tableau Catalog" na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm), "Sobre conexões virtuais e políticas de dados" na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm) e [Conectando-se a fontes de dados publicadas](https://help.tableau.com/current/prep/pt-br/prep_connect.htm#published_datasource) na ajuda do Tableau Prep Builder.

## Conectar por meio do Tableau Desktop

1. Inicie o Tableau Desktop e, no painel Conectar, em Procurar dados, selecione Tableau Server.
2. Para conectar-se ao Tableau Server, insira o nome do servidor e, em seguida, selecione Conectar.
    
    Para conectar-se ao Tableau Cloud, selecione Tableau Cloud em Conexão rápida.
    
    ![Caixa de diálogo de entrada do Tableau Server](/tableau/current/pt-br/pro/desktop/pt-br/Img/examples_tableau_server_sign_in.png)
    
    **Dica:** se não sair, o Tableau Desktop salva a conexão do servidor. Sendo assim, pode pular a etapa 3.Ela também é desnecessária se o Kerberos estiver habilitado no Tableau Server e o seu computador possuir credenciais válidas.Para obter mais informações, consulte [Manter o Tableau Desktop conectado automaticamente ao Tableau Cloud ou Tableau Server](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm#Automati).
3. Para entrar:
    - No Tableau Server, insira o nome de usuário e a senha.
    - No Tableau Cloud, insira o endereço de e-mail e a senha.
4. Selecione os dados aos quais se conectar.A caixa de diálogo Procure dados exibe uma lista rolável de conteúdo misto popular.Se você tem uma licença do Data Management, pode se conectar aos dados com uma conexão virtual e, se tem Data Management com o Tableau Catalog ativado, também pode se conectar a ativos externos, como bancos de dados, arquivos e tabelas.
    
    O campo de pesquisa responsivo mostra uma lista de sugestões que é atualizada conforme você insere o texto.Filtre os resultados da pesquisa por tipo de dados, status de certificação ou outros filtros que dependem do tipo de dados selecionado.Por exemplo, alguns tipos de dados podem permitir que você filtre com base em marcas, tipo de conexão, avisos de qualidade de dados ou outros critérios.A aparência e o funcionamento das versões mais antigas da caixa de diálogo são um pouco diferentes, mas a função geral é semelhante.
    
    ![Página de pesquisa de dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/search_for_data_desktop.png)
    
    Observação:
    
    - Os dados para os quais você não tem permissões de Conectar estão indisponíveis (cinza).
    - Ativos externos (bancos de dados, arquivos e tabelas) ficam indisponíveis (cinza) até que o Catalog termine de ingeri-los.
    - Se você selecionar uma fonte de dados do cubo (multidimensional), a caixa de diálogo Criar cópia local será exibida e você deverá criar uma cópia local dos dados antes de iniciar a análise.
    - Em Criação na Web, você pode oferece suporte à conexão com um subconjunto dos conectores de dados com o qual o Tableau Desktop é compatível.Se uma fonte de dados, um banco de dados, um arquivo ou uma tabela estiver esmaecido, você não poderá se conectar a partir do Tableau Server ou do Tableau Cloud.No entanto, é possível se conectar no painel Conectar do Tableau Desktop, se você tem as permissões corretas.
5. Após selecionar os dados aos quais deseja se conectar, clique em Conectar.
6. Selecione a guia de planilha para iniciar a sua análise.

As fonte de dados publicadas para o Tableau Server ou para o Tableau Cloud são mostradas no painel Dados com um ícone do Tableau.

![Exemplo de ícone do Tableau](/tableau/current/pt-br/pro/desktop/pt-br/Img/examples_tableau_server_icon.png)

Talvez você queira baixar uma cópia local da fonte de dados para que possa, por exemplo, trabalhar off-line ou fazer alterações em uma fonte de dados sem modificar a original.Para baixar uma cópia local no menu Dados, selecione a fonte de dados e, em seguida, escolha Criar cópia local.Uma duplicata da fonte de dados é adicionada ao painel Dados.

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Conectar-se a fontes de dados publicadas durante a criação na Web

Os usuários do Tableau Desktop que criam e personalizam conexões de dados para uso no Tableau podem publicar suas fontes de dados no Tableau Server ou no Tableau Cloud.A publicação permite o compartilhamento de dados entre colegas, incluindo os que não usam o Tableau Desktop, mas têm permissão de editar pastas de trabalho no ambiente de edição na Web.

Se você tiver permissão para editar pastas de trabalho em um navegador, siga estas etapas para conectar-se a fontes de dados publicadas quando estiver conectado ao Tableau Server ou ao Tableau Cloud.Para obter mais informações, consulte [Editar exibições do Tableau na Web](https://help.tableau.com/current/pro/desktop/pt-br/web_author_build_view.htm) e [Uso do Tableau na Web](https://help.tableau.com/current/pro/desktop/pt-br/web_author_home.htm).

**Observação:** para se conectar aos dados, é necessário ter permissão para criar e editar exibições.

### Adicionar mais dados a uma exibição existente

1. No site do Tableau Server ou Tableau Cloud, selecione uma exibição a ser editada.
2. No modo de edição, clique no ícone Nova fonte de dados![Ícone Nova fonte de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/datasource_using1.png).
3. Na página Conectar-se a dados, as opções que você pode ver e selecionar dependem das suas permissões:
    - Neste site.Selecione uma fonte de dados publicadas na lista e, em seguida, selecione Adicionar fontes de dados.
        
        Quando o Tableau Catalog estiver habilitado no seu ambiente, será possível selecionar Fontes de dados, Banco de dados ou Tabelas e objetos na lista suspensa Tipo de conteúdo.Em seguida, selecione os dados aos quais deseja se conectar e clique em Conectar.
    - Arquivos.Arraste e solte um arquivo ou envie um arquivo do seu computador.
    - Conectores.Conecte-se aos seus dados usando um dos conectores indicados.

### Criar uma pasta de trabalho com uma fonte de dados publicada

Alternativamente, conecte-se a uma fonte de dados publicada ao criar uma nova pasta de trabalho.

1. Em um site do Tableau Server ou do Tableau Cloud, navegue até a página Explorar e selecione Todas as fontes de dados na lista suspensa.
2. Na lista, marque a caixa de seleção ao lado dos dados que você deseja utilizar.
3. Na parte superior da página, no menu suspenso Ações, selecione Nova pasta de trabalho.

Para obter informações sobre como conectar-se a dados durante a criação na Web, consulte [Creators: conectar-se a dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_connect.htm).