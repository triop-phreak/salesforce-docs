---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc539c37f30e85c997fa54eed95476db74ba1e63161851a51ce1d20379b96b13
title: Criar ou abrir pastas de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b73671ba39d6b24c14b013d41a12c5e43c81ae151a93f45d0542890d119f5ac
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar ou abrir pastas de trabalho

Uma pasta de trabalho contém um ou mais itens, que podem ser planilhas, painéis ou histórias. Você pode usar as pastas de trabalho para organizar, salvar e publicar seus resultados.

- [Criar ou abrir uma pasta de trabalho](#open-workbook-windows)
- [Abrir uma pasta de trabalho com uma conexão de dados não compatível com Mac](#open-workbook-mac)
- [Abrir uma pasta de trabalho no servidor](#open-from-server) localmente

## Criar ou abrir uma pasta de trabalho

Quando você abre o Tableau, uma pasta de trabalho em branco é aberta automaticamente.

**Para criar uma nova pasta de trabalho**, selecione Arquivo \> Novo

**Para abrir uma pasta de trabalho existente**, clique na imagem em miniatura da pasta de trabalho ou na página inicial.

Você pode abrir várias pastas de trabalho simultaneamente. Cada pasta de trabalho é mostrada em sua própria janela.

**Observação:** quando várias pastas de trabalho são abertas no Tableau Desktop em um Mac, várias instâncias do aplicativo são criadas, cada uma com seu próprio ícone no Dock. Isso é diferente do comportamento do aplicativo Mac típico, em que uma instância do aplicativo identifica todos os documentos abertos.

## Abrir uma pasta de trabalho com uma conexão de dados não compatível com Mac

Ao trabalhar no Tableau Desktop em um Mac, talvez você queira abrir uma pasta de trabalho do Windows que contenha fontes de dados não compatíveis com o Tableau Desktop no Mac. Para fazer isso, siga as etapas a seguir:

1. No Tableau Desktop no Windows, salve a pasta de trabalho como uma extração. Para criar e salvar uma extração, no menu Dados, selecione uma fonte de dados, e então selecione Extrair dados.

![Extrair caminho de dados no Mac OS.](/tableau/current/pt-br/pro/desktop/pt-br/Img/extract_data_macQSG.png)

3. Abra o arquivo de extração (.hyper) salvo no Tableau Desktop no seu Mac.

## Abrir uma pasta de trabalho no servidor

Se tiver recebido a permissão Baixar/salvar uma cópia para uma pasta de trabalho publicada, você pode usar o Tableau Desktop para abrir a pasta de trabalho do servidor. Ao abrir uma pasta de trabalho no servidor e fazer alterações, você pode salvá-la no seu computador ou, se tiver permissão para Editar, salvar as alterações diretamente no servidor.

**Para abrir uma pasta de trabalho no servidor**

1. Selecione Servidor > Abrir pasta de trabalho.
    
    ![Um menu suspenso com opções para sair, abrir uma pasta de trabalho, publicar uma pasta de trabalho, criar um filtro de usuário e acessar o Tableau Public.](/tableau/current/pt-br/pro/desktop/pt-br/Img/open1.png)
2. Se não estiver logado noTableau Server ou Tableau Cloud, entre pelo prompt.
    
    Caso não saiba como entrar no servidor que utiliza, consulte [Entrar no Tableau Server ou no Tableau Cloud a partir do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm).
3. Na caixa de diálogo Abrir pasta de trabalho do Tableau Server, selecione a pasta de trabalho que deseja abrir e clique em Abrir.
    
    **Dica:** utilize a lista suspensa Procurar ou a caixa de Pesquisa para navegar ou pesquisar pela pasta de trabalho que desejar. Ou procurar todas as pastas de trabalho no site ou localizar por marcas, editor, projeto ou pastas de trabalho publicadas.