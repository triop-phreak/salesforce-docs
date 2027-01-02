---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cef1eb3e60253d8d312be57952f77c104589a5f949f65ec82354cc6952aec4f
title: Editar uma fonte de dados publicada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8b312c17e6ccb7138a58c73fb41d68eab6a0a0fdeb3ee520eea50e7c4ef2ac4
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Editar uma fonte de dados publicada

Imagine que você publicou uma fonte de dados e sua equipe está usando-a em várias pastas de trabalho.Este é um bom começo, mas você tem algumas mudanças em mente que melhorarão muito a fonte de dados.Antes de implementar essas alterações, você quer ver a aparência das alterações propostas no Tableau.E o mais importante, você precisa testar as alterações para garantir que não prejudiquem as pastas de trabalho existentes que usam a fonte de dados.

Editar uma fonte de dados publicada permite que você teste alterações e faça melhorias nela, enquanto a mantém como uma única fonte de dados.

**Observação**: somente usuários com uma função de site de Creator podem editar fontes de dados publicadas no navegador.

Como alternativa, você pode _estender_ uma fonte de dados publicada fazendo as alterações em uma nova fonte de dados.Uma fonte de dados publicada estendida sobrepõe suas substituições em uma nova fonte de dados sem alterar a original e mantém uma conexão com essa fonte de dados original.Para obter mais informações, consulte [Expandir fontes de dados publicadas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_extend_compose.htm).

## Editar e testar as alterações

Esteja você criando uma nova fonte de dados publicada ou editando uma fonte de dados publicada existente, é possível criar relacionamentos e modificar o modelo de dados na página Fonte de dados sem sair do navegador.Em seguida, use o Scratchpad para testar suas alterações, criar pastas, organizar hierarquias e renomear campos e aliases antes de publicar sua fonte de dados.Ao editar sua fonte de dados, você terá todos os mesmos recursos e funcionalidades que possui ao criar no Tableau Cloud.Para obter mais informações, consulte [Criação na Web em comparação com os recursos do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/server_desktop_web_edit_differences.htm).

Para editar uma fonte de dados publicada:

1. Na página Iniciar ou Explorar, navegue até a fonte de dados que deseja editar.
2. Clique em Editar fontes de dados.  
    ![Botão Editar fontes de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/edit_published_data_source.png)
3. Clique na página Fonte de dados para fazer uniões de coluna ou editar o esquema.
4. Clique na planilha Scratchpad.
5. No painel Dados, crie pastas, organize hierarquias, renomeie campos e aliases ou atualize metadados que são salvos com a fonte de dados publicada.
6. Arraste e solte os campos no bloco de notas para garantir que as alterações estejam funcionando conforme o esperado.
7. Clique em Publicar.

Assim como faz com as pastas de trabalho, você também pode Publicar como se quiser fazer uma cópia da fonte de dados.

**Observação:** os espaços pessoais não oferecem suporte a fontes de dados publicadas.

## Reverter alterações

Para reverter para a última versão da fonte de dados publicada:

1. Navegue até a fonte de dados que deseja reverter.
2. Clique em Arquivo.
3. Escolha Reverter para publicado .

![Menu suspenso de arquivo, opção Reverter para publicado](/tableau/current/pt-br/public/desktop/pt-br/Img/revert_to_published.png)

Isso reverte para a versão publicada mais recente dessa fonte de dados.

## Entenda as conexões compatíveis

A edição de fontes de dados publicadas não oferece suporte a fontes de dados que usam senhas inseridas no Tableau Cloud e Tableau Server.

Além disso, a página Fonte de dados não está disponível para tipos de conexão de fonte de dados publicada que não é compatível, incluindo, mas não se limitando aos tipos de arquivo .hyper.Para ver quais tipos de conexão são compatíveis, consulte [Criadores: conectar a dados na Web](https://help.tableau.com/current/public/desktop/pt-br/creator_connect.htm) .

## Saiba mais sobre as permissões

Para editar uma fonte de dados publicada, você precisará de uma licença de criador que tenha as permissões Salvar ou Salvar como para fontes de dados na respectiva pasta.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm).

## Editar fontes de dados publicadas por um fluxo

Se você fizer edições em uma fonte de dados publicada por um fluxo, as alterações serão substituídas durante o próximo fluxo agendado.Em vez disso, edite a fonte de dados no fluxo.Para obter mais informações, consulte [Publicar um fluxo para o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm).