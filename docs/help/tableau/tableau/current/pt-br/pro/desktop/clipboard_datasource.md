---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1ae648ba50d670d73dd4cb20e976fba40c1ccc7291f798e5719fc6fb2d03877
title: Criar uma fonte de dados ou adicionar uma nova conexão com os dados da área de transferência
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0716149eb1e9e7dd464ae91ce56792c20208b5fd2db079ed5ffe004a1fdbb278
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar uma fonte de dados ou adicionar uma nova conexão com os dados da área de transferência

Às vezes, você deseja extrair dados de uma fonte externa para análise rápida. Em vez de criar uma fonte de dados inteira e depois se conectar ao Tableau, você pode copiar e colar os dados diretamente na sua pasta de trabalho. O Tableau cria automaticamente uma fonte de dados que você pode começar a analisar.

Quando você cola os dados na página da fonte de dados, o Tableau cria uma nova conexão na fonte de dados existente.

Quando você cola os dados na planilha, o Tableau cria uma nova fonte de dados que você pode começar a analisar. Quando você cola os dados como uma fonte de dados, ela é salva como um arquivo de texto no seu repositório do Tableau, ao salvar a pasta de trabalho.

Você pode copiar e colar dados de diversos aplicativos do Office, inclusive o Microsoft Excel e o Microsoft Word. Também é possível copiar e colar tabelas HTML de páginas da Web. Tabelas copiadas como valores separados por vírgulas ou delimitados por tabulações podem ser coladas no Tableau.

Observação: nem todos os aplicativos usam esses formatos na cópia.

1. Selecione os dados desejados e copie-os na área de transferência.
2. Abra o Tableau Desktop e faça o seguinte:
    
    1. Na página da fonte de dados, selecione Dados > Colar dados como uma conexão ou Colar dados como uma fonte de dados.
        
        ![O menu suspenso Dados mostrando as opções de menu Colar dados como conexão e Colar dados como fonte de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/clipboard_datasource_datasourcepage.png)
    2. Na planilha, selecione Dados > Colar para colar os dados como uma fonte de dados.
        
        ![O menu suspenso Dados mostrando a opção de menu Colar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/clipboard_datasource2.png)
3. Selecione Arquivo > Salvar para salvar a fonte de dados.
    
    Quando você salva a pasta de trabalho, a fonte de dados se torna uma parte da fonte de dados existente ou é adicionada ao seu repositório, dependendo de quais métodos você escolher. Se você colar os dados como uma fonte de dados, ela é salva com a pasta de trabalho, ao salvar como pasta de trabalho em pacote (.twbx).
    
    ![Ícone e caixa de diálogo Dados salvos da área de transferência.](/tableau/current/pt-br/pro/desktop/pt-br/Img/clipboard_datasource6.png)