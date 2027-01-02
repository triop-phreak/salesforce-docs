---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c16de2f012fc1eb203bec63b97781fb71823a50622e68d009a95b044db1ed5e
title: Solucionar problemas do SAML
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/saml_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/saml_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64c16b711ba073cb7ce7d394e75f22f8cab7e07cef2923b994ebe1607842350c
description: Troubleshoot SAML authentication issues in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do SAML

Este tópico oferece informações sobre solucionar problemas que podem ocorrer quando você configura a autenticação SAML.

## SAML e habilitar logon automático

Caso você esteja usando SAML e o Tableau Server também esteja configurado para usar o Active Directory, não selecione também Habilitar logon automático.Habilitar logon automático e SAML não podem ser usados na mesma instalação do servidor.

## Erro HTTP Status 500 ao configurar o SAML

Em alguns casos, pode ocorrer um erro HTTP de status 500, bem como o seguinte erro após habilitar SAML e navegar para a URL do Tableau Server em um navegador:

`org.opensaml.saml2.metadata.provider.MetadataProviderException: User specified binding is not supported by the Identity Provider using profile urn:oasis:names:tc:SAML:2.0:profiles:SSO:browser`

Para ajudar a solucionar este erro, certifique-se de:

- A URL do IdP para o perfil SSO especificado na guia SAML está correta.
- A URL do IdP para o perfil do SSO fornecido durante a criação do provedor de serviços no IdP está correta.
- O IdP é configurado para usar as solicitações `HTTP-POST`\].(Redirecionamento e SOAP não compatíveis.)

Se qualquer uma dessas configurações não estiver correta, faça as atualizações apropriadas e execute as etapas de configuração do SAML novamente, iniciando com a geração e exportação do documento de metadados de XML do Tableau Server.

Se essas configurações estiverem corretas, mas você ainda precisa ver o erro, examine o XML de metadados produzido pelo Tableau Server e pelo IdP, conforme descrito em [Requisitos do SAML](https://help.tableau.com/current/server-linux/pt-br/saml_requ.htm).

## Entrar por meio da linha de comando

O SAML não é usado para autenticação quando você entra no Tableau Server usando [tabcmd](https://help.tableau.com/current/server-linux/pt-br/tabcmd.htm) ou o [utilitário de linha de comando da extração de dados do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/extracting_TDE.htm) (fornecido com o Tableau Desktop), mesmo se o Tableau Server estiver configurado para usar o SAML.Essas ferramentas exigem a autenticação configurada quando o Tableau Server foi originalmente instalado (autenticação local ou AD).

## Falha no logon: falha ao localizar o usuário

O logon falha mostrando a seguinte mensagem:

`>Login failure: Identity Provider authentication successful for user <username from IdP>. Failed to find the user in Tableau Server.`

Esse erro normalmente significa que há falta de correspondência entre os nomes de usuário listados no Tableau Server e os fornecidos pelo IdP.Para consertar isso, garanta que haja correspondência.Por exemplo, se o nome de usuário de Jane Silva estiver armazenado no IdP como `js`, ele deverá ser armazenado no Tableau Server como `js`.

## Falha de logon: descarregamento de SSL

O logon falha mostrando a seguinte mensagem:

`Unable to Sign In - Invalid username or password.`

Além disso, os registros vizportal (definidos como modo `debug`) contêm a seguinte mensagem:

`DEBUG com.tableau.core.util.RemoteIP - Found header null in X-FORWARDED-PROTO`

**Observação:** no SAML e posterior, para registrar eventos relacionados a , ambos `vizportal.log.level` e .vizportal.log.level devem estar definidos para `debug`.Para obter mais informações, consulte [Alterar níveis de registro](https://help.tableau.com/current/server-linux/pt-br/logs_debug_level.htm).

Essa combinação de mensagens indica uma configuração incorreta de um servidor proxy externo que é SSL de descarregamento para a conexão com o Tableau Server.Para resolver esse problema, consulte [Configurar SAML em todo o servidor](https://help.tableau.com/current/server-linux/pt-br/config_saml.htm)

## Log de erros do SAML

A autenticação SAML ocorre fora do Tableau Server, assim, resolver os problemas de autenticação pode ser difícil.Entretanto, tentativas de logon são registradas pelo Tableau Server.É possível criar um instantâneo dos arquivos de registro e usá-los para resolver problemas.Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).

**Observação:** no SAML e posterior, para registrar eventos relacionados a , ambos `vizportal.log.level` e .vizportal.log.level devem estar definidos para `debug`.Para obter mais informações, consulte [Alterar níveis de registro](https://help.tableau.com/current/server-linux/pt-br/logs_debug_level.htm).

Verificar se há erros de SAML nos seguintes arquivos no instantâneo do arquivo de registro descompactado:

`\vizportal\vizportal-<n>.log`

O processo do aplicativo (vizportal.exe) é responsável pela autenticação; portanto, as respostas do SAML são registradas por esse processo.

## Barra

Na guia SAML, confirme se a URL de retorno do Tableau Server não termina com uma barra

Correto: **http://tableau\_server**

Incorreto: http://tableau\_server/

## Confirmar conectividade

Confirme se o Tableau Server configurado tem um endereço de IP roteável ou um NAT no firewall que permite tráfego bidirecional diretamente ao servidor.

Você pode testar sua conectividade executando telnet no Tableau Server e tentando conectar com o IdP de SAML.Por exemplo: `C:\telnet 12.360.325.10 80`

O teste acima deve conectá-lo à porta HTTP (80) no IdP e você deve receber um cabeçalho HTTP.

## Múltiplos domínios

Na guia SAML, confirme se o atributo Domínio do Tableau Server detectará o domínio no`domain\username` format na declaração SAML deixando-a em branco.

Correto:<empty>

Incorreto: seudominio.com