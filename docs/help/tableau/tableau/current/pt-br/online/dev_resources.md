---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b34e5badd9ae0a9607a728a24d8e9eea235afd76607798006c8c68707071e99c
title: Recursos do desenvolvedor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/pt-br/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35067af088515f7cab3768e0dd8c2326d85f3a67b7104952180748009e597eb9
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[Pular para o conteúdo principal](#main-content)

# Recursos do desenvolvedor

O [Portal do desenvolvedor do Tableau](https://www.tableau.com/pt-br/developer) é o lugar onde você deve ir para todos os itens relacionados à extensão e à automação do Tableau. Nele você pode acessar o seguinte:

- **JavaScript API** - Integre as exibições do Tableau a seus próprios aplicativos da Web.
- **API REST do Tableau Cloud Manager**—Administrar e configurar centralmente vários sites do Tableau Cloud e seus usuários no locatário.
- **API REST do Tableau**—Gerencie o provisionamento, as permissões e a publicação no Tableau Server ou no Tableau Cloud através de HTTP. A REST API fornece acesso a funções simples por trás das fontes de dados, projetos, pastas de trabalho, usuários de site e sites. É possível usar esse acesso para criar aplicativos personalizados ou para criar scripts de interações com os recursos do servidor.
- **Tableau SDK**—Use C, C++, Java ou Python para criar extrações de quaisquer dados e depois publique suas extrações.
- **API de metadados do Tableau**— Usando o GraphQL, você pode descobrir e consultar conteúdo do Tableau, ativos externos relacionados e metadados.
- **Conector de dados da Web**—Crie uma conexão do Tableau no JavaScript para praticamente todos dados que possam ser acessados via HTTP. Isso pode incluir serviços Web externos, dados JSON, dados XML, REST APIs e muitas outras fontes.
- Conector ODBC—Crie uma conexão usando ODBC (Open Database Connectivity), que é um protocolo de acesso a dados que tem suporte de uma ampla gama de fontes de dados. No Tableau Desktop, você pode conectar qualquer fonte compatível com ODBC usando o conector ODBC interno.

Além desses recursos, você pode obter documentos e exemplos completos, e colaborar com a comunidade de desenvolvedores do Tableau.

### **Observações para os usuários do Tableau Cloud**

- Quando você faz chamadas de REST API para o Tableau Cloud, precisará usar a URL para a instância na qual seu site existe. Por exemplo, https://10ay.online.tableau.com/
    
    Para obter mais informações, consulte **Especificação de recursos no Tableau Cloud** em [Utilização de URIs para especificar recursos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources).
- Nem todos os métodos oferecidos na REST API do Tableau são aplicáveis ao Tableau Cloud. Para obter informações, consulte a listagem de API por categoria em [Referência da API](https://help.tableau.com/current/api/rest_api/pt-br/help.htm#REST/rest_api_ref.htm).

[Ir para a comunidade do desenvolvedor](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)