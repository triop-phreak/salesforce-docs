---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03053ab2da4e1d2645cc508fdcbaf70c7e48a0c86da4659b6c1ee0e4f94f9e27
title: Visualizar versão do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/version_server_view.md
canonical_url: https://help.tableau.com/current/server/pt-br/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2785639ffb41891084f7f8a8130d23c3e977f71a569f259221b886813ea8c736
description: View the Tableau Server and TSM version numbers.
---
[Pular para o conteúdo principal](#main-content)

# Visualizar versão do servidor

A versão do Tableau Server que você está executando é importante: Ela determina a funcionalidade e os recursos aos quais você tem acesso. A versão também é importante ao atualizar, pois, em alguns casos, a forma como você atualizada depende de qual versão você está atualizando e para qual versão atualizará. Saber a versão é fácil, uma vez que aprende a localizá-la.

- Visualizar a versão no Tableau Server—Todos os usuários do servidor podem ver a versão do Tableau Server no menu de Ajuda, na interface do usuário na Web do servidor.
- Visualizar a versão no Tableau Services Manager (TSM)—Os administradores do TSM podem visualizar as versões do TSM e do Tableau Server na linha de comando (CLI) do TSM.

## Visualizar a versão do servidor a partir da interface do usuário na Web do Tableau Server

- Enquanto conectado ao Tableau Server, clique no ícone de informações (![Ícone Informações.](/tableau/current/pt-br/server/pt-br/Img/icon_info.png)) e Sobre o Tableau Server.
    
    ![Um menu suspenso com opções para Ajuda de pesquisa, Ajuda do servidor, Suporte e Sobre o Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/help_menu.png)
    
    A versão do Tableau Server está listada na caixa de diálogo Sobre o Tableau Server:
    
    ![Uma caixa de diálogo com informações sobre a versão e direitos autorais do Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/about_server_windows.png)

## Visualizar a versão do servidor e a versão do TSM a partir da linha de comando do TSM

1. Abra um prompt de comando como administrador no nó inicial (o nó onde o TSM está instalado).
2. Execute o seguinte comando:
    
    `tsm version`

A saída exibe as versões do Tableau Services Manager (TSM) e do Tableau Server.

Por exemplo:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## Versão curta, versão completa e version\_code

Na maioria dos casos, quando precisar saber o número de versão, é preciso saber a versão “curta”. Esse número de versão é apresentado na caixa de diálogo Sobre o Tableau Server e é formado por três partes: versões principal, reduzida e de manutenção. A versão curta tem este formato: `nnnn.n.n`. Por exemplo: `2018.2.5`.

Uma versão completa inclui os números da versão principal e reduzida, assim como outras informações específicas da criação, e tem o seguinte formato: `nnnnn.nn.nnnn.nnnn`, por exemplo: 20182.18.1214.0751. Ao ver uma referência ao `<version_code>` nesta documentação, significa a versão completa. A referência mais comum a este `version_code`, ou versão completa na documentação, é quando estamos discutindo os locais ou caminhos de instalação para os scripts ou diretórios bin.

O Tableau Server é instalado em uma pasta `\packages`, em locais que incluem a versão completa no nome do caminho. Isso significa que está acessando um local dentro do diretório `\packages`, é necessário incluir a versão completa. Por exemplo, a pasta `\scripts` : Como padrão:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

Por exemplo: `C:\Program Files\Tableau\Tableau Server\packages\scripts.20182.18.1214.0751`

### Localizar o número da versão completa

Esta versão completa também é apresentada na caixa de diálogo Sobre o Tableau Server, entre parênteses:

![Uma caixa de diálogo com o número da versão do Tableau Server, 2018.2.5 (20182.18.1214.0751) e Windows de 64 bits.](/tableau/current/pt-br/server/pt-br/Img/about_server_windows-long.png)