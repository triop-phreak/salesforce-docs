---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 165cc9769e786be15ce376ac912509e869ff08eaec0579e691831517f248ed38
title: Idioma e localidade
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88f57a796865d3eb6accc66be8b8d42c47d6158863a91baef14cc827ca71bf1d
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Idioma e localidade

O Tableau Desktop foi traduzido para diversos idiomas.

Quando você executa o Tableau, ele reconhece a localidade do seu computador e usa o idioma apropriado caso seja compatível.Se você está usando um idioma incompatível, o padrão do aplicativo é o inglês.

## Definir um idioma

Você pode configurar o Tableau para exibir a interface de usuário (menus, mensagens, etc.) selecionando Ajuda > Escolher idioma no menu superior.Após alterar esta configuração, você precisará reiniciar o aplicativo para que as alterações entrem em vigor.Não é necessário alterar essa configuração para toda pasta de trabalho.

![Menu de ajuda para escolher a configuração do idioma.](/tableau/next/pt-br/pro/desktop/pt-br/Img/desktop_help_language_menu.png)

## Definir uma localidade

Para configurar a formatação de números, selecione Arquivo > Localidade da pasta de trabalho.Por padrão, a localidade é definida como Automática, o que significa que a coincidirá com a localidade de quando a pasta de trabalho for aberta.Isso pode ser útil quando você cria uma pasta de trabalho que será exibida em diferentes idiomas e você deseja que está datas e os números sejam atualizados de forma correspondente.Quando você seleciona uma localidade específica, a pasta de trabalho não muda, independentemente de quem a abriu.

O Tableau verifica o seguinte, na ordem, para determinar a localidade da pasta de trabalho:

1. Localidade da pasta de trabalho (configuração explícita)
2. Localidade do Windows ou idioma do Mac
3. Idioma do Tableau

Se nenhuma das configurações acima for definida, a localidade da pasta de trabalho será o inglês por padrão.

## Classificação por dia da semana

Você deve definir a localidade da pasta de trabalho para que o Tableau possa classificar os dias da semana na ordem cronológica correta.Caso contrário, o Tableau ordena os nomes dos dias por ordem alfabética.Se as localidades forem apropriadas, é possível classificar os dias da semana manualmente.Consulte [Classificar dados em uma visualização](https://help.tableau.com/v0.0/pro/desktop/pt-br/sortgroup_sorting_computed_howto.htm).