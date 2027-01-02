---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 190d4ac0a525bf34065a4ba29beed4d9b2a4e30fed111977403e0019d37653cb
title: Espaço em disco do servidor
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b50dfe5cf9bd01ca6836113abd73adacfb75a54c5a0ea44dc2a04eb6392c9d59
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Pular para o conteúdo principal](#main-content)

# Espaço em disco do servidor

**Observação:** esta exibição só está disponível para administradores de servidor. Para acessar exibições de servidor em implantações de vários sites, clique no menu do site e selecione **Gerenciar todos os sites**. Para obter informações sobre como navegar em exibições administrativas, consulte [Exibições administrativas](https://help.tableau.com/v0.0/server/pt-br/adminview.htm) .

Use a exibição de Espaço em disco do servidor para visualizar a quantidade de espaço em disco em uso no computador ou computadores que executam o Tableau Server, onde esse espaço em disco faz referência apenas à partição na qual o Tableau Server está instalado. Também é possível usar essa exibição para identificar mudanças bruscas no uso do espaço em disco.

Esta exibição relata o uso do espaço em disco como um valor em GB decimal. Se o sistema operacional dos computadores do Tableau Server informar o valor usando GB binário, os valores poderão ser diferentes.

Para uma instalação distribuída, a exibição mostra informações sobre cada computador no cluster.

![O gráfico de barras exibe o uso mais recente do espaço em disco, enquanto um gráfico de linhas mostra o uso do espaço livre em disco em gigabytes no último mês para cinco servidores distintos.](/tableau/next/pt-br/server/pt-br/Img/adminview_space_all_nodes.png)

A exibição do Espaço em disco do servidor inclui dois gráficos:

- **Qual é o uso do espaço em disco mais recente?** — Esse gráfico mostra o uso do espaço em disco dos últimos 30 dias, em gigabytes e como uma porcentagem. O espaço em disco refere-se apenas à partição onde o Tableau Server está instalado.
- **Qual foi a tendência do espaço em disco no último mês?** — Esse gráfico mostra as alterações no uso do espaço em disco ao longo do último mês. Coloque o ponteiro em uma linha para ver a quantidade exata de espaço livre em disco de um ponto no tempo.

Quando o Tableau Server estiver com pouco espaço em disco, é possível remover arquivos para ter mais espaço livre.

Para obter mais informações, consulte [Solucionar problemas de uso do espaço em disco nos nós do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/trouble_disk_space.htm)

**Dica:** é possível fazer com que o Tableau Server envie notificações quando o espaço livre em disco ficar abaixo de um limite especificado. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/v0.0/server/pt-br/email.htm).