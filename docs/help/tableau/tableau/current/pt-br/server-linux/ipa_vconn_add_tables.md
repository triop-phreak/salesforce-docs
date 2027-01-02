---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 139fc602d55eaf7a2a8d36c7796dbe932108f5354f66ca8f045c87805fb8bd3f
title: Adicionar tabelas à conexão
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91fb45eb9349e39dfb727eb5eb542dd7d97af58c18929d024810142617cf0c8c
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Adicionar tabelas à conexão

Na guia Tabelas:

Adicionar tabelas à conexão

**Adicionar tabelas**

Escolha uma opção:

- À esquerda, em **Tabelas** , clique duas vezes nos nomes da tabela ou selecione as tabelas e arraste-as para a painel **Tabelas** à direita. Inclua uma tabela de direitos, se estiver usando uma.
- Selecione ![Novo botão SQL personalizado](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_New_Custom_SQL_btn.png) para criar um esquema de tabela personalizado ou selecione Converter para SQL personalizado em uma tabela existente e use-a como ponto de partida para SQL personalizado.

Selecione ![O ícone de atualização de dados na barra de ferramentas do editor de conexão virtual](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconns_refresh_icon.png) para obter os dados mais recentes do banco de dados para todas as conexões.

**Ver e editar os detalhes da tabela**

1. Selecione uma tabela na guia Tabelas.
2. Na seção Detalhes da tabela, selecione um valor de coluna para fazer edições como ocultar ou renomear uma coluna ou alterar o tipo de dados.

Selecione o modo de tempo real ou de extração para tabelas

Defina tabelas individuais para o modo de tempo real ou de extração:

- Tempo real - Consultadas diretamente no banco de dados. (Em tempo real é o padrão.)
- Extração somente - Extraídas e salvas no Tableau.

Em Tabelas, selecione a tabela ou tabelas para as quais deseja alterar o modo e selecione Ações, e Mudar para tempo real ou Alterar para extração.

- Selecione Criar extratos pendentes para criar extratos ou Atualizar todas as extrações para atualizá-los após a criação.
- No menu de ações de uma revisão (...) > Extrair configurações para configurar a extração para atualização incremental.
- Agende atualizações de extração na página de conexão virtual após publicar a conexão.  
    [Ler o tópico de agendamento de extração](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_extract.htm)

Definir o estado de visibilidade da tabela

Use a alternância de Visibilidade para mostrar ou ocultar as tabelas dos usuários.

![Marca de verificação significa mostrar](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_check_mark_show.png) Os usuários podem ver os dados da tabela. Crie uma política para controlar quais dados os usuários podem ver. (Visível é o padrão.)

![X significa esconder](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_x_hide.png) Os usuários não podem ver os dados da tabela. Você pode usar tabelas ocultas em uma política de dados e como uma tabela de direitos.

Consulte os detalhes da tabela

Selecionar uma tabela na parte superior da guia Tabelas para ver seus detalhes abaixo.

Alterne as informações da tabela que você vê usando estes ícones:

![O ícone de marca representa o tipo de dados da coluna.](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Tag_16px_medium.png) Tipo de dados para cada coluna.

![O ícone da tabela representa os dados de amostra da coluna.](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Table_16px_medium.png) Dados de amostra para cada coluna.

![O ícone do perfil representa o intervalo de valores da coluna.](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Panes_show_16px_medium.png) Intervalo de valores em um histograma para cada coluna selecionada.

**Clipe rápido**: veja os detalhes da sua mesa.

Your browser does not support the video tag.

Veja as Chaves vinculadas Selecionadas em ![Ícone da tabela](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Table_16px_medium.png) para ver quais colunas estão vinculadas a outras tabelas. As chaves vinculadas mostram apenas quando os bancos de dados têm informações de chave primária e externa.

Publique a conexão e defina as permissões

### Salvar um rascunho ou publicar uma conexão

Sua conexão é salva automaticamente como um rascunho enquanto você trabalha. Salve manualmente o rascunho clicando em ![Salvar ícone](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Save_16px_medium.png).

Para compartilhar uma nova conexão virtual com outros usuários, você precisa publicá-la.

1. Clique em ![Botão Publicar](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_publish_btn.png) no canto superior direito do editor.
2. Digite um nome para a conexão no campo Nome.
3. Selecione um projeto para salvar a conexão.
4. Clique ![Botão Publicar](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_publish_btn.png)

Quando você edita uma conexão existente, ela permanece disponível para os usuários em seu estado publicado atual.

- Para salvar as atualizações de um rascunho, clique em ![Salvar ícone](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Save_16px_medium.png).
- Para disponibilizar a conexão atualizada para os usuários, clique no ![Botão Publicar](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_publish_btn.png)

### Definir permissões para que outras pessoas possam usar a conexão

Você publicou a conexão e está pronto para permitir que outras pessoas a usem. Para fazer isso, defina o recurso Conectar como Permitido.

1. Navegue até a conexão virtual.
2. Abra o menu Ações (...) e clique em Permissões.
3. Selecione a caixa sob o ícone Conectar para que a conexão seja permitida para todos os usuários.
    
    ![Recurso de conexão na caixa de seleção em Regras de permissões](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_connect_capability.png)
4. Clique em Salvar.

[Leia o tópico de publicação e permissões](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_publish_save.htm)

[Ler o tópico de conexões virtuais](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_conn.htm)

## Tarefas relacionadas

[Sobre o Editor de conexão virtual](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_about_editor.htm)

[Sobre políticas de dados](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_about_data_policy.htm)

[Criar e testar políticas de dados](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_create_data_policy.htm)

Não encontrou o que você precisa?

Fique online para ver [toda a ajuda do Tableau](https://www.tableau.com/pt-br/support/help)