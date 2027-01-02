---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03fa931d26374af8d0a9d39c09f8c1ab40bc7d3159e836533d587072e3070856
title: Pastas de trabalho em pacote
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/save_savework_packagedworkbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/save_savework_packagedworkbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08b0a1b8a5bcb0a129f4cd2c32f2d127211b8cee37c4e7ff6880e6be7b39427a
description: Create or unpackage packaged workbooks (.twbx) in Tableau Desktop.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Pastas de trabalho em pacote

As pastas de trabalho geralmente fazem referência a recursos externos. Por exemplo, as pastas de trabalho podem fazer referência a imagens de fundo ou fontes de dados de arquivo locais, como arquivos do Excel, do Access e de extração do Tableau (.hyper).

Quando você salva uma pasta de trabalho, os links para esses recursos também são salvos. Na próxima vez em que você abre a pasta de trabalho, as exibições são atualizadas automaticamente com as alterações que podem ter ocorrido nos dados e nas imagens. Na maioria das vezes, você desejará salvar a pasta de trabalho dessa maneira. Mas se você planeja compartilhar a pasta de trabalho com alguém que não tem acesso a recursos referenciados ou ao Tableau Server, você pode querer salvar uma pasta de trabalho em pacote.

As pastas de trabalho em pacote contêm a pasta de trabalho junto com uma cópia das fontes de dados de arquivo locais e imagens de fundo. A pasta de trabalho não é mais vinculada às fontes de dados e imagens originais. Essas pastas de trabalho são salvas com uma extensão de arquivo .twbx. Outros usuários podem abrir a pasta de trabalho em pacote usando o Tableau Desktop ou o Tableau Reader.

**Observação:** o conteúdo do arquivo .twbx é armazenado em texto simples. Todos os dados, incluindo valores de filtro que podem fornecer pistas semânticas para os dados, poderão ser lidos por qualquer pessoa que abrir o arquivo.

## Criar um .twbx com fontes de dados baseadas em arquivo

1. Selecione Arquivo > Salvar como.
2. Especifique um nome de arquivo para a pasta de trabalho em pacote na caixa de diálogo Salvar como.
3. Selecione Pastas de trabalho em pacote do Tableau na lista suspensa Salvar como tipo.
    
    ![Salve o arquivo como uma pasta de trabalho em pacote do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/save_packaged3.png)
4. Clique em Salvar.

O local padrão é a pasta Pastas de trabalho do repositório do Tableau. No entanto, você pode salvar pastas de trabalho em pacote em qualquer diretório de sua preferência.

Os seguintes arquivos são incluídos nas pastas de trabalho em pacote:

- Imagens de fundo
- Codificação geográfica personalizada
- Formas personalizadas
- Arquivo de cubo local
- Arquivos do Microsoft Access
- Arquivos do Microsoft Excel
- Arquivos de extrações do Tableau (.hyper)
- Arquivos de texto (.csv, .txt etc.)

