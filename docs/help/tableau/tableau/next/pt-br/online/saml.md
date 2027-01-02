---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b64c2d2fb20e9a0fc983b07ca2b3ce8bc72ddbc3de25aea57ce5a4893cdd8320
title: SAML
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/saml.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bac93f87eb70f09baeeb5662eeabcb4d7000e656758863637d5fbb5d1a7dc49b
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Pular para o conteúdo principal](#main-content)

# SAML

SAML (Security Assertion Markup Language) é um padrão XML que permite que domínios seguros da Web troquem dados de autenticação e autorização de usuários. É possível configurar o Tableau Cloud o ou Tableau Cloud Manager (TCM) para usar um provedor de identidade externo (IdP) para autenticar usuários por SAML 2.0. Nenhuma credencial do usuário é armazenada no Tableau e usar o SAML habilita a adição do Tableau ao ambiente de logon único da sua empresa.

A autenticação do usuário por meio do SAML não se aplica a permissões e autorização para o conteúdo do Tableau Cloud, como fontes de dados e pastas de trabalho. Ela também não controla o acesso aos dados subjacentes aos quais as pastas de trabalho e as fontes de dados se conectam.

**Observação:** o Tableau Cloud oferece suporte ao SAML iniciado pelo provedor de serviços e iniciado por IdP em navegadores e no aplicativo Tableau Mobile. As conexões SAML do Tableau Desktop devem ser iniciadas pelo provedor de serviços.

## Visão geral da autenticação

A imagem a seguir mostra as etapas para autenticar um usuário com logon único em um típico fluxo iniciado pelo provedor de serviços:

![](/tableau/next/pt-br/online/pt-br/Img/saml_about_cloud.png)

1. O usuário navega até a página de logon do Tableau Cloud ou TCM,, ou clica na URL de uma pasta de trabalho publicada.
2. O Tableau inicia o processo de autenticação ao redirecionar a solicitação para o IdP configurado.
3. O IdP solicita o nome de usuário e a senha do usuário. Depois que o usuário envia credenciais válidas, o IdP autentica o usuário.
4. O IdP retorna a autenticação bem-sucedida na forma de uma Resposta do SAML ao cliente. O cliente transmite a Resposta do SAML para o Tableau Cloud ou TCM.
5. Tableau Cloud O ou TCM verifica se o nome de usuário na Resposta do SAML corresponde a um usuário licenciado armazenado no Repositório do Tableau Cloud. Se uma correspondência for verificada, o Tableau Cloud ou TCM responderá ao cliente com o conteúdo solicitado ou informação solicitada.

## Outros artigos nesta seção