---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11b0c01d439e8b435998c31f13938960f187ef086d962c30657b9ebf5ff7ec10
title: Solucionar problemas do SAML
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml_trouble.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50fd463e7881966502fa9ad5a91acb6e89d70c80e32ff76377e23642c25552b3
description: Troubleshoot SAML authentication issues in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do SAML

Este tópico oferece informações sobre solucionar problemas que podem ocorrer quando você configura a autenticação SAML.

## As asserções necessárias e os metadados não mapeiam corretamente

A maioria dos problemas ocorre porque os metadados que você importa do IdP ou dos nomes de asserção que você inseriu não correspondem aos atributos de IdP.Para solucionar problemas do SAML, comece certificando-se de que as informações mostradas nas etapas de 1 a 5 no Tableau Cloud ou nas etapas 1 a 4 no TCM da página Autenticação correspondem às definições de configuração do SAML do IdP.

Tableau Cloudou TCM requer a declaração do IdP que contém o nome de usuário .Além de verificar as etapas de 2 a 5 no Tableau Cloud ou as etapas de 2 a 4 no TCM, certifique-se de que os nomes de usuário correspondam entre Tableau Cloud e o IdP.

## O provedor da identidade não é exibido na página de logon

Um usuário oferece o nome de usuário na página de entrada no Tableau Cloud ou TCM, o Tableau redireciona a solicitação ao provedor de identidade (IdP), mas o IdP não retorna sua página de entrada de SAML. de entrada de .O IdP pode não retornar a página de logon por um dos motivos a seguir:

- A URL de serviço de logon único (SSO) não é válida.
    
    Quando você importar os metadados de IdP, certifique-se de que o campo URL de serviço de SSO (single sign-on) mostre a URL correta.
- O IdP não reconhece a solicitação de autenticação recebida.
    
    Por exemplo, a ID de identidade do Tableau Cloud ou TCM pode estar incorreta.Isso pode ocorrer se as definições de configuração do SAML na página Autenticação forem corrompidas ou alteradas acidentalmente.

Para solucionar o problema, repita as Etapas 1 e 2 da configuração do SAML:

1. Entre na sua conta do IdP e exporte os metadados do IdP.
2. Execute um destes procedimentos:
    
    - Entre no Tableau Cloud, vá para a página Configurações > Autenticação, ao lado da configuração de autenticação, clique no menu Ações e selecione Editar.Na página Editar configuração, na etapa 2, reimporte e carregue os metadados.
    - Entre no TCM, vá para a página Configurações > Autenticação, no tipo de autenticação SAML, clique na seta suspensa Configuração (obrigatório).Na etapa 2, reimporte e carregue os metadados.

## Nada acontece após o logon de IdP

Se um usuário oferecer as credenciais incorretas na página de logon do IdP, ou se ele não estiver autorizado para usar o SAML, alguns IdPs não retornarão o controle para o Tableau quando a autenticação falhar.

No Tableau Cloud, na página Usuários, você pode ver se um usuário é autorizado para autenticação do SAML.

![](/tableau/current/pt-br/online/pt-br/Img/saml_site_troubleshoot1.png)

## O campo Nome completo mostra os endereços de e-mail dos usuários

Para um site do SAML, o campo Nome completo é preenchido com o endereço de e-mail se as asserções para nome e sobrenome não forem fornecidas na etapa 3.Atributos de mapa das configurações do SAML na página Autenticação.

## Não foi possível autenticar usuários no logon único

A autenticação SAML ocorre fora do Tableau, assim, resolver os problemas de autenticação pode ser difícil.Entretanto, tentativas de logon são registradas pelo Tableau Cloud.É possível criar um instantâneo dos arquivos de registro e usá-los para resolver problemas.

Se um usuário estiver com problemas para ser autenticado no Tableau Cloud, examine o arquivo de registro para garantir que os valores do atributo de nome de usuário retornados do IdP se alinhem aos nomes de usuários dos usuários.

Para baixar o arquivo de registro:

1. Faça logon no Tableau Cloud ou TCM.
2. Vá para a página Configurações > Autenticação e faça um dos seguintes:
    
    - No Tableau Cloud, ao lado da configuração de autenticação, clique no menu Ações e selecione Editar.Na etapa 7.Configuração de teste, sob Solucionar problemas de SAML, Clique no botão Baixar registro.
    - No TCM, no tipo de autenticação SAML, clique na seta suspensa Configuração (obrigatório).Na etapa 6.Configuração de teste, sob Solucionar problemas de SAML, Clique no botão Baixar registro.

## Fazendo logom por meio de utilitários de linha de comando

O SAML não é usado para autenticação quando você faz login Tableau Cloud usando [tabcmd](https://help.tableau.com/current/online/pt-br/tabcmd.htm), ainda que Tableau Cloud esteja configurado para usar SAML.Esta ferramenta requer tokens de acesso pessoal..