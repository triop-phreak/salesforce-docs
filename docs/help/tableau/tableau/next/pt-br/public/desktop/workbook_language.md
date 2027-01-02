---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9304064e7255139977b6f0a0381a1a931c2a4d4b78e75b163c29d9a7072a881
title: Idioma e localidade
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88aa85d4d64705a0a210b655559d6eb832e285c12a2aab8b91255636d5dc536a
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Idioma e localidade

Para configurar a formatação de números, selecione Arquivo > Localidade da pasta de trabalho.Por padrão, a localidade é definida como Automática, o que significa que a coincidirá com a localidade de quando a pasta de trabalho for aberta.Isso pode ser útil quando você cria uma pasta de trabalho que será exibida em diferentes idiomas e você deseja que está datas e os números sejam atualizados de forma correspondente.Quando você seleciona uma localidade específica, a pasta de trabalho não muda, independentemente de quem a abriu.

O Tableau verifica o seguinte, na ordem, para determinar a localidade da pasta de trabalho:

1. Localidade da pasta de trabalho (configuração explícita)
2. Localidade do Windows ou idioma do Mac
3. Idioma do Tableau

Se nenhuma das configurações acima for definida, a localidade da pasta de trabalho será o inglês por padrão.

## Classificação por dia da semana

Você deve definir a localidade da pasta de trabalho para que o Tableau possa classificar os dias da semana na ordem cronológica correta.Caso contrário, o Tableau ordena os nomes dos dias por ordem alfabética.Se as localidades forem apropriadas, é possível classificar os dias da semana manualmente.Consulte [Classificar dados em uma visualização](https://help.tableau.com/v0.0/public/desktop/pt-br/sortgroup_sorting_computed_howto.htm).