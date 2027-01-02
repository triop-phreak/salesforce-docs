---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3374219079591f6d41949ff20aea31a0d0a8cc3322d4bd56f7a63690683d2ec
title: Atualização de extrações no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f50c9e3ad1dacfe85e0fd285e3652a8ba544a3bc0f8968af455d50482463b9c8
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Atualizar fontes de dados do servidor que usam extrações

As seguintes opções estão disponíveis para atualizar fontes de dados de extração publicadas no Tableau Server ou no Tableau Cloud:

- **Opção 1:** adicionar a fonte de dados ou uma pasta de trabalho que se conecta a ela a uma agenda de atualização no Tableau Server ou no Tableau Cloud (somente fontes de dados com base em nuvem).
- **Opção 2:** atualizar a fonte de dados no Tableau Desktop e republicá-la.
- **Opção 3:** fazer acréscimos ou atualizações à fonte de dados no Tableau Server ou no Tableau Cloud com o Tableau Desktop, sem precisar adicionar ou atualizar a extração no Tableau Desktop.

O restante deste tópico descreve a opção 3.

## Atualizar extrações do Tableau Server ou Tableau Cloud no Tableau Desktop

Antes de tentar atualizar uma fonte de dados de extração no Tableau Server ou no Tableau Cloud, certifique-se antes que o Tableau Desktop está conectado a uma fonte de dados publicada. É possível verificar se o Tableau Desktop está conectado a uma fonte de dados publicada pelo ícone do Tableau Server ao lado do nome da fonte de dados no painel Dados:

![Fonte de dados Exemplo - Superloja no servidor.](/tableau/current/pt-br/pro/desktop/pt-br/Img/DataSourceOnServer.png)

Para atualizar a fonte de dados publicada, faça o seguinte:

1. No Tableau Desktop, clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) na fonte de dados no painel Dados
2. Selecione Servidor de dados do Tableau e escolha uma das seguintes opções:

- Editar o servidor e o caminho do site
    
    Se você alterou a localização da fonte de dados no Tableau Server ou Tableau Cloud, escolha essa opção para apontar o Tableau Desktop para o local novo e correto.
- Atualizar da fonte
    
    Atualiza a extração (total ou incremental) usando os dados originais.
    
    Esse comando só está disponível para extrações que incluam uma conexão com os dados originais. Caso tenha se conectado diretamente a um arquivo de extração (.hyper) e, em seguida, o publicou, a conexão com os dados originais não será incluída e, portanto, essa opção está indisponível.
- Anexar da fonte de dados
    
    Atualiza a extração de outra fonte de dados aberta (e compatível). Caso tenha se conectado diretamente a um arquivo de extração (.hyper) e, em seguida, o publicou, a conexão com os dados originais não será incluída e, portanto, essa opção está indisponível.

**Observação:** se você vir a opção Servidor de dados do Tableau, mas os comandos no submenu estiverem indisponíveis, significa que a fonte de dados existe no servidor, mas não é uma extração.

Também é possível atualizar uma extração no Tableau Server usando um utilitário de linha de comando. Para obter mais informações, consulte [Utilitário de linha de comando da Extração de dados do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/extracting_TDE.htm).