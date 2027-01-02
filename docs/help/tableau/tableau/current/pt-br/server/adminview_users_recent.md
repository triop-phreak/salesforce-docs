---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38c17c8f3c33da15b5c2d2e57d5fc833b8f0343b9015ffca639f4eaf5fc6365a
title: Ações por usuários recentes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/pt-br/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49ccca2854fb5f169edb5b4b5f49859ea56dfe11d5e32ebf182ed5dd3a17f969
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Pular para o conteúdo principal](#main-content)

# Ações por usuários recentes

As Ações por usuários recentes mostram quais usuários logados estiveram ativos no Tableau Server nas últimas 24 horas. Isso pode ser útil se você necessita fazer alguma atividade de manutenção e quer saber quantos e quais usuários isso irá afetar, bem como o que estão fazendo no Tableau Server.

A exibição Ativo, Recentemente ativo e Ocioso em que os usuários estão atualmente conectados para o Tableau Server. Para essa exibição, um usuário ativo é aquele que faz uma ação nos últimos 5 minutos, um usuário ativo recente é aquele que fez uma ação por último em 30 minutos e um usuário ocioso é aquele que fez uma ação por último há mais de 30 minutos. As ações são exibidas na seção inferior da exibição.

![Uma tabela com duas seções. A primeira seção contém uma lista de usuários, seus nomes de sites associados e o horário de sua última atividade. A segunda seção exibe um gráfico de dispersão das ações do usuário ao longo do tempo.](/tableau/current/pt-br/server/pt-br/Img/adminview_recentuser.png)

Selecione um usuário para ver somente as ações que o usuário realizou recentemente. Focalize uma ação para ver os detalhes dela.

![A dica de ferramenta mostra o tipo de ação que um usuário executou pela última vez e quando a ação aconteceu.](/tableau/current/pt-br/server/pt-br/Img/adminview_user_recent01.png)