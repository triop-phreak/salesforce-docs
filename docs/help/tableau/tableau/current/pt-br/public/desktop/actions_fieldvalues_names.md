---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 848b218de5defbe5c649da9b2ec9e1e427464b394de036ee42bece09f0a600fa
title: Uso de valores de campo e filtro em nomes de ação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29e7af101ae145504968a3f4a157159a33a5c9a48028225fd9a75852ff0bc49f
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Uso de valores de campo e filtro em nomes de ação

Além de usar valores de campo, parâmetro e filtro em URLs, você pode usar essas informações como variáveis nos nomes de ação. O nome da ação aparece no menu de contexto quando uma ação é aberta com o uso do menu. O uso de variáveis de campo e filtro no nome é útil para tornar a ação específica à marca selecionada. Em uma exibição que mostra informações do setor imobiliário, você pode nomear uma ação de URL “Mostrar imagem de satélite de <Address>”. Quando você clicar com o botão direito do mouse (clique pressionando a tecla Control no Mac) em uma marca específica, a marca <Address> será substituída pelo valor do local associado a essa marca.

1. Na caixa de diálogo Adicionar ação, comece a digitar o nome da ação.
2. Posicione o cursor onde deseja inserir o valor de campo ou filtro.
3. Clique na seta para a direita da caixa de texto e selecione o campo ou filtro que deseja adicionar como variável. O nome de campo ou filtro é adicionado entre colchetes angulares.
    
    ![Um menu mostra várias opções para uma ação de URL, com “Modo de envio” destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter4.png)
    
    Este é um exemplo final de uma execução de ação em um menu de dica de ferramenta:
    
    ![Uma dica de ferramenta com um hiperlink destacado](/tableau/current/pt-br/public/desktop/pt-br/Img/action_name.png)