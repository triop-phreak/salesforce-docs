---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 199e0e0b77e671fdb8532d61c9d6a3879760949fd4924309a65cf51a6c38b70a
title: Adicionar dados a extrações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 010dc31be4183f96cf78eeff079e7e434319b488b957f6c6f29285f56a2d73bb
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar dados a extrações

Existem duas maneiras de adicionar novos dados a uma extração: de um arquivo ou de uma fonte de dados. Porém, para adicionar novos dados, é necessário primeiro conectar aos dados e criar uma nova fonte de dados, além disso, as colunas no arquivo ou na fonte de dados devem corresponder às colunas na extração.

## Adicionar dados de um arquivo

É possível adicionar novos dados a uma extração de uma fonte de dados com base em arquivo. Use esta opção quando o tipo de arquivo da extração é o mesmo tipo de arquivo dos dados que deseja adicionar. como alternativa, é possível adicionar dados a partir de um arquivo de extração (.hyper). Por exemplo, você talvez tenha arquivos de texto gerados para uma tarefa realizada diariamente. Para adicionar as informações do dia à extração, cuja fonte de dados original também é um arquivo de texto, use o comando Adicionar dados do arquivo.

1. No menu Dados, selecione uma fonte de dados e clique em **Extrair** > Adicionar dados do arquivo.
2. Procure e selecione o arquivo que tem os novos dados.
    
    **Observação:** Por padrão, o formato de arquivo da fonte de dados original da extração é usado. Para adicionar dados de uma extração do Tableau, clique na lista suspensa de formatos de arquivo e selecione **Extrações Hyper (\*.hyper)**.
3. Ao terminar, clique em OK.

## Adicionar dados de uma fonte de dados

Também é possível adicionar novos dados a uma extração de outra fonte de dados que já está aberta na pasta de trabalho. Use esta opção quando os dados da fonte de dados que deseja adicionar corresponderem à fonte de dados de extração, antes de ela ser extraída. Por exemplo, você criou uma extração de um banco de dados SQL Server que tem os últimos dez anos de dados. No entanto, a versão mantida dos dados é armazenada em um banco de dados SQL Server diferente. É possível adicionar novos dados à extração usando o comando Adicionar dados da fonte de dados.

**Observação:** Uniões ou SQL personalizado devem ser especificados na fonte de dados antes da adição dos dados à extração.

1. No menu Dados, selecione uma fonte de dados e clique em Extrair > Adicionar dados da fonte de dados.
2. Na caixa de diálogo, selecione a fonte de dados que você deseja adicionar.
3. Ao terminar, clique em OK.

O uso dessa opção adicionará novas linhas à extração. Para ver um resumo do número de linhas adicionadas, selecione uma fonte de dados no menu Dados e selecione Extrair > Histórico.

**Observação:** ao atualizar essa extração, os dados serão substituídos pelos dados originais.