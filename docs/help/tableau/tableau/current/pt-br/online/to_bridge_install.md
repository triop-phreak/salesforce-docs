---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee3ba1abe12342d9d35ce6c49949c0e2d2db83782e044f77c4d897e2606b8001
title: Instalação do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97b18a69101754459dc942d08d6d3a42641fc69697aa720b4c761abd9d7df5c5
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Instalação do Bridge

O Tableau Bridge é um software que você pode instalar e usar com Tableau Cloud. Sempre instale a última versão do Bridge para aproveitar as atualizações mais recentes de segurança e recursos.

O Tableau Bridge está disponível para instalações no Windows e Linux para contêineres do Docker.

**Observação**: o suporte para tokens de atualização de uso único (às vezes chamados de tokens de atualização de uso único, tokens de atualização contínuos ou rotação de tokens de atualização) para conexões OAuth foi adicionado em Tableau Cloud na versão 2025.2 (inverno de 2025) e adicionado ao Tableau Server com a versão 2025.3, se o IDP do provedor de fonte de dados oferecer suporte a ele. Eles ainda não são compatíveis em conexões Tableau Bridge com Tableau Cloud. Se você usar a configuração do OAuth externo para a conexão, consulte a [Documentação de configuração e uso do OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentos de configuração do OAuth") no GitHub para obter mais informações.

## Antes de instalar o Bridge

Você não precisa de uma chave do produto para usar o Bridge. Seu uso do Bridge está sujeito ao Contrato de licença de usuário final (EULA). Os usuários do Bridge devem ser usuários autorizados do Tableau Cloud.

Você pode encontrar todas as versões disponíveis na página de Download do produto e Notas de versão do [Tableau Bridge](https://www.tableau.com/pt-br/support/releases/bridge).

### Acesso à rede

Como o Bridge facilita as conexões entre os seus dados da rede privada e o Tableau Cloud, ele requer a capacidade de fazer conexões de saída pela Internet. Após a conexão de saída inicial, a comunicação é bidirecional.

#### Portas necessárias

O Tableau Bridge usa a porta 443 para fazer solicitações de saída da Internet para Tableau Cloud e porta 80 para validação do certificado.

### Tableau com MFA

O Bridge oferece suporte a autenticação multifatorial (MFA). Para obter mais informações sobre o Tableau com MFA, consulte [Sobre a autenticação multifator e o Tableau Cloud](https://help.tableau.com/current/online/pt-br/security_auth.htm#mfa_requirement).

### Drivers de banco de dados

O Bridge usa conectores do Tableau para se conectar a bancos de dados diferentes para manter a atualização dos dados. Alguns desses conectores exigem que os drivers se comuniquem com os bancos de dados.

Para obter drivers para conectores aceitos pelo cliente, vá para a página [Download do driver](http://www.tableau.com/pt-br/support/drivers) no site do Tableau. Certifique-se de filtrar a lista do sistema operacional e usar as instruções listadas para a fonte de dados.

## Outros artigos nesta seção