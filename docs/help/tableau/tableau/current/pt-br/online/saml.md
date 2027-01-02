---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ceb4ba2bc4c7f9e59a1b4c5af0738d8fec7ae6fbb55ba3bbb8330ea067c4348
title: SAML
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61c83b8f872864680196b3a38f95c3edb8957a6884cd89e8fe455dbbfc0d5474
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Pular para o conteúdo principal](#main-content)

# SAML

SAML (Security Assertion Markup Language) é um padrão XML que permite que domínios seguros da Web troquem dados de autenticação e autorização de usuários. É possível configurar o Tableau Cloud o ou Tableau Cloud Manager (TCM) para usar um provedor de identidade externo (IdP) para autenticar usuários por SAML 2.0. Nenhuma credencial do usuário é armazenada no Tableau e usar o SAML habilita a adição do Tableau ao ambiente de logon único da sua empresa.

A autenticação do usuário por meio do SAML não se aplica a permissões e autorização para o conteúdo do Tableau Cloud, como fontes de dados e pastas de trabalho. Ela também não controla o acesso aos dados subjacentes aos quais as pastas de trabalho e as fontes de dados se conectam.

**Observação:** o Tableau Cloud oferece suporte ao SAML iniciado pelo provedor de serviços e iniciado por IdP em navegadores e no aplicativo Tableau Mobile. As conexões SAML do Tableau Desktop devem ser iniciadas pelo provedor de serviços.

## Visão geral da autenticação

A imagem a seguir mostra as etapas para autenticar um usuário com logon único em um típico fluxo iniciado pelo provedor de serviços:

![](/tableau/current/pt-br/online/pt-br/Img/saml_about_cloud.png)

1. O usuário navega até a página de logon do Tableau Cloud ou TCM,, ou clica na URL de uma pasta de trabalho publicada.
2. O Tableau inicia o processo de autenticação ao redirecionar a solicitação para o IdP configurado.
3. O IdP solicita o nome de usuário e a senha do usuário. Depois que o usuário envia credenciais válidas, o IdP autentica o usuário.
4. O IdP retorna a autenticação bem-sucedida na forma de uma Resposta do SAML ao cliente. O cliente transmite a Resposta do SAML para o Tableau Cloud ou TCM.
5. Tableau Cloud O ou TCM verifica se o nome de usuário na Resposta do SAML corresponde a um usuário licenciado armazenado no Repositório do Tableau Cloud. Se uma correspondência for verificada, o Tableau Cloud ou TCM responderá ao cliente com o conteúdo solicitado ou informação solicitada.

## Outros artigos nesta seção