Se você for compartilhar pastas de trabalho em pacote que contenham fontes de dados do Microsoft Excel ou Access 2007, as pessoas que abrirem a pasta de trabalho deverão ter o Microsoft Excel e o Access 2007 ou o Office 2007 Data Connectivity Components instalados em seus computadores. Os componentes de conectividade de dados estão disponíveis na página [Drivers do Tableau](http://www.tableau.com/pt-br/drivers) do Tableau.

## Criar um .twbx com fontes de dados não baseadas em arquivos

Se a pasta de trabalho contiver conexões para fontes de dados empresariais ou outras fontes de dados não baseadas em arquivos, por exemplo, como Microsoft SQL, Oracle ou MySQL, os dados deverão ser extraídos das fontes de dados para que eles sejam incluídos em uma pasta de trabalho em pacote (.twbx).

1. Na pasta de trabalho, clique com o botão direito na fonte de dados no painel Dados e escolha Extrair dados.
    
    ![Menu com opção para extrair dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_ExtractData.png)
2. Na caixa de diálogo Extrair dados, clique no botão Extrair para extrair todos os dados da fonte de dados.
    
    ![Caixa de diálogo Extrair dados com opções para especificar configurações de armazenamento e extração de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/extract1.png)
    
    Depois que a extração for concluída, o ícone da fonte de dados mudará para indicar que uma extração está ativa para esta fonte de dados. Em vez de um único cilindro, haverá dois cilindros conectados por uma seta.
    
    ![Ícone de Atualização de extração em um painel de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_ExtractIcon.png)
3. **Opcional:** Repita as etapas acima para cada fonte de dados na pasta de trabalho.
4. Selecione Arquivo > Salvar como.
5. No menu suspenso Salvar como tipo, selecione Pasta de trabalho em pacote do Tableau (\*.twbx).
    
    ![Salve o arquivo como uma pasta de trabalho em pacote do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/save_packaged3.png)
    
    Depois que as extrações tiverem sido criadas para todas as fontes de dados não baseadas em arquivo e a pasta de trabalho em pacote tiver sido salva, você poderá enviar sua pasta de trabalho.

## Criar um .twbx com fontes de dados do Tableau Server

Se a pasta de trabalho contiver conexões para uma fonte de dados do Tableau Server, você deverá baixar uma cópia local da fonte de dados do Tableau Server, fazer uma extração dela e substituir a conexão com a cópia local para que ela seja incluída em uma pasta de trabalho em pacote (.twbx).

1. Na pasta de trabalho, clique com o botão direito na fonte de dados publicada no painel Dados e selecione Criar cópia local.
    
    ![Um menu com a opção "Criar cópia local" selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_localcopy.png)
    
    Uma cópia da fonte de dados é publicada adicionada ao painel Dados.
2. Clique com o botão direito na cópia local e selecione Extrair dados.  
    **Observação:** se a cópia local for uma extração publicada, você pode ignorar essa etapa.
    
    ![Menu com opção para extrair dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_ExtractData.png)
3. Na caixa de diálogo Extrair dados, clique no botão Extrair para extrair todos os dados da fonte de dados. Criar uma extração da fonte de dados permite que a pessoa com a qual você está compartilhando a pasta de trabalho tenha acesso a uma cópia da fonte de dados.
    
    ![Caixa de diálogo Extrair dados com opções para especificar configurações de armazenamento e extração de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/extract1.png)
4. No painel Dados, clique com o botão direito na fonte de dados publicada e selecione Substituir fonte de dados.
    
    ![Um menu suspenso com o cursor posicionado sobre "Substituir fonte de dados...".](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_replacedatasource.png)
5. Verifique se a fonte de dados publicada será substituída pela fonte de dados local e clique em OK.
    
    ![Uma caixa de diálogo do sistema para substituir uma fonte de dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_replacedialogbox.png)
6. Clique com o botão direito na fonte de dados publicada e clique em Fechar.
7. Selecione Arquivo > Salvar como.
8. No menu suspenso Salvar como tipo, selecione Pasta de trabalho em pacote do Tableau (\*.twbx).
    
    ![Opção para salvar a pasta de trabalho como uma pasta de trabalho em pacote do Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/SendingPackagedWorkbook_Twbx1.png)
    
    Depois que a cópia local e a extração da cópia local tiver sido criada e a pasta de trabalho em pacote tiver sido salva, você poderá enviar sua pasta de trabalho.

## Desempacotar um .twbx

As pastas de trabalho em pacote podem ser desempacotadas.

Em um computador Windows ou macOS, renomeie o arquivo com uma extensão .zip (por exemplo, de myfile.twbx para myfile.zip) e clique duas vezes nele.

Ao desempacotar uma pasta de trabalho, você obterá um arquivo de pasta de trabalho regular (.twb), juntamente com uma pasta que contém as fontes de dados e imagens que foram empacotadas com a pasta de trabalho.