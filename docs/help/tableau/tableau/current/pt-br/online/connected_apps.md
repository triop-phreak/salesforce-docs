---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77e8a6e1fbf6d6593cedf4c5b9145c80991eab9293c13ecf6bab5e1a7f74ebce
title: Uso de aplicativos conectados do Tableau para integração de aplicativos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/connected_apps.md
canonical_url: https://help.tableau.com/current/online/pt-br/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dabdd9e8935b06065167654654f3ffdf00a2730a54a276a1075d72273ca0bcda
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Pular para o conteúdo principal](#main-content)

# Uso de aplicativos conectados do Tableau para integração de aplicativos

A partir do no começo de janeiro de 2022, os aplicativos conectados ao Tableau permitem uma experiência de autenticação perfeita e segura, facilitando uma relação de confiança explícita entre seu site do Tableau Cloud e aplicativos externos nos quais o conteúdo do Tableau é inserido. Em junho de 2022, os aplicativos conectados ao Tableau estenderam seus recursos para dar suporte à autorização da API REST. E a partir de outubro de 2023, a autorização da API REST por usando de aplicativos conectados será respeitada pela API de metadados do Tableau. A partir de fevereiro de 2025, a autorização da API REST com aplicativos conectados será respeitada pelo VizQL Data Service do Tableau.

**Observação:** os aplicativos conectados ao Tableau e ao Salesforce são diferentes e oferecem funcionalidades diferentes. Atualmente, os aplicativos conectados ao Tableau são otimizados para incorporar exibições e métricas do Tableau em aplicativos externos e usados para autorizar o acesso à API REST do Tableau. (Em outubro de 2023, o Tableau descontinuou a capacidade de inserir métricas em Tableau Cloud e Tableau Server versão 2023.3.).

Há dois tipos de aplicativos conectados que você pode configurar: confiança direta ou confiança OAuth 2.0.

### Confiança direta

Usando _confiança direta_, você pode:

- Restringir o acesso a qual conteúdo pode ser inserido e onde esse conteúdo pode ser inserido
- Fornecer aos usuários a capacidade de acessar conteúdo inserido usando logon único (SSO) sem a necessidade de integração com um provedor de identidade (IdP)
- Fornecer aos usuários a capacidade de autenticar diretamente de seu aplicativo externo
- Autorizar programaticamente o acesso à API REST do Tableau e à API de metadados Tableau (a partir de Tableau Cloud outubro de 2023) em nome dos usuários usando JSON Web Token (JWT)
- Autorizar programaticamente o acesso à API REST do Tableau e ao VizQL Data Service do Tableau (a partir de Tableau Cloud fevereiro de 2025) em nome dos usuários usando JSON Web Token (JWT)
- Escopo de recursos da API REST do Tableau que os usuários ou aplicativos podem executar
- Habilite recursos adicionais como:
    - Funções de atributos do usuário (março de 2023)
    - Acesso sob demanda (outubro de 2023)
    - Associação de grupo dinâmico usando asserções (junho de 2024)
    - Tokens externos para SCIM (junho de 2025)

Para obter mais informações sobre esse tipo de aplicativo conectado, consulte [Configurar aplicativos conectados com confiança direta](https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm).

### Confiança de OAuth 2.0

Ao usar o _OAuth 2.0 confiável_, você pode:

- Restringir o acesso a qual conteúdo pode ser inserido e onde esse conteúdo pode ser inserido
- Fornecer aos usuários a capacidade de acessar conteúdo inserido usando logon único (SSO) por meio do provedor de identidade (IdP)
- Forneça acesso usando o protocolo padrão OAuth 2.0
- Autorize programaticamente o acesso à API REST do Tableau e à API de metadados a (partir de Tableau Cloud de outubro 2023) em nome dos usuários
- Autorize programaticamente o acesso à API REST do Tableau e ao VizQL Data Service (partir de Tableau Cloud fevereiro de 2025) em nome dos usuários
- Escopo de recursos da API REST do Tableau que os usuários ou aplicativos podem executar
- Habilite recursos adicionais como:
    - Funções de atributos do usuário (março de 2023)
    - Acesso sob demanda (outubro de 2023)
    - Associação de grupo dinâmico usando asserções (junho de 2024)
    - Tokens externos para SCIM (junho de 2025)

Para obter mais informações sobre este aplicativo conectado, consulte [Configurar aplicativos conectados com confiança OAuth 2.0](https://help.tableau.com/current/online/pt-br/connected_apps_eas.htm).

## Outros artigos nesta seção