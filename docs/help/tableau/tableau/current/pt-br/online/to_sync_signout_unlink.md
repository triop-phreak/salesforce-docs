---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6274fa176d500f8c3b39d6ef370d9b794768f4d856c452df2b8383d2aa14546
title: Interromper a atualização de dados pelo Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0955a334d07b726eaf24fc25a2deae8c689198c85700d0833b030bfb09d37d9f
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Interromper a atualização de dados pelo Bridge

Você pode interromper a atualização de dados com o Tableau Bridge ao executar programações do Bridge.

Se você parar de usar o Bridge, as exibições que dependem de fontes de dados dependentes do Bridge não exibirão mais dados e produzirão páginas em branco.

Os agendamentos do Bridge herdados não oferecem suporte a atualizações para conexões virtuais.

## Alterar o tipo de conexão de uma atualização para usar o Tableau Cloud

Por padrão, o Tableau Cloud usa o Bridge quando uma fonte de dados publicada tem várias conexões de dados. Vários tipos de conexão de dados são fontes de dados que têm pelo menos uma conexão de nuvem pública e uma conexão local. Você pode editar o tipo de conexão de atualizações de extração para agendas de atualização do Bridge para usar o Tableau Cloud em vez do Bridge.

Para alterar o tipo de conexão:

1. Na guia Conexões da fonte de dados, clique em Editar conexão.
    
    ![Uma fonte de dados chamada Indicadores mundiais aparece na lista de conexões de dados.](/tableau/current/pt-br/online/pt-br/Img/bridge_network_edit.png)
2. Para parar de usar Bridge para o tipo de conexão de rede, escolha **Tableau Cloud**. Para usar Bridge para o tipo de conexão, escolha **Rede privada**.
    
    **Observação**: você deve alterar todas as conexões de dados relacionadas à fonte de dados para o mesmo tipo de conexão.
    
    ![A caixa de diálogo Editar conexão de dados permite que você edite uma conexão de dados e escolha entre o Tableau Cloud ou uma rede privada.](/tableau/current/pt-br/online/pt-br/Img/bridge_network_edit_private.png)

## Outros artigos nesta seção