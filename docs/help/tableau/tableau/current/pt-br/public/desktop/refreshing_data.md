---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6852878eb0836529cffa36d0230cdf4e09df746388616a4b69925ddb7727759d
title: Atualizar fontes de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abd774aaa77ff957b00c4682acd149e64aca5b6f9bccdeba003c19e408525aa3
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

![Ícone Fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/Menu_Ds.png)

Uma conexão em tempo real envia consultas ao banco de dados e atualiza a exibição dependendo dos resultados. No entanto, os campos específicos consultados são definidos quando a conexão é inicialmente criada. A atualização da fonte de dados atualizará todos os campos novos ou alterados. Para obter mais informações, consulte [Conectar aos seus dados](https://help.tableau.com/current/public/desktop/pt-br/basicconnectoverview.htm).

### Extração

![Ícone Extração de fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/Menu_Ds_Extract.png)

A atualização de uma extração consultará a fonte de dados na qual a extração foi criada e recriará a extração. Esse processo pode levar algum tempo, dependendo do tamanho da extração.

### Fonte de dados publicada

![Ícone cintilante do Tableau Cloud.](/tableau/current/pt-br/public/desktop/pt-br/Img/Online_Tableau_Sparkle.png)

Quando conectada a uma Fonte de dados publicada, a fonte de dados pode ser uma conexão em tempo real ou uma extração. Selecionar a guia Fonte de dados exibirá se a Fonte de dados publicada é uma conexão em tempo real ou uma extração. Se a fonte de dados for uma extração, todas as atualizações da extração serão gerenciadas pelo Tableau Server e poderão ser atualizadas somente pelo servidor.

## Alterações a dados subjacentes

Se um campo usado em uma planilha do Tableau for removido dos dados subjacentes à fonte de dados e a fonte de dados for atualizada, uma mensagem de aviso será exibida indicando que o campo será removido da exibição e a planilha não será exibida corretamente devido à falta do campo.

Se os dados subjacentes forem alterados, por exemplo, se novos campos ou linhas forem adicionados, valores de dados ou nomes de campos forem alterados, ou dados forem excluídos, o Tableau exibirá essas alterações na próxima vez em que você se conectar à fonte de dados. No entanto, como o Tableau Desktop consulta os dados e não os importa, você pode atualizar o Tableau imediatamente para exibir as modificações de dados sem desconectar, desde que as alterações tenham sido salvas primeiro nos dados subjacentes.