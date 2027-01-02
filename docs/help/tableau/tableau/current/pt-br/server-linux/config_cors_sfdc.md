---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20ef7f15545363d103ae7bbc3ff651b75175fedf8145345f92296ab04b5e0d40
title: Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b732a4d87a170978d7e60eb4dcff253c554f4a50db935168430e4f164f28a3a0
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Server

Na versão 2021.1.0, foi adicionada a capacidade de integrar as previsões do Einstein Discovery no Tableau Dashboards. Você pode fazer isso usando extensões de painel do Einstein Discovery. Um pré-requisito para isso é configurar o compartilhamento de recursos entre origens (CORS) na organização Salesforce que hospeda o Tableau CRM e inclui o modelo e as previsões que serão usadas.

Este procedimento explica como um administrador em uma organização Salesforce.com faria essa configuração. Você pode encontrar mais informações sobre o CORS na documentação do Salesforce, [Configurar a lista de permissão do Salesforce CORS](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configurar o CORS para Einstein Discovery.

**Observação:**este procedimento documenta o processo no Salesforce Lightning. Se você estiver usando a interface tradicional, a navegação poderá ser diferente, mas a configuração será a mesma.

1. Entre usando sua conta de desenvolvedor de Salesforce.com, clique no nome do usuário no canto superior direito e selecione Configuração.
    
    ![Um ícone de engrenagem com uma dica de ferramenta que diz Configuração.](/tableau/current/pt-br/server-linux/pt-br/Img/config_oauth_einstein_cxapp_setup.png)
2. Na coluna de navegação à esquerda, procure por "cors" e selecione CORS.
    
    ![Campo de pesquisa com CORS inserido como termo de pesquisa e o resultado da pesquisa CORS exibido.](/tableau/current/pt-br/server-linux/pt-br/Img/config_cors_einstein_search.png)
3. Em CORS, na seção Lista de origens permitidas, clique em Novo.
    
    ![Janela de configuração do CORS com a Lista de origens permitidas exibida e um cursor pairando sobre o botão Novo.](/tableau/current/pt-br/server-linux/pt-br/Img/config_cors_einstein_new.png)
4. Em Edição da lista de origens permitida do CORS, digite a URL do Tableau Server, começando com "https://".
    
    ![Janela de configuração do CORS com um padrão de URL original inserido e um cursor pairando sobre o botão Salvar.](/tableau/current/pt-br/server-linux/pt-br/Img/config_cors_einstein_allow_list.png)
    
    Para obter mais informações sobre o padrão de URL, consulte a documentação do desenvolvedor do Salesforce: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Clique em Salvar.