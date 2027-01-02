---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45cef5ea80833b6c23e1445b27896a48cc9d32defde11529d971f9c97226c9c6
title: Seguir métricas e gerenciar seguidores no Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8182b649bd81abf0ae5f7813217fd3d3a5fe946aff0c5089218e60f9d55cb61f
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Seguir métricas e gerenciar seguidores no Tableau Pulse

Você acompanha as métricas do Tableau Pulse seguindo-as. Os seguidores são específicos para cada métrica, não para uma definição da métrica. Dessa forma, você pode seguir as métricas que têm escopo para sua função e receber apenas informações relevantes. Sempre que você filtra uma métrica, cria uma nova métrica, caso ainda não exista uma com aquele conjunto exclusivo de filtros. Os seguidores não são transferidos da métrica anterior que você estava visualizando, portanto, você precisa acompanhar a nova métrica. Para obter informações sobre a criação de métricas, consulte [Criar métricas](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#create-metrics).

## Siga as métricas

1. Abra a métrica que deseja acompanhar.
2. Selecione Seguir. Você também pode selecionar o menu Mais ações (...) de um cartão métrico e escolher Seguir.

Você verá essa métrica na página inicial do Tableau Pulse e nos resumos. Para obter informações sobre como configurar seus resumos, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest).

Quando você segue duas ou mais métricas, o Tableau Pulse fornece um resumo de informações em resumos e na página inicial do Tableau Pulse para ajudar você a obter rapidamente as atualizações mais recentes de suas métricas. Para que esses resumos apareçam, o administrador do Tableau deve ativar a configuração do site para resumos de informações. Para obter mais informações, consulte [Ativar resumos de informações de métricas](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#pulse-insight-summaries).

## Deixar de seguir métricas

1. Abra a métrica que não deseja mais acompanhar.
2. Selecione Seguindo. Você também pode selecionar o menu Mais ações (...) de um cartão métrico e escolher Deixar de seguir.

Quando você deixar de seguir uma métrica, ela não aparecerá mais na página inicial do Tableau Pulse nem nos resumos. Se você seguir uma métrica como parte de um grupo de usuários, não poderá deixar de seguir a métrica individualmente. O grupo deve ser removido da lista de seguidores. Para obter mais informações, consulte [Remover seguidores](#remove).

## Adicionar seguidores

Você pode adicionar outros usuários ou grupos como seguidores a uma métrica.

1. Abra a métrica à qual deseja adicionar seguidores.
2. Selecione o botão Seguidores.
3. Na caixa de pesquisa, insira o nome do usuário ou grupo que você deseja adicionar.
4. Selecione Adicionar.

Se você adicionar usuários a uma métrica como parte de um grupo, esses usuários não poderão se remover individualmente. Se você quiser que os usuários tenham controle sobre as métricas que seguem, adicione-os como indivíduos.

## Remover seguidores

1. Abra a métrica da qual deseja remover seguidores.
2. Selecione o botão Seguidores.
3. Ao lado do nome do seguidor, selecione Remover.

Os seguidores não serão notificados se forem removidos de uma métrica, portanto, tenha cuidado ao remover grupos de seguidores. Se os usuários de um grupo estiverem recebendo mais resumos do que desejam do Tableau Pulse, eles poderão desativar os resumos de um canal ou diminuir a frequência do resumo ajustando suas preferências. Os usuários também podem desativar alertas de métricas individuais. Para obter mais informações, consulte [Gerenciar o resumo do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_explore_metrics.htm#manage-digest) e [Desativar alertas de uma métrica](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm#turn-off).