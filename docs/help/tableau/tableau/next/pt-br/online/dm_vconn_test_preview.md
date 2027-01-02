---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6908c9174fc7a6481a793a90a8acef48123b9958d39f99f291862bd48c9f4707
title: Testar a segurança em nível de linha com visualização como usuário
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e055d1e3f0a26eeeeb548564bcc62b914dc353cb5bf1a5beadf587a12374d52
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Testar a segurança em nível de linha com visualização como usuário

Use o Visualizar como usuário para testar sua política de dados. Você pode ver os dados como o usuário e garantir que a segurança em nível de linha esteja funcionando conforme o esperado. Isso ajuda quando a política de dados impede que você veja as linhas da tabela (por exemplo, se apenas os vendedores podem ver as linhas e você não é um vendedor).

Para visualizar os dados quando a política de dados for aplicada:

1. Selecione a tabelas.
2. Na seção Detalhes da tabela, marque a caixa de seleção Com política aplicada.
3. Clique em Visualizar como usuário, selecione um Grupo (opcional) e um Usuário.
4. Verifique se a política mostra os dados corretos para esse usuário nos detalhes da tabela.
5. Repita para outros usuários conforme necessário.

> [!TIP]
> 
> **Dica:** em Detalhes da tabela, clique em ![Ícone Painel que mostra o intervalo de valores em uma coluna para uma política de dados.](/tableau/next/pt-br/online/pt-br/Img/ipa_Panes_show_16px_medium.png) para mostrar o intervalo de valores de uma coluna, incluindo quais valores são exibidos e quais são filtrados pela política de dados. Selecione uma ou duas colunas que sejam bons indicadores de que a política está filtrando os dados corretamente.

## Quem pode fazer isso

Para testar uma conexão virtual, você deve

- ter credenciais para o banco de dados ao qual a conexão virtual se conecta e
- ser um servidor ou administrador de site ou um Creator.

## Próxima etapa

Depois de testar a política de dados, quando estiver pronto para compartilhar a conexão virtual com outras pessoas, consulte [Publicar uma conexão virtual e definir permissões](https://help.tableau.com/v0.0/online/pt-br/dm_vconn_publish_save.htm).