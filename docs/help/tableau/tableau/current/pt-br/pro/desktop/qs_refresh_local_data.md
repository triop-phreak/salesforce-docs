---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e34a279bc7c85f7a0677a94e7bfe943f9a6a55da2d20bbbda62b35e4d383446a
title: Usar o Bridge para manter os dados atualizados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2a01c91dbc7da337e23b863abd3ec552513b098e4c04fefa473bd17300151bd
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Usar o Bridge para manter os dados atualizados

Em fontes de dados ou dados de conexões virtuais que o Tableau Cloud não pode acessar diretamente, você pode usar o Tableau Bridge para manter os dados atualizados. Por exemplo, use o Bridge quando a fonte de dados se conectar aos dados hospedados atrás de um firewall.

**Observação:** se uma fonte de dados se conectar aos dados subjacentes hospedados na nuvem e for acessível na Internet pública, as conexões serão executadas diretamente do Tableau Cloud.

## O que é o Bridge

O Tableau Bridge é um software de cliente que é executado em um computador em sua rede. Ele funciona em conjunto com o Tableau Cloud para manter atualizadas as fontes de dados que se conectam aos dados da rede privada, às quais o Tableau Cloud não pode acessar diretamente. Os dados da rede privada incluem dados locais e dados de nuvem rede privada.

## Como ele funciona?

O Tableau Bridge funciona como um conduíte entre dados da rede privada, como arquivos Excel e dados do SQL Server, e Tableau Cloud. O cliente se comunica com o Tableau Cloud por meio de uma conexão criptografada de saída para permitir a conectividade entre dados por trás de um firewall e do site Tableau Cloud.

![mostra a conectividade entre os dados protegidos por um firewall e o Tableau Cloud](/tableau/current/pt-br/pro/desktop/pt-br/Img/bridge_basic_overview_cloud2_sz.png)

Para obter mais informações sobre como o Bridge se comunica com o Tableau Cloud, consulte [Segurança do Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm).

## Quem pode usá-lo

Embora qualquer usuário autorizado do Tableau Cloud possa usar o Bridge, ele é otimizado para usuários que executam as seguintes funções em uma organização: administradores de site e proprietários da fonte de dados.

**Administradores de site** ou usuários com a função de Administrador de site ou Creator (Criador) de administrador de Site no Tableau Cloud instalam e gerenciam clientes do Bridge. Para obter mais informações, consulte [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm).

**Proprietários de conteúdo** ou usuários com a função Creator (Criador) ou Explorer (Explorador) (pode publicar) no Tableau Cloud, normalmente publicam e gerenciam as próprias fontes de dados. Os proprietários de conteúdo usam o Bridge para coordenar conexões em tempo real e de extração entre o Tableau Cloud e os dados da rede privada.

- Para **conexões em tempo real**, o Bridge é detectado automaticamente como parte do processo de publicação de fonte de dados ou conexão virtual. O suporte para conexões em tempo real é habilitado por meio de pool.
    
    **Mais sobre fontes de dados:** os usuários veem a opção de publicar a fonte de dados com uma conexão ativa durante o processo de publicação. Essa opção está disponível quando as conexões em tempo real são suportadas para bancos de dados relacionais ou em nuvem acessíveis apenas de dentro da rede.
    
    Depois que o usuário publica a fonte de dados, um cliente disponível no pool coordena as consultas em tempo real. Não há mais nada a ser feito.
    
    Para começar, os usuários publicam uma fonte de dados no Tableau Cloud e selecione a opção para manter uma conexão em tempo real. Ou publique uma pasta de trabalho e especifique uma conexão ativa. Para obter mais informações sobre a publicação de fontes de dados, consulte [Publicar uma fonte de dados do Bridge com uma conexão em tempo real](https://help.tableau.com/current/online/pt-br/to_bridge_livequery.htm).
    
    **Observação:** se for publicar uma fonte de dados que se conecta a um banco de dados privado em nuvem, siga essas etapas descritas em [Publicar fontes de dados privadas baseadas em nuvem](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm) para garantir que o Bridge seja usado para coordenar as tarefas de atualização de dados.
- Para **extrair conexões**, os usuários podem configurar agendas de atualização para fontes de dados ou conexões virtuais. Para obter mais informações, consulte [Configurar uma agenda de atualização do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_schedule.htm).
    
    **Observação:** se for publicar uma fonte de dados que se conecta a um banco de dados privado em nuvem, siga essas etapas descritas em [Configurar agendas para fontes de dados baseadas em nuvem privada](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm) para usar agendas de atualização coordenadas pelo Bridge.