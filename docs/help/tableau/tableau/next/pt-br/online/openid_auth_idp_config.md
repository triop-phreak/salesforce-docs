---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 119670930d4fce7b7222f43569cf778bf3508bfd1cef1341d38f8217d604da20
title: Configurar o provedor de identidades para o OpenID Connect
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c96ff047e64f952679a95170f839995de3e267c4789833f3c43a85dcb8ec0320
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o provedor de identidades para o OpenID Connect

Este tópico fornece informações sobre a configuração de um provedor de identidade (IdP) para usar o OpenID Connect (OIDC) com Tableau Cloud ou Tableau Cloud Manager (TCM). Esta é uma etapa contida em um processo de várias etapas. Os tópicos a seguir fornecem informações sobre a configuração e uso de OIDC com Tableau.

1. Visão geral do [OpenID Connect](https://help.tableau.com/v0.0/online/pt-br/openid_auth.htm)
2. Configurar o provedor de identidades para o OpenID Connect (você está aqui)
3. [Configurar o Tableau Cloud ou TCM para OpenID Connect](https://help.tableau.com/v0.0/online/pt-br/openid_auth_server_config.htm)

Antes de poder usar o OpenID Connect com o Tableau Cloud e TCM, é preciso ter uma conta com um provedor de identidade (IdP) e um projeto ou aplicativo com o IdP. Ao configurar o Tableau Cloud TCM e TCM, é preciso fornecer as seguintes informações:

- **ID do cliente:** é o identificador que o IdP atribuiu ao seu aplicativo.
- **Segredo do cliente:** este é um token usado pelo Tableau para verificar a autenticidade da resposta do IdP. Este valor é um segredo e deve ser mantido em segurança.
- **URL de configuração:** esta URL especifica a localização do documento de descoberta de configuração do provedor que contém os metadados do provedor OpenID.

**Observação:** a habilitação da autenticação OIDC para TCM requer uma configuração separada e integração de aplicativo do Tableau Cloud.

#### URL de redirecionamento

Alguns IdPs precisarão de uma URL de redirecionamento para o site do Tableau Cloud ou locatário do TCM.

#### Algoritmo de assinatura

O Tableau Cloud oferece suporte a RS256 (RSA usando SHA-256).