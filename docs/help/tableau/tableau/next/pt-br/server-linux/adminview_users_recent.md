---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3c923d1ce20e4fa0586862aae3e32660543bbe5050c2fe02153f36c68f93bc1
title: Ações por usuários recentes
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acbebc1c960b4a49729180f37d7ba7ba0f4264988e71aa39370178dba70013cc
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Pular para o conteúdo principal](#main-content)

# Ações por usuários recentes

As Ações por usuários recentes mostram quais usuários logados estiveram ativos no Tableau Server nas últimas 24 horas. Isso pode ser útil se você necessita fazer alguma atividade de manutenção e quer saber quantos e quais usuários isso irá afetar, bem como o que estão fazendo no Tableau Server.

A exibição Ativo, Recentemente ativo e Ocioso em que os usuários estão atualmente conectados para o Tableau Server. Para essa exibição, um usuário ativo é aquele que faz uma ação nos últimos 5 minutos, um usuário ativo recente é aquele que fez uma ação por último em 30 minutos e um usuário ocioso é aquele que fez uma ação por último há mais de 30 minutos. As ações são exibidas na seção inferior da exibição.

![Uma tabela com duas seções. A primeira seção contém uma lista de usuários, seus nomes de sites associados e o horário de sua última atividade. A segunda seção exibe um gráfico de dispersão das ações do usuário ao longo do tempo.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_recentuser.png)

Selecione um usuário para ver somente as ações que o usuário realizou recentemente. Focalize uma ação para ver os detalhes dela.

![A dica de ferramenta mostra o tipo de ação que um usuário executou pela última vez e quando a ação aconteceu.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_user_recent01.png)