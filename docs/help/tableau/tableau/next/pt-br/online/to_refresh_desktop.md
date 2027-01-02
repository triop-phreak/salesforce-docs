---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65b29b38656c7fbefafade89ca92b05c9bedf505fed7aaa8995102b17c50126a
title: Atualizar extrações publicadas de Tableau Desktop
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22ef084ec562603ed247199ff188b44a3b81761fbc5ce153f58ef2474882fc52
description: Refresh published extracts from Tableau Desktop.
---
[Pular para o conteúdo principal](#main-content)

# Atualizar extrações publicadas de Tableau Desktop

É possível enviar atualizações para as extrações publicadas do Tableau Desktop.Esta opção é melhor para a atualização de extrações de dados que você mantém na sua rede local.

1. No Tableau Desktop, conecte-se à fonte de dados publicada no Tableau Cloud ou abra uma pasta de trabalho que se conecte a ela.
    
    Para conectar-se ao servidor, use o endereço **https://online.tableau.com**.
    
    No painel Dados, uma fonte de dados publicada em um servidor do Tableau mostra um ícone do Tableau ao lado de seu nome.
    
    ![Fonte de dados Exemplo - Superloja no servidor.](/tableau/next/pt-br/online/pt-br/Img/DataSourceOnServer.png)
2. Selecione Dados > Servidor de dados do Tableau e escolha uma das seguintes opções:
    
    - Atualizar da fonte
        
        Atualiza a extração (total ou incremental) usando os dados da fonte de dados original.
        
        Esse comando só está disponível para extrações que incluam uma conexão com a fonte de dados original.Se você se conectou diretamente a um arquivo de extração e depois o publicou, a conexão com a fonte de dados original não será incluída.
    - Anexar dados da fonte de dados
        
        Atualiza a extração de outra fonte de dados na pasta de trabalho.
    - Anexar dados do arquivo
        
        Atualiza a extração do conteúdo de um arquivo, se o tipo da fonte de dados original da extração for a mesma fonte de dados baseada em arquivo ou um arquivo de extração.

**Observação:** caso não visualize a opção Servidor de dados no Tableau, sua fonte de dados talvez não seja publicada no Tableau Cloud (neste caso, ele não mostrará o ícone acima).Se você vir a opção Servidor de dados do Tableau, mas os comandos de atualização estiverem indisponíveis, a fonte de dados existirá no servidor, mas não será uma extração.Por exemplo, ela será uma conexão dinâmica com dados hospedados na Internet.

## Consulte também

Tópicos na seção [Extrair dados](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#extracting_data.htm) na Ajuda do Tableau.