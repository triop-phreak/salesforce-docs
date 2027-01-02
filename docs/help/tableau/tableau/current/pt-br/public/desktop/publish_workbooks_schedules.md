---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aecbfa9740657d10c06ec9be808fcc7f1dca05b433dfae4fe2be78a7b2fabfe8
title: Agendar atualizações de extração ao publicar uma pasta de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c06df5258a272e3066e521aa2179c05378ecaed62abd54b0d91d8de2fc9dc785
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Agendar atualizações de extração ao publicar uma pasta de trabalho

Ao publicar pastas de trabalho que se conectam a extrações, você pode configurar uma agenda de atualizações para essas extrações, de modo que as exibições nessas pastas de trabalho estejam sempre atualizadas.

As formas disponíveis para configurar e gerenciar as agendas de atualização da extração vão depender do local da publicação e do tipo de dados originais.

- Ao publicar no **Tableau Server**, a agenda entra em execução e é gerenciada no servidor.
- Ao publicar no **Tableau Cloud**:
    
    - Se as extrações forem de dados em nuvem (por exemplo, Google Analytics ou Salesforce), as agendas serão executadas e gerenciadas no Tableau Cloud.
    - Se as extrações forem de dados do conector de dados da Web (WDC) ou locais, configure e gerencie agendas de atualização com o Tableau Bridge.

**Observação:** em muitas organizações um gerente ou administrador de conteúdo do servidor gerencia todas as agendas de atualização. Recomendamos que, antes de publicar, você descubra com o administrador se ele tem as diretrizes para essas agendas.

## Configurar uma agenda conforme o conteúdo é publicado

Durante o processo de publicação, após clicar no botão Publicar, as opções de agendamento adequadas para seus tipos de dados e destino da publicação serão exibidas.

Se estiver publicando uma fonte de dados com várias conexões, será necessário definir uma agenda de atualização para cada conexão da extração na fonte de dados.

Para usar agendas de atualização com conexões para um banco de dados que exige logon, você deve armazenar (inserir) as credenciais de um usuário do banco de dados com a conexão. Para obter mais informações, consulte [Definir credenciais para o acesso aos dados publicados](https://help.tableau.com/current/public/desktop/pt-br/publishing_sharing_authentication.htm).

**Publicar e atualizar no Tableau Cloud** 

Para as sutilezas em relação à atualização de cada tipo de dados publicados no Tableau Cloud, consulte [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/help.htm#to_keep_data_fresh.htm). Aqui estão exemplos do que você precisa saber:

- Se a sua pasta de trabalho se conectar a dados em nuvem, adicione o Tableau Cloud à sua lista autorizada de provedores de dados em nuvem (lista autorizada). O intervalo de endereços IP para a localização do seu site está listado em [Autorizar acesso a dados publicados no Tableau Cloud](https://help.tableau.com/current/public/desktop/pt-br/publish_tableau_online_ip_authorization.htm).
- O Tableau Bridge será iniciado durante o processo de publicação se a fonte de dados ou a pasta de trabalho conectar-se a dados locais.
    
    O Tableau Bridge aceita a autorização de banco de dados padrão e não pode atualizar dados aos quais você se conecta por meio de OAuth. Para saber mais, consulte [Usar o Tableau Bridge para expandir opções de atualização de dados](https://help.tableau.com/current/online/pt-br/help.htm#to_sync_local_data.htm).
- Quando você publicar uma fonte de dados de várias conexões no Tableau Cloud e uma conexão precisar do Tableau Bridge, use o Bridge para atualizar _todas_ as conexões na fonte de dados.
    
    Por exemplo, digamos que você publique uma fonte de dados com uma conexão de extração com dados MySQL hospedados na nuvem e uma conexão em tempo real a um banco de dados local do SQL Server. Embora o Tableau Cloud aceite a atualização de dados MySQL hospedados, nesse caso, você deve usar o cliente Bridge para manter as conexões do SQL Server e MySQL atualizadas.
    
    Para obter informações sobre como usar conexões de extrações e em tempo real em uma fonte de dados, consulte [Sobre o trabalho com fontes de dados de várias conexões](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.html%23aboutmulticonnection).

### Atualização de extrações de conectores de dados da Web

Ao publicar uma pasta de trabalho com uma fonte de dados do conector de dados da Web (WDC), é necessário _importar_ o conector de dados da Web para o Tableau Server antes de configurar uma agenda de atualização. Isso é possível apenas no Tableau Server. Para obter mais informações, consulte [Conectores de dados da Web no Tableau Server](https://help.tableau.com/current/server/pt-br/help.htm#datasource_wdc.htm#refreshing_extracts) na Ajuda do Tableau Server.

Para obter informações sobre como atualizar as fontes de dados do conector de dados da Web publicadas no Tableau Cloud, consulte [Usar o Tableau Bridge para expandir opções de atualização de dados](https://help.tableau.com/current/online/pt-br/help.htm#to_sync_local_data.htm) na Ajuda do Tableau Cloud.