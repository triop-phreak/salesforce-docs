---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8d3d7ce64efc7cef717dafe2d0b6fd03bcd420ab5747deef3806a729eca2e14
title: Tableau Server em um contêiner
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-in-container.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-in-container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4a12325d81945660b8416a3856a8923294964440a52e2df410efca88fa4265d
description: Overview and workflow for running Tableau Server in a container.
---
[Pular para o conteúdo principal](#main-content)

# Tableau Server em um contêiner

## Introdução

O Tableau Server em um Contêiner é a primeira oferta de servidor em contêiner do Tableau.O Tableau Server em um contêiner é uma instância multifuncional do Tableau Server em execução dentro de um contêiner Docker do Linux.Em outras palavras, um Tableau Server em um Contêiner é uma imagem de docker que executa um aplicativo completo e independente do Tableau Server.O Tableau Server em um Contêiner é o primeiro de muitos passos para aceitar a execução do Tableau Server em um ambiente de contêineres.

A maneira mais fácil de entender o conceito do Tableau Server em um Contêiner é imaginá-lo como uma VM com o Tableau Server pré-instalado.A imagem criada é baseada em uma imagem UBI 9 (UBI 8 para versão 2026.2 e anterior) e executa `supervisord` (em vez de `systemd`) dentro do contêiner. Quando o contêiner é iniciado, o `supervisord` imediatamente tenta inicializar e executar o Tableau Server.Grande parte desta documentação visa descrever como estabelecer a configuração e utilizar a automação de modo que você possa executar o Tableau Server em ambientes do Docker.

A ferramenta de configuração de Tableau Server em uma Imagem de contêiner ajuda a criar e personalizar imagens de contêiner para incluir pacotes e artefatos personalizados.Uma das funções principais da ferramenta é criar a imagem do contêiner e instalar conectores de dados personalizados.

## Limitações para o Tableau Server em um Contêiner

- O Tableau Server em um contêiner oferece suporte apenas à ativação de licença usando o Server ATR. A ativação off-line não é suportada.
- O Tableau Server em um Contêiner atualmente não é compatível com o agente da Resource Monitoring Tool (RMT).
- O Kerberos não é compatível com o Tableau Server em um Contêiner.

Para testar o Tableau Server em uma imagem de contêiner rapidamente em cenários à prova de conceito, consulte [Tableau Server em um Contêiner - Início Rápido](https://help.tableau.com/current/server-linux/pt-br/server-in-container_quickstart.htm) .

## Fluxo de trabalho básico do Tableau Server em um Contêiner

Aqui está o fluxo de trabalho básico para usar o Tableau Server em um ContêinerVocê pode encontrar instruções detalhadas para cada etapa nos links.

1. Use a ferramenta de configuração para criar uma imagem personalizada do Tableau Server em um contêiner.Consulte [Tableau Server em um Contêiner - Usar ferramenta de configuração](https://help.tableau.com/current/server-linux/pt-br/server-in-container_setup-tool.htm).
2. Execute a imagem que você criou para iniciar e usar o Tableau Server em um contêiner.Consulte [Tableau Server em um Container - Utilização de uma imagem](https://help.tableau.com/current/server-linux/pt-br/server-in-container_image.htm).

## Considerações sobre os recursos do Tableau Server

Alguns recursos do Tableau Server funcionam de maneira diferente em contêineres.Esta seção cobre recursos específicos que têm considerações especiais ou diferentes em um ambiente de contêiner.

### Active Directory

#### Definir controlador de domínio AD

Se você planeja usar o Active Directory como um armazenamento de identidade para páginas e sites do Tableau Server, há uma consideração adicional a ser considerada.Os Tableau Servers em execução em ambientes Linux determinam dinamicamente com qual controlador de domínio AD se comunicar examinando sua sub-rede IP.Os contêineres podem ser atribuídos a endereços IP arbitrários e, neste caso, o Tableau Server não será necessariamente capaz de usar seu endereço IP para encontrar um controlador de domínio apropriado.Por esse motivo, pode ser necessário configurar um controlador de domínio/nome de host específico com o qual o Tableau Server se comunique.Para resolver isso, siga essas etapas:

1. Determine qual controlador de domínio você deseja que o Tableau Server use e obtenha o nome do host.
2. Defina a chave de configuração`wgserver.domain.ldap.hostname` ao nome do host usando as opções de configuração padrão do administrador do Tableau Server:
    
    - Defina o valor no arquivo de configuração json`CONFIG_FILE` .
    - Use o comando configuração do TSM
        
        tsm configuration set -k wgserver.domain.ldap.hostname -v <hostname>

#### Importar certificado AD para o reposistório de chaves do Tableau Server

Por padrão, o Tableau Server em um contêiner se comunica com o AD via StartTLS, sempre que o vínculo simples é usado.Portanto, quando o contêiner é executado nesta configuração, é necessário importar o certificado do servidor AD para o repositório de chaves do Tableau Server Keystore, caso contrário, a inicialização do servidor falhará.Para resolver isso, siga essas etapas:

1. Crie um script `pre-init-command` (verifique a seção Script de pré-inicialização).Adicione a seguinte linha para acrescentar o certificado AD ao repositório de chaves do Tableau Server.
    
    ${INSTALL\_DIR}/packages/repository.${SERVICE\_VERSION}/jre/bin/keytool -importcert -noprompt -alias startTlsCert -file <mounted-certificate-path> -storetype JKS -storepass changeit -keystore ${DATA\_DIR}/config/tableauservicesmanagerca.jks
2. Monte o certificado do servidor AD no caminho de arquivo fornecido para o parâmetro `-file` no script `pre-init-command`.

Como alternativa, a configuração padrão para se comunicar com o AD via StartTLS pode ser desabilitada.Defina `wgserver.domain.ldap.starttls.enabled` para `false` para desativar o StartTLS.Mas não é recomendado.

**Observação:** para obter um exemplo de entidade de configuração com AD, consulte [LDAP - Active Directory](https://help.tableau.com/current/server-linux/pt-br/entity_identity_store.htm#LDAP).

### Exemplos de configuração de implantação

#### Docker

##### Uso básico do Tableau Server em um Contêiner

docker run \\
-e LICENSE\_KEY=<key>
-p 8080:8080
-d <Tableau Server in a Container image ID or tag>

##### Uso básico do Tableau Server em um Contêiner com Usuário administrador inicial automatizado

docker run \\
-e LICENSE\_KEY=<key> \\
-e TABLEAU\_USERNAME=<myadmin> \\
-e TABLEAU\_PASSWORD\_FILE=/etc/tableau-admin-secret \\
-v <full-path-to-pw-file>:/etc/tableau-admin-secret \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Único modo do TSM

docker run \\
-e TSM\_ONLY=1 \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Uso básico de vários nós

###### Nó inicial

**Opção 1:** use se a configuração do servidor (`CONFIG_FILE` ) especifica uma topologia de vários nós:

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-v <full-path-to-config-file>:/docker/config/config.json:ro \\
-e LICENSE\_KEY=<key> \\
-p 8080:8080 -p 8800-9000:8800-9000 -p 27000-27010:27000-27010 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

**Opção 2:** use se desejar uma implantação de vários nós, mesmo se a configuração do servidor não especificar a topologia de vários nós:

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-e LICENSE\_KEY=<key> -e ALWAYS\_WRITE\_BOOTSTRAP\_FILE=1 \\
-p 8080:8080 -p 8800-9000:8800-9000 -p 27000-27010:27000-27010 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

###### Nó adicional

docker run \\
-v <network-shared-directory>:/docker/config/bootstrap \\
-e BOOTSTRAP\_INSTALL=1 \\
-p 8080:8080 -p 8800-9000:8800-9000 \\
--hostname=<static (internal) name of host machine> \\
-d <Tableau Server in a Container image ID or tag>

##### Externalizar o uso de dados

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
-e LICENSE\_KEY=<key> \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Uso básico do init-container

**Contêiner Init**

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
-e LICENSE\_KEY=<key> \\
-e INIT\_CONTAINER=1 \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

**Contêiner de execução**

docker run \\
-v <empty-data-dir>:/var/opt/tableau \\
--hostname=<static (internal) name of host machine> \\
-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

##### Restauração básica do nó único de backup

docker run \\  
\-v <full-path-to-backup-file>:/docker/config/backup/backup-file.tsbak \\  
\-v <full-path-to-config-only-file>:/docker/config/config.json:ro \\  
\-v <full-path-to-identity-store-config-only-file>:/docker/config/identity-store-config.json \\  
\-e LICENSE\_KEY=<key> \\  
\-p 8080:8080 -d <Tableau Server in a Container image ID or tag>

#### Docker-Compose

version: '3.2'
services:
    tableau-server:
         hostname: localhost
         volumes:
              - <your-tsm-command-file>:/docker/config/tsm-commands:ro
              - <your-config-file >:/docker/config/config.json:ro
         ports:
              - "8080:8080"
         image: ${IMAGE\_NAME}
         environment:
              - LICENSE\_KEY=<license-key>

## Outros artigos nesta seção