---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05424f2e0b37f8bfa8b33153ef9725ae38c91df9e01562066f975a5b1e2698ac
title: Tornar as pastas de trabalho compatíveis com versões antigas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd78f1f28062959f7388f83a21f89e8d40d508224375871cfe850a0e5b7c0447
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Tornar as pastas de trabalho compatíveis com versões antigas

Faça o downgrade de pastas de trabalho para compartilhá-las com pessoas que usam versões mais antigas dos produtos Tableau.

**Importante:** ao fazer o downgrade para uma versão antiga, todos os recursos ou funcionalidades que não estiverem disponíveis nessa versão serão removidos para fins de compatibilidade.Além disso, quaisquer campos calculados criados na versão mais recente e que use funções indisponíveis na versão mais antiga terão que ser corrigidos manualmente ou removidos após o downgrade.

## Exportar para uma versão anterior do Tableau Desktop

1. No Tableau Desktop, selecione Arquivo > Exportar como versão e, em seguida, a versão para a qual será feita o downgrade.(A versão mais recente para a qual pode exportar é o Tableau Desktop 10.5.)

![Menu suspenso Exportar como versão com as versões de exportação disponíveis mostradas](/tableau/current/pt-br/pro/desktop/pt-br/Img/export_as.png)

3. Salve a pasta de trabalho no Meu repositório do Tableau ou em uma pasta selecionada.

## Fazer downgrade de uma pasta de trabalho ao publicar no Tableau Server

Caso esteja utilizando uma versão mais recente do Tableau Desktop com uma versão mais antiga do Tableau Server, é possível fazer o downgrade para a versão do Tableau Server mais antiga ao selecionar Servidor > Publicar pasta de trabalho.Uma mensagem de aviso aparece indicando que a pasta de trabalho passará por downgrade quando publicada:

![Diálogo Publicar pasta de trabalho no Tableau Server com aviso: "O servidor está executando uma versão mais antiga do que a sua cópia do Tableau Desktop.A pasta de trabalho sofrerá downgrade e poderá perder algumas funcionalidades.Todas as fontes de dados devem ser incorporadas na pasta de trabalho. "](/tableau/current/pt-br/pro/desktop/pt-br/Img/downgrade_workbook.png)

Se, posteriormente, você abrir a pasta de trabalho com downgrade na versão mais recente do Tableau Desktop, verá uma mensagem como a mostrada abaixo.Talvez seja necessário adicionar novamente os recursos que foram removidos no processo de downgrade da pasta de trabalho.

![Mensagem de aviso: a pasta de trabalho será atualizada da versão 10.3 para a versão 10.4 quando for salva.O arquivo atualizado não pode ser lido por versões anteriores do aplicativo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/downgrade_workbook_upgrade.png)

**Observação:** as fontes de dados não são colocadas em processo de downgrade durante a publicação.

## Baixar uma versão antiga do Tableau Cloud ou do Tableau Server

Se estiver usando o Tableau Cloud ou o Tableau Server, é possível baixar uma pasta de trabalho para ser aberta em uma versão anterior do Tableau Desktop.

1. Para identificar qual versão do Tableau Desktop você está usando, selecione Ajuda > Sobre o Tableau no menu superior.
    
    ![Menu Ajuda do Tableau Desktop com Sobre o Tableau selecionado](/tableau/current/pt-br/pro/desktop/pt-br/Img/Desktop_AboutTableau.png)
2. No Tableau Server ou no Tableau Cloud, abra a exibição que deseja baixar.
3. Clique no botão **Baixar** e em **Pasta de trabalho do Tableau**.
4. Selecione a versão para a qual deseja exportar.(A versão mais recente que você pode baixar é o Tableau Desktop 10.5.)

Para obter mais informações, consulte [Baixar exibições e pastas de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/export.htm).

## Recursos de compatibilidade adicionais

No Guia de Implantação do Tableau, confira [Tornar pastas de trabalho compatíveis entre versões](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_compatibility.htm) para saber mais sobre como diferentes versões dos produtos Tableau interagem.