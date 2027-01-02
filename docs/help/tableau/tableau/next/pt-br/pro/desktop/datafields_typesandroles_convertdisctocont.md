---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53cae392f4c1a704de606d210d9d503ccee042a24395b92b1dfc3d0da49290ee
title: Converter campos entre discretos e contínuos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b45a417fcc011bd56b47e149adcbaf7189288fb0d9b4e41182ef257e80739f3d
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Converter campos entre discretos e contínuos

É possível coverter medidas de discretas em contínuas ou de contínuas em discretas. E é possível converter dimensões de data e outras dimensões numéricas em discretas ou contínuas. Para obter mais informações sobre campos contínuos e discretos, consulte [Dimensões e medidas, azul e verde](https://help.tableau.com/v0.0/pro/desktop/pt-br/datafields_typesandroles.htm).

Você também pode [Converter uma medida em uma dimensão](https://help.tableau.com/v0.0/pro/desktop/pt-br/datafields_typesandroles_convertdimtomeas.htm).

## Converter medidas

É possível coverter medidas de discretas em contínuas ou de contínuas em discretas. Clique no campo e escolha Discreto ou Contínuo. O campo ficará verde quando for contínuo e azul quando for discreto.

Para medidas no painel Dados, clique com o botão direito do mouse no campo e escolha Converter em discreto ou Converter em contínuo. A cor do campo é alterada de acordo.

## Converter campos de data

É possível converter campos de Data entre discretos e contínuos. Datas discretas atuam como rótulos, e datas contínuas terão um eixo semelhante a uma medida.

Clique em qualquer campo de Data na exibição e escolha uma das opções no menu de contexto para alterá-lo de discreto para contínuo ou de contínuo para discreto.

Para converter um campo de Data no painel Dados, e assim determinar o resultado padrão quando você o arrasta para uma exibição, clique com o botão direito do mouse no campo e escolha Converter para discreto ou Converter para contínuo.

## Use a caixa de diálogo Soltar campo

Como um atalho em alguns casos de uso, você pode clicar com o botão direito do mouse e arrastar (Opção arrastar no Mac) um campo do painel Dados para a exibição. Isso abre a caixa de diálogo Soltar campo com vários formatos do campo. As opções disponíveis dependem do tipo de dados do campo que está sendo arrastado. O objetivo principal desta caixa de diálogo é escolher a agregação, mas pode oferecer opções para mudar de uma dimensão para uma medida ou escolher entre contínua e discreta.

![](/tableau/next/pt-br/pro/desktop/pt-br/Img/dropfield_string.png "A caixa de diálogo Soltar campo para uma dimensão de cadeia de caracteres")

Selecione a opção que deseja usar e clique em OK para concluir a ação de arrastar.