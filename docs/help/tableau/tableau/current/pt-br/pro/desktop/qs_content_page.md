---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f255ce3a87a592e87c36495e7ee8874fe38033a1d4a0da6e15fba8127d56a255
title: Gerenciar conteúdo da Web
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f6b4c86ca13765a82ba8a7c7a3d20e58bfd97de84250db246ab5b5d847cfbf1
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar conteúdo da Web

Use as opções detalhadas neste tópico para editar descrições de itens ou executar ações, como mover ou renomear itens no site do Tableau. As opções disponíveis para você são baseadas na função de site e nas permissões.

**Observação:** se o Tableau Catalog estiver habilitado em seu site, você pode adicionar descrições aos campos em uma página de fonte de dados publicada. Você também pode acessar ativos externos (bancos de dados e tabelas). Algumas das opções de ativos externos diferem das opções de conteúdo do Tableau (projeto, pastas de trabalho, exibições, fontes de dados, funções de dados e fluxos).

O Tableau Catalog está disponível no Data Management para Tableau Server e Tableau Cloud. Para obter mais informações, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

## Opções de acesso

A parte superior da página de cada item exibe o nome do item e o proprietário ou contato. Algumas páginas podem mostrar informações adicionais, como uma descrição do item ou a data em que o item foi modificado pela última vez.

![Opções de conteúdo](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_menus.png)

Use os ícones próximos ao nome do item para:

