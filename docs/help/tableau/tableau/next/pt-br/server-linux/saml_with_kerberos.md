---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c66cea89de25e30529584f60bef52f97328e53dc2ed6183f0ec12778b3d926e
title: Usar o SSO do SAML com a delegação do banco de dados do Kerberos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0256563f88d254e253022c272250505eddcc447dce4fefe01ede326ed8a55c33
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Usar o SSO do SAML com a delegação do banco de dados do Kerberos

Em um ambiente do Active Directory (AD) do Windows, é possível habilitar o logon único (SSO) do SAML para o Tableau Server, junto com a delegação de banco de dados do Kerberos. Isso fornece acesso direto dos usuários autorizados ao Tableau Server e aos dados subjacentes definidos nas pastas de trabalho e fontes de dados publicadas.

## Visão geral do processo

![Imagem conceitual de autenticação para Tableau Server via SAML e acesso a dados subjacentes via Kerberos](/tableau/next/pt-br/server-linux/pt-br/Img/saml-auth-kerb-db-delegation.png "Imagem conceitual do SAML trabalhando com o Kerberos")

Em um cenário típico:

1. Um de seus analistas do Tableau publica um painel no Tableau Server. O painel contém uma conexão a um cluster Hadoop, por exemplo, que está configurado a aceitar as credenciais do Kerberos.
    
    Em seguida, o publicador da pasta de trabalho envia um link para que colegas revisem.
2. Quando um colega clica no link, o Tableau Server autentica o usuário por meio do processo SAML SSO. Depois olha para o esquema de autorização do usuário e, se permitido, usa o keytab do Tableau Server para acessar o banco de dados subjacente em nome do usuário. Isso preenche o painel com os dados do Hadoop que o usuário está autorizado a ver.

## Configurar o Tableau Server para SAML com Kerberos

Usar o SAML com Kerberos funciona inerentemente ao concluir os processos para habilitar cada um separadamente:

1. Configure o Tableau Server para SAML, conforme descrito em [Configurar SAML em todo o servidor](https://help.tableau.com/v0.0/server-linux/pt-br/config_saml.htm).
2. Configure o Tableau Server e seus bancos de dados subjacentes para aceitarem as credenciais do Kerberos, conforme descrito em [Habilitar a Delegação do Kerberos](https://help.tableau.com/v0.0/server-linux/pt-br/kerberos_delegation.htm) e artigos relacionados.