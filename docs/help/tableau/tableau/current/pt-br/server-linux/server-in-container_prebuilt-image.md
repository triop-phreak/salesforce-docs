---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 609afcb5dd0b3de33d6ec7686f15cc0bddf6ec9047d0eb147239714dab4b7778
title: Imagem Docker pré-criada do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1075ad94ba1fd87d5af077e7edee109624c278e8866794a116d30ecdabb478a
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Pular para o conteúdo principal](#main-content)

# Imagem Docker pré-criada do Tableau Server

## Introdução

A partir da versão 2026.3.0, o Tableau fornece imagens Docker pré-criadas para o Tableau Server em um contêiner e as publica no Docker Hub.Em vez de criar uma imagem por conta própria com a ferramenta de configuração e o instalador do Tableau Server, é possível baixar essas imagens diretamente.A ferramenta de configuração ainda é publicada a cada versão e é preferível para clientes que precisam de mais personalização na imagem.

Para obter mais informações sobre o Tableau Server em um contêiner, consulte [Tableau Server em um contêiner](https://help.tableau.com/current/server-linux/pt-br/server-in-container.htm).Para obter detalhes sobre o uso de uma imagem Docker, consulte [Tableau Server em um Container - Utilização de uma imagem](https://help.tableau.com/current/server-linux/pt-br/server-in-container_image.htm).

## Pré-requisitos

O Tableau Server deve estar licenciado com uma licença Server+.Para obter mais informações, consulte [Sobre o Tableau Server+](https://help.tableau.com/current/server-linux/pt-br/tab_server_plus_features.htm).

## Limitações

- A imagem base usada é `redhat/ubi9`.Ela não pode ser alterada.
- Quaisquer drivers, certificados e outros arquivos necessários devem ser montados durante o tempo de execução.
- Alguns drivers não podem ser montados; devem ser instalados.Para instalá-los, estenda esta imagem e execute um `docker build`.
- Para adicionar algo a uma imagem que exija acesso root, estenda essa imagem e execute um `docker build`.

## Baixar as imagens

- As imagens do Tableau Server em um contêiner estão disponíveis para serem baixadas em nosso [repositório do Docker Hub](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Baixar a imagem Docker pré-criada do Tableau Server em um contêiner").

Use e implante essas imagens da mesma forma que faria com as imagens criadas com o programa de instalação.Para obter detalhes, consulte [Tableau Server em um contêiner](https://help.tableau.com/current/server-linux/pt-br/server-in-container.htm), [Tableau Server em um Contêiner - Usar ferramenta de configuração](https://help.tableau.com/current/server-linux/pt-br/server-in-container_setup-tool.htm), e [Tableau Server em um Container - Utilização de uma imagem](https://help.tableau.com/current/server-linux/pt-br/server-in-container_image.htm).

**Observação:** os clientes aceitam o EULA ao criar a imagem Docker do Tableau Server.Como o Tableau cria essas imagens pré-criadas, é necessário aceitar o EULA em tempo de execução.Para fazer isso, defina a variável de ambiente `ACCEPTEULA=1`.

## Instalar drivers em tempo de execução

O exemplo a seguir mostra como montar drivers JDBC em tempo de execução.Se precisar fazer mais alterações na imagem (adicionando outros drivers ou certificados), talvez queira criar uma imagem própria usando a ferramenta de configuração.Para obter mais informações, consulte [Tableau Server em um Contêiner - Usar ferramenta de configuração](https://help.tableau.com/current/server-linux/pt-br/server-in-container_setup-tool.htm).

### Instalar um driver JDBC

É possível adicionar um driver JDBC montando os arquivos do driver em tempo de execução.Também é possível fazer isso copiando-os para uma imagem estendida.

#### Montar em tempo de execução

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Extensão da imagem pré-criada

Os exemplos a seguir mostram como estender a imagem pré-criada para adicionar drivers e certificados.Se precisar fazer mais alterações na imagem, talvez queira criar uma imagem própria usando a ferramenta de configuração.Para obter mais informações, consulte [Tableau Server em um Contêiner - Usar ferramenta de configuração](https://help.tableau.com/current/server-linux/pt-br/server-in-container_setup-tool.htm).

### Instalar um driver JDBC

#### Usar um Dockerfile para instalar drivers JDBC

Este modelo instalou drivers JDBC no contêiner.

\# Template: Install JDBC Drivers in Tableau Server Container

#
# This template shows how to add JDBC drivers (Oracle, PostgreSQL, etc.)
# to a Tableau Server container.
#
# Usage:
#   1. Place JDBC .jar files in ./drivers/ directory
#   2. Build: docker build --build-arg BASE\_IMAGE=<base-image> -f 02-jdbc-drivers.Dockerfile -t tableau-server:jdbc .
#   3. Run: docker run -e LICENSE\_KEY=... -e TABLEAU\_USERNAME=... -e TABLEAU\_PASSWORD\_FILE=/etc/tableau-admin-secret \\
#           -v /path/to/password-file:/etc/tableau-admin-secret -p 8080:8080 -d tableau-server:jdbc


ARG BASE\_IMAGE=<your-tableau-server-image>
FROM ${BASE\_IMAGE}


# Switch to root to create directories and copy files
USER root


# Create directory for JDBC drivers
# Tableau Server looks for drivers in specific locations
RUN mkdir -p /opt/tableau/tableau\_driver/jdbc


# Copy JDBC driver JAR files
# Place your .jar files in a ./drivers/ directory before building
COPY ./drivers/\*.jar /opt/tableau/tableau\_driver/jdbc/


# Set proper ownership and permissions for JDBC drivers
RUN chown -R tableau:tableau /opt/tableau/tableau\_driver/jdbc && \\
   chmod 644 /opt/tableau/tableau\_driver/jdbc/\*.jar


# Switch back to tableau user
USER tableau


# Alternative approach - mount at runtime:
# docker run -v /host/drivers:/opt/tableau/tableau\_server/jdbc:ro ...

### Configurar um usuário remoto do TSM

Este modelo cria um usuário adicional que pode administrar remotamente o Tableau Server por meio do TSM (Tableau Services Manager).

\# This template creates an additional user who can remotely administer

# Tableau Server via TSM (Tableau Services Manager).
#
# Usage:
#   1. Review and modify the username/UID/GID as needed (build args)
#   2. Build: docker build --build-arg BASE\_IMAGE=<base-image> -f 03-remote-tsm-user.Dockerfile -t tableau-server:remote-admin .
#   3. Run: docker run -e LICENSE\_KEY=... -e TABLEAU\_USERNAME=... -e TABLEAU\_PASSWORD\_FILE=/etc/tableau-admin-secret \\
#           -v /path/to/password-file:/etc/tableau-admin-secret -p 8080:8080 -d tableau-server:remote-admin
#
# The TSM admin user can execute TSM commands:
#   docker exec -u tsm-admin <container-id> tsm status


ARG BASE\_IMAGE=<your-tableau-server-image>
FROM ${BASE\_IMAGE}


# Switch to root to create user
USER root


# Create a remote administrative user
# Customize these values for your environment:
ARG ADMIN\_USERNAME=tsm-admin
ARG ADMIN\_UID=2000
ARG ADMIN\_GID=2000


# Create group and user
RUN groupadd -g ${ADMIN\_GID} ${ADMIN\_USERNAME} && \\
   useradd -m -u ${ADMIN\_UID} -g ${ADMIN\_GID} -s /bin/bash ${ADMIN\_USERNAME}


# Add the user to the tsmadmin group
# This group has permissions to run TSM commands
RUN usermod -aG tsmadmin ${ADMIN\_USERNAME}


# Optional: Set up sudo access for administrative tasks
# Uncomment if you need full sudo access:
# RUN dnf install -y sudo && \\
#     echo "${ADMIN\_USERNAME} ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers.d/${ADMIN\_USERNAME} && \\
#     chmod 0440 /etc/sudoers.d/${ADMIN\_USERNAME}


# Optional: Copy SSH keys for remote access
# COPY ./ssh/authorized\_keys /home/${ADMIN\_USERNAME}/.ssh/authorized\_keys
# RUN chown -R ${ADMIN\_USERNAME}:${ADMIN\_USERNAME} /home/${ADMIN\_USERNAME}/.ssh && \\
#     chmod 700 /home/${ADMIN\_USERNAME}/.ssh && \\
#     chmod 600 /home/${ADMIN\_USERNAME}/.ssh/authorized\_keys


# Switch back to tableau user (default)
USER tableau


# To use the TSM admin user, exec into container as that user:
# docker exec -it -u tsm-admin <container-id> bash
# docker exec -u tsm-admin <container-id> tsm status

### Configurar o SSL externo com o Tableau Server

Este modelo copia os arquivos de certificado e de chave SSL para o contêiner.Depois que o servidor estiver em execução, configure o SSL usando comandos do `tsm`.

\# This template copies SSL certificate and key files into the container.


# After the server is running, SSL is configured using tsm commands via the test script.
#
# Usage:
#   1. Place certificate files in ./certs/ directory:
#      - server-cert.crt (certificate file)
#      - server-key.key (private key file)
#   2. Build: docker build --build-arg BASE\_IMAGE=<base-image> -f 04-ssl-certificates.Dockerfile -t tableau-server:with-ssl .
#   3. Run: docker run -e LICENSE\_KEY=... -e TABLEAU\_USERNAME=... -e TABLEAU\_PASSWORD\_FILE=/etc/tableau-admin-secret \\
#           -v /path/to/password-file:/etc/tableau-admin-secret -p 8443:8443 -p 8080:8080 -d tableau-server:with-ssl
#   4. After server is running, configure SSL using:
#      tsm security external-ssl enable --cert-file /opt/tableau/ssl/server-cert.crt --key-file /opt/tableau/ssl/server-key.key
#      tsm pending-changes apply


ARG BASE\_IMAGE=<your-tableau-server-image>
FROM ${BASE\_IMAGE}


# Switch to root to copy SSL files
USER root


# Create directory for SSL certificates
RUN mkdir -p /opt/tableau/ssl && \\
   chown tableau:tableau /opt/tableau/ssl && \\
   chmod 755 /opt/tableau/ssl


# Copy SSL certificate and key files
COPY certs/server-cert.crt /opt/tableau/ssl/server-cert.crt
COPY certs/server-key.key /opt/tableau/ssl/server-key.key


# Set proper permissions (readable by tableau user)
RUN chown tableau:tableau /opt/tableau/ssl/server-cert.crt /opt/tableau/ssl/server-key.key && \\
   chmod 644 /opt/tableau/ssl/server-cert.crt && \\
   chmod 600 /opt/tableau/ssl/server-key.key


# Switch back to tableau user
USER tableau

## Recursos adicionais

- [Tableau Server em um contêiner](https://help.tableau.com/current/server-linux/pt-br/server-in-container.htm)
- [Tableau Server em um Container - Utilização de uma imagem](https://help.tableau.com/current/server-linux/pt-br/server-in-container_image.htm)
- [Sobre o Tableau Server+](https://help.tableau.com/current/server-linux/pt-br/tab_server_plus_features.htm)