- **A** - Adicione o item aos [favoritos](https://help.tableau.com/current/pro/desktop/pt-br/favorites.htm).
- **B** - Exibir os detalhes do item.
- **C** - [Executar ações](#ContentActions) no item.

## Adicionar ou editar descrições

As descrições tornam mais fácil para todos na sua organização encontrar os itens certos. Se você for proprietário de um item ou tiver permissões adequadas, você poderá editar a descrição do item.

### Descrever projetos, pastas de trabalho e fontes de dados

1. No painel de navegação, selecione Explorar.
2. Navegue até o projeto, a pasta de trabalho ou a fonte de dados que você deseja descrever.
3. Clique no ícone de detalhe ![ícone i](/tableau/current/pt-br/pro/desktop/pt-br/Img/i_icon.png).
4. À direita de Sobre, clique em Editar.
5. Insira uma descrição no campo Sobre. Você pode formatar o texto em uma mensagem com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Mostrar dicas de formatação na caixa de texto.
6. Clique em Salvar.

![Descrição do projeto](/tableau/current/pt-br/pro/desktop/pt-br/Img/description_project.png)

A partir do Tableau Cloud, em junho de 2024, se o Tableau Catalog e a IA no Tableau estiverem ativados, você pode ter descrições generativas de rascunhos de IA e fontes de dados para você. Para obter mais informações, consulte [Usar IA para rascunhar pastas de trabalho, fontes de dados e descrições de tabelas](#gen-ai-description).

### Descrever métricas, funções de dados, ampliações de Pergunte aos dados e coleções

1. No painel de navegação, selecione Explorar.
2. Navegue até o conteúdo que você deseja descrever.
3. Para métricas e funções de dados, passe o mouse sobre o cabeçalho Descrição e clique em qualquer lugar no plano de fundo cinza que aparece. (O recurso Métricas herdado foi descontinuado em fevereiro de 2024 para o Tableau Cloud e na versão 2024.2 do Tableau Server. Para obter mais informações, consulte [Criar e solucionar problemas de métricas (descontinuado)](https://help.tableau.com/current/online/pt-br/metrics_create.htm).)
    
    ![Descrição da métrica](/tableau/current/pt-br/pro/desktop/pt-br/Img/description_metric.png)
    
    Para ampliações e coleções, passe o mouse sobre o texto de descrição e clique em qualquer lugar no plano de fundo cinza que aparece.
    
    ![Descrição da coleção](/tableau/current/pt-br/pro/desktop/pt-br/Img/collections_description.png)
4. Insira uma descrição e clique em Salvar.

### Descrever fluxos

1. No painel de navegação, selecione Explorar.
2. Selecione Todos os fluxos no menu suspenso.
3. Na coluna Nome, selecione o fluxo que deseja descrever.
4. Na guia Visão geral, clique no ícone de edição próximo a Descrição.
5. Insira uma descrição. Você pode formatar o texto em uma mensagem com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Mostrar dicas de formatação na caixa de texto.
6. Clique em Salvar.

![Descrição do fluxo](/tableau/current/pt-br/pro/desktop/pt-br/Img/description_flow.png)

### Descrever bancos de dados e tabelas (disponível se o Tableau Catalog estiver habilitado)

1. No painel de navegação, selecione Ativos externos.
2. Selecione Bancos de dados e arquivos ou Tabelas e objetos.
3. Na coluna Nome, selecione o ativo que deseja descrever.
4. No menu suspenso Ações (…) à direita do nome do ativo, selecione Editar descrição.
    
    ![Como você pode abrir a caixa de diálogo Editar descrição](/tableau/current/pt-br/pro/desktop/pt-br/Img/description_database.png)
5. Na caixa de diálogo Editar descrição, insira uma descrição. Formate o texto com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Guia de formatação na caixa de texto.
6. Clique em Salvar. Pode haver um atraso antes que veja a alteração.

A partir do Tableau Cloud, em junho de 2024, se o Tableau Catalog e a IA no Tableau estiverem ativados, você pode ter descrições da tabela de rascunho da IA generativa para você. Para obter mais informações, consulte [Usar IA para rascunhar pastas de trabalho, fontes de dados e descrições de tabelas](#gen-ai-description).

### Descrever as colunas da tabela (disponível se o Tableau Catalog estiver habilitado)

1. No painel de navegação, selecione Ativos externos.
2. Selecione Bancos de dados e arquivos ou Tabelas e objetos.
3. Na lista, selecione o nome do ativo com a coluna que deseja descrever.
4. Na página da tabela, em Colunas, selecione o nome da coluna.
5. Na caixa de diálogo Detalhes da coluna, selecione o ícone de edição à direita de Descrição.
    
    ![Como você pode abrir a caixa de diálogo de descrição da coluna](/tableau/current/pt-br/pro/desktop/pt-br/Img/cat_col_description.png)
6. Insira uma descrição no campo Descrição. Você pode formatar o texto em uma mensagem com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Guia de formatação na caixa de texto.
7. Clique em Salvar.

Quando você adiciona a descrição, pode haver um atraso antes que veja a alteração. Depois que a descrição foi aplicada, você pode vê-la na coluna Descrição na guia Linhagem da página da tabela.

### Descrever campos em uma fonte de dados publicada (disponível se o Tableau Catalog estiver habilitado)

1. No painel de navegação, selecione Explorar.
2. Selecione Todas as fontes de dados no menu suspenso.
3. Clique no nome da fonte de dados para abrir a página de fonte de dados.
4. Na coluna Linhagem, selecione o campo que deseja descrever.
5. Na caixa de diálogo Detalhes de campo, selecione o ícone de edição à direita de Descrição.
6. Insira uma descrição no campo Descrição. Você pode formatar o texto em uma mensagem com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Guia de formatação na caixa de texto.
7. Clique em Salvar.

![Um exemplo de inserção de uma descrição de campo](/tableau/current/pt-br/pro/desktop/pt-br/Img/dm_writable_descrip_col.png)

Quando você adiciona a descrição, pode haver um atraso antes que veja a alteração. Depois que a descrição foi aplicada, você pode vê-la na coluna Descrição na guia Linhagem da página da fonte de dados. Ao criar uma visualização, você pode ver a descrição na guia Dados passando o mouse sobre o nome do campo.

### Como as descrições de campo são herdadas (se o Tableau Catalog estiver habilitado)

Quando existe uma descrição upstream de um campo que não tem uma descrição local, esse campo herda a descrição upstream mais próxima. Também aparecem informações sobre o local de onde a descrição foi herdada.

Na criação na Web no Tableau Server ou Tableau Cloud, as descrições herdadas sempre aparecem. No Tableau Desktop, as descrições herdadas aparecem apenas quando você está conectado ao Tableau Server ou ao Tableau Cloud.

Observação: as descrições herdadas não aparecem ao usar conexões virtuais no Tableau Desktop ou criação na Web.

![Um exemplo de herança de descrição no Tableau Desktop e Criação da Web](/tableau/current/pt-br/pro/desktop/pt-br/Img/dm_descrip_inherit_webauthoring.png)

No Tableau Server e no Tableau Cloud, as descrições herdadas também aparecem nas páginas de linhagem e nos painéis de detalhes de dados.

![Um exemplo de herança de descrição nas páginas Linhagem](/tableau/current/pt-br/pro/desktop/pt-br/Img/dm_descrip_inherit_lineage.png)

![Um exemplo de herança de descrição no painel de Detalhes de Dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/dm_descrip_inherit.png)

As descrições herdadas têm as seguintes advertências. Elas:

- Não aparece para campos calculados.
- Não são suportados se sua fonte de dados ou pasta de trabalho tiver mais de 500 campos.
- Não há suporte se sua fonte de dados ou pasta de trabalho for tão grande que o tempo limite da consulta de herança se esgote.

### Use a IA para fazer rascunhos de descrições de pasta de trabalho, fonte de dados e tabela

A partir do Tableau Cloud, junho de 2024, se o Tableau Catalog e a IA no Tableau estiverem ativados, você poderá ter a pasta de trabalho, a fonte de dados e as descrições da tabela de rascunho da IA generativa. Esse recurso é configurável apenas no Tableau Cloud. Para obter informações sobre como ativar a IA no Tableau, consulte [Ative Ativar a IA no Tableau para seu site](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm) na Ajuda do produto Tableau Cloud.

**Observação:** esse recurso usa IA generativa, que é construída na Camada de confiança do Einstein. Seus dados permanecem seguros e protegidos por meio de controles de dados e privacidade perfeitamente integrados à experiência do usuário. Para obter mais informações, consulte [Einstein Trust](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm).

**Descrição de rascunho de uma pasta de trabalho ou fonte de dados usando IA**

1. Selecione o menu Ações (…) para o ativo e, em seguida, Edite a descrição....
2. Na caixa de diálogo Editar a descrição, use o botão Rascunho com IA para gerar uma sugestão com base em metadados, como nomes de campos. Clique no botão Rascunho com AI mais de uma vez para ver sugestões alternativas.
3. Ajuste o rascunho, se necessário. Você pode alterar o texto ou formatá-lo com negrito, sublinhado e itálico. Você também pode incluir um link ou uma imagem. Para ver dicas de formatação de texto, selecione Guia de formatação na caixa de texto.
4. Selecione Salvar.

![Caixa de diálogo Editar descrição com o botão Rascunho com Einstein](/tableau/current/pt-br/pro/desktop/pt-br/Img/catalog-description-draft-with-genai.png)

**Faça o rascunho de uma descrição de tabela usando IA**

1. No painel de navegação, selecione Ativos externos.
2. Selecione Bancos de dados e arquivos ou Tabelas e objetos.
3. Na coluna Nome, selecione o tabela que deseja descrever.
4. No menu suspenso Ações (…) à direita do nome do tabela, selecione Editar descrição.
5. Selecione o botão Rascunho com IA para gerar uma sugestão com base em metadados, como nomes de tabelas e colunas. Clique no botão Rascunho com AI mais de uma vez para ver sugestões alternativas.
6. Ajuste o rascunho, se necessário. Formate o texto com negrito, sublinhado e itálico e incluir um link ou uma imagem. Para ver dicas de formatação de texto, clique em Guia de formatação na caixa de texto.
7. Clique em Salvar.

## Acessar seu conteúdo

Para visualizar o seu conteúdo, clique na imagem ou nas iniciais do seu perfil na parte superior da página e, em seguida, clique em Meu conteúdo.

![Suas opções](/tableau/current/pt-br/pro/desktop/pt-br/Img/useracct_menus_content.png)

A página de conteúdo exibe suas informações de usuário e o conteúdo que você possui. Nessa página, você também pode acessar seus alertas, assinaturas e configurações de conta. Para saber mais, consulte [Gerenciar suas configurações de conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm).

![Sua página de conteúdo](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_mypage.png)

Para os modos de exibição de sua propriedade, você pode ver quais usuários visualizaram uma determinada exibição ao selecionar **Quem viu essa exibição?.**

![Imagem de Quem view essa exibição? selecionada no menu de ações](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_actions_who.png)

## Executar ações

Clique nas caixas de seleção para selecionar itens, em seguida clique no menu suspenso Ações para acessar os comandos disponíveis para tais itens.

Se não tiver permissão para executar uma ação no item selecionado, a ação será desabilitada. Se selecionar vários itens e não tiver permissão para executar uma ação em um dos itens selecionados, você receberá um erro ao tentar executar a ação.

![Menu Ações](/tableau/current/pt-br/pro/desktop/pt-br/Img/navigate_select_content.png)

**Observação:** diferentes tipos de itens têm diferentes ações disponíveis. Se selecionar mais de um tipo, por exemplo, selecionar uma pasta de trabalho e uma fonte de dados, as ações apresentadas estarão limitadas àquelas em comum entre os tipos.

Acesse o menu Ações do item aberto ao clicar em … na parte superior da página. Este menu de ações fica desabilitado se você tiver caixas de seleção selecionadas para outros itens na página; em vez disso, utilize o menu de ações mostrado acima para modificar os itens selecionados.

![Acesso à ação para o conteúdo atualmente aberto](/tableau/current/pt-br/pro/desktop/pt-br/Img/mycontent_wkbk_actions.png)

Na exibição em grade, acesse o menu de ações no canto inferior direito da miniatura.

![Acesso a ações da miniatura](/tableau/current/pt-br/pro/desktop/pt-br/Img/actions_content_ellipse_thumb.png)

Na exibição de lista, acesse o menu Ações à direita do nome do item.

![Acesso a ações da lista](/tableau/current/pt-br/pro/desktop/pt-br/Img/actions_content_ellipse_list.png)

### Excluir conteúdo

Para excluir conteúdo, você deve atender a um dos seguintes critérios:

- Ter uma função de site de Explorer (pode publicar) ou Creator E ter o recurso Excluir para o conteúdo
- Ser o proprietário do conteúdo
- Se o item estiver em um projeto e não no Espaço pessoal: seja o proprietário do projeto ou o líder do projeto em que o conteúdo está localizado.

Para obter mais informações sobre como permissões e funções de site interagem, consulte [Permissões efetivas](https://help.tableau.com/current/server/pt-br/permission_effective.htm).

> [!TIP]
> 
> **Dica:** tenha cuidado ao excluir conteúdo do seu site. A exclusão é uma ação permanente para todos os tipos de conteúdo, exceto para exibições.

Para excluir o conteúdo:

1. No painel de navegação, selecione Explorar.
2. Navegue até o conteúdo que você deseja excluir.
3. No menu suspenso Ações (…) menu, selecione Excluir.

Algumas áreas do seu site, como coleções, recomendações e ativos externos, fornecem links ou referências a itens. Esses links ou referências não afetam os próprios itens. Você pode remover um item de uma coleção ou ocultar uma recomendação sem se preocupar em excluir o item original.

#### Consequências da exclusão de conteúdo

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Tipo de conteúdo</th><th>Consequência</th></tr></thead><tbody><tr><td>Pastas de trabalho, métricas, fluxos e funções de dados</td><td>O conteúdo é excluído permanentemente. Não é possível desfazer essa ação.</td></tr><tr><td>Exibições</td><td>A exibição é removida do site; no entanto, ela ainda estará acessível se você editar ou baixar a pasta de trabalho. O efeito é o mesmo como se a exibição tivesse sido ocultada durante a publicação. Para obter mais informações, consulte <a href="https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_howto.htm#show-hide" class="xref">Mostrar ou ocultar planilhas</a>.</td></tr><tr><td>Projetos</td><td><p>O projeto, e qualquer conteúdo do Tableau dentro do projeto, é excluído permanentemente.</p><p>Os ativos externos são movidos para o <span class="uicontrol">Projeto padrão de ativos externos</span>. (No Tableau Server 2022.3 e versões anteriores, os ativos externos são irrelevantes, pois, para começar, não podem estar em uma pasta.)</p></td></tr><tr><td>Coleções</td><td>A coleção é excluída permanentemente, mas os itens adicionados à coleção não são excluídos.</td></tr></tbody></table>