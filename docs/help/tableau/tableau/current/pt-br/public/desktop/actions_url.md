---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac854900875dad3de8b46c117d3df956d3d8fcb0ed5ddbc54f94f200ad456e50
title: Ações de URL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_url.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_url.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 666352ce5f5a524981aa58b4d44f3cc31a62815fafcd17f4c32e2c48bb1898d6
description: Configure URL actions to open web pages, files, emails, or other web-based resourcesm from a dashboard.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ações de URL

Uma ação de URL é um hiperlink que aponta para uma página da Web, um arquivo ou outro recurso com base na Web fora do Tableau. Você pode usar as ações de URL para criar um e-mail ou link para obter informações adicionais sobre os dados. Para personalizar links com base em seus dados, você pode inserir automaticamente os valores de campo como parâmetros em URLs.

> [!TIP]
> 
> **Dica:** as ações de URL também podem abrir em um objeto de página da Web em um painel. Consulte [Ações e painéis](https://help.tableau.com/current/pro/desktop/pt-br/actions_dashboards.htm) para saber mais.

![Uma ação de URL é executada em um menu de dica de ferramenta. O link reflete o nome de ação, e não a URL de destino.](/tableau/current/pt-br/public/desktop/pt-br/Img/urlaction_tooltip.png)

Uma ação de URL é executada em um menu de dica de ferramenta. O link reflete o nome de ação, e não a URL de destino.

## Abrir uma página da Web com uma ação de URL

1. Em uma planilha, selecione Planilha > Ações. Em um painel, selecione Painel > Ações.
2. Na caixa de diálogo Ações, clique em Adicionar ação e selecione Ir para a URL.
3. Na caixa de diálogo subsequente, digite um nome para a ação. Para inserir variáveis de campo no nome, clique no menu Inserir à direita da caixa Nome.
    
    **Observação:** dê um nome descritivo à ação, pois o texto do link na dica de ferramenta é o nome da ação, não a URL. Por exemplo, ao se vincular a mais detalhes do produto, um nome apropriado poderia ser “Mostrar mais detalhes”.
4. Use a lista suspensa para selecionar uma planilha de origem ou uma fonte de dados. Se você selecionar uma fonte de dados ou um painel, poderá selecionar as planilhas individuais contidas nela.
    
    ![Um menu para escolher planilhas de origem e selecionar uma ação.](/tableau/current/pt-br/public/desktop/pt-br/Img/urlaction3.png)
5. Selecione como os usuários vão executar a ação.
    
    <table class="table--plain" style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Se você escolher esta opção...</th><th style="text-align: left;">A ação será executada quando o usuário...</th></tr><tr><td><span class="uicontrol">Focalizar</span></td><td>Passar o mouse sobre uma marca na exibição. Esta opção é ideal para ações de destaque em um painel.</td></tr><tr><td><span class="uicontrol">Selecionar</span></td><td>Clicar em uma marca na exibição. Esta opção é ideal para todos os tipos de ações.</td></tr><tr><td><span class="uicontrol">Menu</span></td><td>Clicar com o botão direito do mouse (clicar pressionando a tecla Control, no Mac) em uma marca selecionada na exibição, em seguida, clicar em uma opção em uma dica de ferramenta (menu). Essa opção é ideal principalmente para ações de URL.</td></tr></tbody></table>
6. Para a URL de destino, especifique onde o link será aberto:
    - **Nova guia se não existir nenhum objeto de página da Web** - garante que a URL seja aberta em um navegador nas planilhas que não tenham objetos de página da Web. Essa é uma boa opção quando as Planilhas de origem são definidas como Todas ou uma fonte de dados.
    - **Nova guia do navegador** - abre no navegador padrão.
    - **Objeto de página da Web** - (disponível apenas para painéis com objetos de página da Web) é aberto no objeto de página da web selecionado.
    
    ![Três botões de opção para destino de URL: nova guia se não existir nenhum objeto de página da Web, nova guia do navegador e objeto de página da Web. Abaixo da opção de objeto de página da Web há uma caixa suspensa para selecioná-lo](/tableau/current/pt-br/public/desktop/pt-br/Img/urlaction-webpageobject.jpg)
    
    **Observação**: para opções de Nova guia, na primeira vez que a ação é executada, ela abre uma nova guia. Depois disso, a ação será aberta na mesma guia em vez de abrir outras adicionais.
7. Insira uma URL
    
    - A URL deve começar com um dos seguintes prefixos: `http`, `https`, `ftp`, `mailto`, `news`, `gopher`, `tsc`, `tsl`, `sms` ou `tel`
    
    **Observação**: se nenhum prefixo for inserido, `http://` é anexado automaticamente ao início e a ação de URL funcionará no Tableau Desktop. No entanto, se uma ação de URL sem prefixo for publicada no Tableau Server ou Tableau Cloud, ela falhará no navegador. Sempre forneça uma URL totalmente qualificada para ações se o painel for publicado.
    
    **Observação**: só é possível especificar um endereço ftp se um painel não contiver um objeto da Web. Se um objeto da Web existir, o endereço ftp não será carregado.
    
    - O Tableau Desktop também oferece suporte a caminhos locais como `C:\Example folder\example.txt`, bem como ações de URL de arquivo.
    - Para inserir os valores de campo e filtro como valores dinâmicos na URL, clique no menu Inserir à direita da caixa URL. Esteja ciente de que quaisquer campos referenciados devem ser usados na exibição. Para obter detalhes, consulte [Uso de valores de campo e filtro em URLs](#Using).
    
    ![Um formulário para adicionar uma ação de URL com um exemplo de hiperlink.](/tableau/current/pt-br/public/desktop/pt-br/Img/urlaction5.png)
    
    Abaixo da URL inserida, há um exemplo com hiperlink em que você pode clicar para testar.
8. (Opcional) Na seção Valores de dados, selecione qualquer uma das seguintes opções:
    - **Valores de dados criptografados que URLs não aceitam** - selecione esta opção se seus dados contiverem valores que usam caracteres não permitidos pelo navegador em uma URL. Por exemplo, se um de seus valores de dados contiver um E comercial, como “Vendas e finanças”, o E comercial deve ser convertido em caracteres que seu navegador entenda.
    - **Permitir vários valores via parâmetros de URL** - selecione esta opção caso esteja se vinculando a uma página da Web que receba listas de valores por meio de parâmetros da URL. Por exemplo, digamos que você selecione vários produtos em uma exibição e deseja ver os detalhes de cada produto hospedado em uma página da Web. Se o servidor puder carregar detalhes de vários produtos com base em uma lista de identificadores (ID ou nome do produto), será possível usar o recurso de multiseleção para enviar a lista de identificadores como parâmetros.
        
        Ao permitir vários valores, é necessário definir o caractere de escape do delimitador, que é o caractere que separa cada item na lista (por exemplo, uma vírgula). Também deve definir o Escape do delimitador, que é usado quando o caractere delimitador é utilizado em um valor de dados.

## Criar um e-mail com uma ação de URL

1. Em uma planilha, selecione Planilha > Ações. Em um painel, selecione Painel > Ações.
2. Na caixa de diálogo Ações, clique em **Adicionar ação** e selecione **Ir para a URL**.
3. Na lista suspensa Planilhas de origem, selecione a planilha que contém o campo com os endereços de e-mail para os quais deseja enviar.
4. Na caixa URL, faça o seguinte:
    
    - Digite **mailto:** e clique no menu Inserir à direita para selecionar o campo de dados que contém os endereços de e-mail.
    - Digite **?subject=** e insira um texto na linha de Assunto.
    - Digite **&body=** e clique no menu Inserir à direita para selecionar os campos de informações que deseja incluir no corpo do e-mail.
    
    No exemplo abaixo, o campo “E-mail” contém os endereços de e-mail, o assunto é “Informações sobre a cidade” e o texto do corpo de e-mail consiste nos dados da Cidade e do Estado associadas ao endereço de e-mail.
    
    ![ ](/tableau/current/pt-br/public/desktop/pt-br/Img/UsingActionEmail_BodyText.png):
5. (Opcional) Exiba os dados da sua pasta de trabalho no corpo do e-mail como uma lista vertical, em vez de uma lista horizontal. Por exemplo, suponha que você tenha uma lista horizontal de cidades, como Chicago, Paris, Barcelona, que gostaria de exibir verticalmente, desta maneira:
    
    Chicago  
    Paris  
    Barcelona
    
    Para tornar a lista vertical, na seção Valores de dados, faça o seguinte:
    
    - Desmarque **Codificar valores de dados que URLs não aceitam**
    - Selecione **Permitir vários valores por meio de parâmetros de URL**.
    - Digite **% 0a** na caixa de texto **Delimitador de valor** para adicionar quebras de linha entre cada item da lista. (Esses são os caracteres criptografados de URL para uma quebra de linha.)

## Uso de valores de campo e filtro em URLs

Quando os usuários acionam as ações de URL em marcas selecionadas, o Tableau pode enviar valores de campo, filtro e parâmetro como variáveis na URL. Por exemplo, se uma ação de URL se vincular a um site de mapeamento, você poderá inserir o campo de endereço para abrir automaticamente o endereço selecionado no site.

1. Na caixa de diálogo Editar ação de URL, comece a digitar a URL do link.
2. Posicione o cursor onde deseja inserir um valor de campo, parâmetro ou filtro.
3. Clique no menu Inserir à direita da caixa de texto e selecione o campo, parâmetro ou filtro que deseja inserir. A variável aparece dentro de suportes angulares. Você pode continuar adicionando quantas variáveis precisar.
    
    **Observação:** todos os campos referenciados devem ser usados na exibição. Caso contrário, o link não será exibido na visualização, mesmo que funcione quando você clicar em Testar link.
    
    ![Uma janela com campos para adicionar uma nova ação de URL.](/tableau/current/pt-br/public/desktop/pt-br/Img/parameter1.png)

### Inclusão de campos agregados

A lista de campos disponíveis inclui somente campos não agregados. Para usar valores de campo agregados como parâmetros de link, primeiro crie um campo calculado relacionado e adicione esse campo à exibição. (Se você não precisar do campo calculado na visualização, arraste-o para Detalhe no cartão Marcas.)

### Inserção de valores de parâmetro

Ao inserir valores de parâmetros, as ações de URL enviam o valor Exibir como por padrão. Para enviar o valor real, adicione os caracteres `~na` após o nome do parâmetro.

Por exemplo, digamos que você tenha um parâmetro que inclua endereços IP, com cadeias de caracteres Valor real, como 10.1.1.195, e cadeias de caracteres Exibir como usando valores mais amigáveis, como `Computer A (10.1.1.195)`. Para enviar o valor real, você revisaria o parâmetro na URL para ter esta aparência: `http://<IPAddress~na>/page.htm`.