---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e49709d2e39c73b6f895545045991b46f7f35404167ce755766040ac4aa3f53
title: Gravação do código de inserção para exibições
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_code.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_code.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a6a7f288bc98c56e0ebd893ccfb3f4f06d823d04e771e98997099de36686ccb
description: O código de incorporação do Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Gravação do código de inserção para exibições

> [!TIP]
> 
> O código de incorporação do Tableau Server 2022.3 e posterior e Tableau Cloud mudou para usar a Embedding API v3. Para obter informações atuais sobre como incorporar uma visualização com a API de incorporação v3, consulte [Incorporação básica](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_basic.html) na [ajuda da Embedding API](https://help.tableau.com/current/api/embedding_api/en-us/index.html). As informações neste tópico são para versões anteriores de incorporação (usando a API JavaScript do Tableau v1 e v2).

Escrevendo código de incorporação para versões anteriores de incorporação

Se estiver escrevendo seu próprio código inserido, você pode adotar uma das duas abordagens:

- **Usar o Tableau JavaScript:** essa é a abordagem preferida. Basta usar o código inserido Compartilhar como o ponto de partida para seu próprio código, adicionando ou editando parâmetros de objeto que controlam a barra de ferramentas, guias, entre outros. Use o código inserido gerado pelo Tableau como o ponto de partida para seu próprio código, adicionando ou editando parâmetros de objeto que controlam a barra de ferramentas, guias, entre outros. O código inserido padrão, que depende de um arquivo do Tableau JavaScript, também é o único meio de controlar a ordem de carregamento de várias exibições inseridas.
- **Especifique a URL de exibição:** insira uma exibição usando um iframe ou uma marca de imagem, onde a origem é a URL obtida ao clicar em Compartilhar em uma exibição e depois em Copiar link. Talvez seja conveniente fazer isso se não for possível usar o JavaScript no seu website. Além disso, pode haver situações em que é permitido especificar somente uma URL.

Quando você insere uma exibição, deve definir uma largura e uma altura correspondente para ela ser exibida. Caso contrário, o navegador cliente arbitrariamente escolherá uma largura e uma altura.

**Observação:** quando precisar especificar o nome do servidor do Tableau Cloud no código inserido (por exemplo, para apontar o local no JavaScript API), use a URL **https://online.tableau.com**.

## Usar o Tableau JavaScript

O código a seguir mostra um exemplo de código inserido gerado ao clicar em Compartilhar em uma exibição publicada. Os caracteres especiais no parâmetro `host_url` são codificados na URL e aqueles nos parâmetros `site_root` e `name` são anotados como referências de caracteres numéricos HTML.

Exemplo do Tableau Server:

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='http%3A%2F%2Fmyserver%2F' /> 
							<param name='site\_root' value=&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
						<param name='toolbar' value='yes' /></object></div>

Exemplo do Tableau Cloud:

<script type='text/javascript' src='https://online.tableau.com/javascripts/api/viz\_v1.js'></script> 
							<div class='tableauPlaceholder' style='width:800; height:600;'> 
							<object class='tableauViz' width='800' height='600' style='display:none;'>
							<param name='host\_url' value='https%3A%2F%2Fonline.tableau.com%2F' /> 
							<param name='site\_root' value='&#47;t&#47;Sales' /> 
							<param name='name' value='MyCoSales&#47;SalesScoreCard&#47;' /> 
							<param name='tabs' value='yes' /> 
							<param name='toolbar' value='yes' />
							</object>
						</div> 

A origem da marca `<script>` é a URL do arquivo JavaScript do Tableau Server e do Tableau Cloud **viz\_v1.js**. O arquivo JavaScript trata da montagem da URL completa da exibição que é mostrada aos usuários. Os parâmetros de objeto `name` e `site_root` são os únicos parâmetros exigidos; todos os outros parâmetros são opcionais.

## Especificar a URL da exibição

Veja um exemplo de inserção da mesma exibição usando um iframe, onde a origem é a URL obtida ao clicar em Compartilhar em uma exibição e depois em Copiar link.

Exemplo do Tableau Server:

<iframe src="http://myserver/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe> 

Exemplo do Tableau Cloud:

<iframe src="https://online.tableau.com/t/Sales/views/MyCoSales/SalesScoreCard
						?:embed=yes&:tabs=yes&:toolbar=yes" width="800" height="600"></iframe>

O parâmetro de URL `embed` é obrigatório e você pode opcionalmente incluir parâmetros que controlam a barra de ferramentas e revertem opções, dentre outros. Também é possível adicionar filtros à URL que controla os dados específicos que mostram quando uma exibição é carregada.

> [!TIP]
> 
> **Dica**: ao usar esse método, adicione o atributo HTML `allowfullscreen="true"` ao elemento de iframe para habilitar o botão Tela inteira na exibição.