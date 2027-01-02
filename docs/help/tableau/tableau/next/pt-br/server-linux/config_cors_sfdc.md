---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95a7a0d594fea548be80e03ae5c838c28ac6d317fb8d05700f0001769f7e02a8
title: Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e5a987d0808a9c16669546f5da57b8e1393979c04ade9abdd8d8f2e956c422e
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar CORS no Salesforce.com para integração do Einstein Discovery no Tableau Server

Na versão 2021.1.0, foi adicionada a capacidade de integrar as previsões do Einstein Discovery no Tableau Dashboards. Você pode fazer isso usando extensões de painel do Einstein Discovery. Um pré-requisito para isso é configurar o compartilhamento de recursos entre origens (CORS) na organização Salesforce que hospeda o Tableau CRM e inclui o modelo e as previsões que serão usadas.

Este procedimento explica como um administrador em uma organização Salesforce.com faria essa configuração. Você pode encontrar mais informações sobre o CORS na documentação do Salesforce, [Configurar a lista de permissão do Salesforce CORS](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configurar o CORS para Einstein Discovery.

**Observação:**este procedimento documenta o processo no Salesforce Lightning. Se você estiver usando a interface tradicional, a navegação poderá ser diferente, mas a configuração será a mesma.

1. Entre usando sua conta de desenvolvedor de Salesforce.com, clique no nome do usuário no canto superior direito e selecione Configuração.
    
    ![Um ícone de engrenagem com uma dica de ferramenta que diz Configuração.](/tableau/next/pt-br/server-linux/pt-br/Img/config_oauth_einstein_cxapp_setup.png)
2. Na coluna de navegação à esquerda, procure por "cors" e selecione CORS.
    
    ![Campo de pesquisa com CORS inserido como termo de pesquisa e o resultado da pesquisa CORS exibido.](/tableau/next/pt-br/server-linux/pt-br/Img/config_cors_einstein_search.png)
3. Em CORS, na seção Lista de origens permitidas, clique em Novo.
    
    ![Janela de configuração do CORS com a Lista de origens permitidas exibida e um cursor pairando sobre o botão Novo.](/tableau/next/pt-br/server-linux/pt-br/Img/config_cors_einstein_new.png)
4. Em Edição da lista de origens permitida do CORS, digite a URL do Tableau Server, começando com "https://".
    
    ![Janela de configuração do CORS com um padrão de URL original inserido e um cursor pairando sobre o botão Salvar.](/tableau/next/pt-br/server-linux/pt-br/Img/config_cors_einstein_allow_list.png)
    
    Para obter mais informações sobre o padrão de URL, consulte a documentação do desenvolvedor do Salesforce: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Clique em Salvar.