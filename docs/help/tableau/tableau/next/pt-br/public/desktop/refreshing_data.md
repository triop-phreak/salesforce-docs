---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39dd049630a566abc93e6dc1a02976d744b635b979d7f26e622865b599422907
title: Atualizar fontes de dados
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30b7e368e603da238045a08714a36843b7bb3d0760f3fc9b931d668067f4fee6
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Atualizar fontes de dados

Se estiver conectado a uma fonte de dados que foi modificada, você poderá atualizar o Tableau Desktop imediatamente com as alterações selecionando uma fonte de dados no menu Dados e selecionando Atualizar.

Nem todas as conexões terão o mesmo comportamento. Existem três tipos principais de conexão: conexão em tempo real, extração e fonte de dados publicada. O tipo de conexão é exibido pelo ícone ao lado da fonte de dados no painel Dados.

### Conexão em tempo real

![Ícone Fonte de dados.](/tableau/next/pt-br/public/desktop/pt-br/Img/Menu_Ds.png)

Uma conexão em tempo real envia consultas ao banco de dados e atualiza a exibição dependendo dos resultados. No entanto, os campos específicos consultados são definidos quando a conexão é inicialmente criada. A atualização da fonte de dados atualizará todos os campos novos ou alterados. Para obter mais informações, consulte [Conectar aos seus dados](https://help.tableau.com/v0.0/public/desktop/pt-br/basicconnectoverview.htm).

### Extração

![Ícone Extração de fonte de dados.](/tableau/next/pt-br/public/desktop/pt-br/Img/Menu_Ds_Extract.png)

A atualização de uma extração consultará a fonte de dados na qual a extração foi criada e recriará a extração. Esse processo pode levar algum tempo, dependendo do tamanho da extração.

### Fonte de dados publicada

![Ícone cintilante do Tableau Cloud.](/tableau/next/pt-br/public/desktop/pt-br/Img/Online_Tableau_Sparkle.png)

Quando conectada a uma Fonte de dados publicada, a fonte de dados pode ser uma conexão em tempo real ou uma extração. Selecionar a guia Fonte de dados exibirá se a Fonte de dados publicada é uma conexão em tempo real ou uma extração. Se a fonte de dados for uma extração, todas as atualizações da extração serão gerenciadas pelo Tableau Server e poderão ser atualizadas somente pelo servidor.

## Alterações a dados subjacentes

Se um campo usado em uma planilha do Tableau for removido dos dados subjacentes à fonte de dados e a fonte de dados for atualizada, uma mensagem de aviso será exibida indicando que o campo será removido da exibição e a planilha não será exibida corretamente devido à falta do campo.

Se os dados subjacentes forem alterados, por exemplo, se novos campos ou linhas forem adicionados, valores de dados ou nomes de campos forem alterados, ou dados forem excluídos, o Tableau exibirá essas alterações na próxima vez em que você se conectar à fonte de dados. No entanto, como o Tableau Desktop consulta os dados e não os importa, você pode atualizar o Tableau imediatamente para exibir as modificações de dados sem desconectar, desde que as alterações tenham sido salvas primeiro nos dados subjacentes.