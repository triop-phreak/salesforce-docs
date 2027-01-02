---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b98bb85e30c18e96186e3cca34e38b5741f5f13eefa4a9cdf1e213f0f0717b6f
title: Criar e testar políticas de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1880ed18e509a2c163c09b8d4d93fa7b3561afe07d0ccee068e0c6dc4b07db3e
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Criar e testar políticas de dados

Use uma política de dados para filtrar dados em qualquer exibição, fonte de dados ou fluxo que usa a conexão virtual. Use uma coluna em uma tabela de políticas ou uma tabela de direitos para filtrar os dados apenas para o que o usuário deve ver.

- **Tabela de política** - as tabelas que são filtradas.
- **Coluna de política** - coluna usada para filtrar os dados.
- **Tabela de direitos** - uma tabela que inclui uma coluna que você pode usar para filtrar os dados. Use quando as tabelas de política não incluem uma coluna de política.

Adicionar tabelas à política

Para criar uma política de dados:

1. Clique ![botão Criar Nova Política](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_Create_New_Policy_btn.png)
2. Clique no nome padrão na guia para renomear a política.
3. Clique duas vezes no nome da tabela no painel esquerdo para adicionar tabelas à política de dados.

[Leia o tópico completo](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Mapear colunas da tabela

Para cada tabela de política, mapeie uma coluna na tabela de política para uma coluna de política ou uma tabela de direitos.

### Mapear para uma colunas de política

1. Clique em ![O botão Adicionar coluna ao mapa.](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconn_add_col_map_btn.png) para adicionar uma ou mais colunas a serem usadas para filtrar os dados.
2. Nomeie a coluna de política. Você usará esse nome na condição da política.
3. Para cada tabela de política, use o menu suspenso para selecionar a coluna da tabela que mapeia para a coluna da política.
4. Repita esse processo para quantas colunas de política você deseja usar na condição de política.

**Clipe rápido:** mapeie uma coluna da tabela para uma coluna de política e escreva uma condição de política para uma política de dados que filtra faturas por vendedor.

Your browser does not support the video tag.

[Leia o tópico completo](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Mapear para uma tabela de direitos

1. Selecione a tabela de direitos, arraste-a para a direita e solte-a em Adicionar como tabela de direitos. Você pode usar uma tabela de qualquer conexão ou banco de dados como uma tabela central de direitos que protege tabelas em muitos outros bancos de dados.
2. Para cada tabela de políticas, clique no menu suspenso e selecione as colunas para mapear a tabela de políticas para a tabela de direitos.

**Clipe rápido:** mapeie uma tabela de direitos (com colunas ID do funcionário e Nome completo) para colunas da tabela de política e escreva uma condição de política para a política de dados.

Your browser does not support the video tag.

[Leia o tópico completo](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Escrever uma condição de política

Uma condição de política é um cálculo que geralmente usa uma função de usuário para definir o acesso em nível de linha. Mais sobre as [Funções do usuário](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm) na ajuda online.

Uma condição de política:

- É obrigatório em uma política de dados.
- Deve ser avaliada como verdadeira ou falsa.
- Mostra as linhas quando a condição da política é verdadeira.

Exemplo:

`FULLNAME() = [EmployeeName]`

[Leia o tópico completo](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Teste sua política de dados usando Visualizar como usuário

Teste sua política para ver os dados como o usuário os vê e verifique se ela está funcionando conforme o esperado.

1. Selecione a tabelas.
2. Na seção Detalhes da tabela, selecione ![Uma caixa de seleção rotulada como "Com política aplicada".](/tableau/current/pt-br/server-linux/pt-br/Img/ipa_vconns_with_policy_applied.png)
3. Clique em Visualizar como usuário, selecione um Grupo (opcional) e um Usuário.
4. Verifique se a política mostra os dados corretos para esse usuário nos detalhes da tabela.
5. Repita para outros usuários conforme necessário.

[Leia o tópico completo](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_test_preview.htm)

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

## Tarefas relacionadas

[Sobre o Editor de conexão virtual](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_about_editor.htm)

[Adicionar tabelas à conexão](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_add_tables.htm)

[Sobre políticas de dados](https://help.tableau.com/current/server-linux/pt-br/ipa_vconn_about_data_policy.htm)

Não encontrou o que você precisa?

Fique online para ver [toda a ajuda do Tableau](https://www.tableau.com/pt-br/support/help)