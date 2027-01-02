---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11dece1d275d46a6ea8237150c8ac6e60e068e282316b47ff6c6435c90214b7b
title: Link para um PNG, PDF ou CSV de uma exibição
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b599f89816c3228282e63ee220f07e311b11cf1fa4d6fe4ba21de2a0e28a1b3
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Link para um PNG, PDF ou CSV de uma exibição

**Observação:** para baixar para esses formatos em vez de vinculá-los, consulte [Baixar exibições e pastas de trabalho](https://help.tableau.com/v0.0/pro/desktop/pt-br/export.htm). Ou, se você estiver usando o Tableau Desktop, consulte [Exportar exibições](https://help.tableau.com/v0.0/pro/desktop/pt-br/save_export_image.htm) e [Exportar dados](https://help.tableau.com/v0.0/pro/desktop/pt-br/save_export_data.htm).

Se quiser trabalhar com um site ou um aplicativo não compatível com [exibições inseridas e interativas do Tableau](https://help.tableau.com/v0.0/pro/desktop/pt-br/embed.htm), é possível fazer um link para versões em PNG ou PDF.

Se estiver familiarizado com o script, também é possível usar os links para converter várias exibições em PNGs, PDFs e até mesmo CSVs automaticamente. Os arquivos resultantes podem ser compartilhados com pessoas que não possuem contas do Tableau Cloud ou do Tableau Server, incorporados a apresentações ou arquivados para consultas futuras.

Ao fazer um link para qualquer um desses formatos, eles sempre carregam o dado mais atual disponível no servidor. Saiba, porém, que os CSVs de painéis fazem link apenas com uma planilha—aquela cujo título aparece primeiro em ordem alfabética.

1. Com a ajuda de um proprietário de conteúdo do Tableau ou administrador de site, certifique-se de que seu público possui [permissão para acessar o conteúdo](https://help.tableau.com/current/online/pt-br/permissions.htm). (Se estiver usando um script para processar diversos arquivos, apenas você precisa de acesso.)
    - Em links para arquivos PNG e PDF, os usuários precisão da permissão Baixar imagem/PDF.
    - Em links para CSVs, os usuários precisam da permissão Baixar dados de resumo.
2. Substitua o final de uma URL de navegação da exibição com a extensão de arquivo adequada.
    
    Por exemplo, altere `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` para `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Se quiser filtrar uma exibição, adicione um ponto de interrogação, seguido pelos [parâmetros da URL](https://help.tableau.com/v0.0/pro/desktop/pt-br/embed_structure.htm#Adding) que refletem a estrutura de dados da exibição.
    
    Por exemplo, altere `http://<servername>/#/views/<workbook>/sheet.png` para `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`