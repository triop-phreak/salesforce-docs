---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09a50752942e6007b302b77c4802d5817402fd58e690ce81182f36d2be3a31b4
title: Image Docker prédéfinie de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bb885a247edbfbfd468c373ff78bb4db4c129ee5ad502b3eabf6962df8794ba
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Passer au contenu principal](#main-content)

# Image Docker prédéfinie de Tableau Server

## Introduction

Depuis la version 2026.3.0, Tableau propose des images Docker prédéfinies pour Tableau Server dans un conteneur et les publie dans le registre Docker Hub.Au lieu de créer vous-même une image avec l’outil de configuration et le programme d’installation de Tableau Server, vous pouvez télécharger directement ces images.L’outil de configuration continue d’être publié à chaque version. Il est préférable pour les clients qui ont besoin de personnaliser davantage leur image.

Pour plus d’informations sur Tableau Server dans un conteneur, consultez [Tableau Server dans un conteneur](https://help.tableau.com/current/server-linux/fr-ca/server-in-container.htm).Pour obtenir des détails sur l’utilisation d’une image Docker, consultez [Tableau Server dans un conteneur - Utilisation d’une image](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_image.htm).

## Conditions préalables

Tableau Server doit disposer d’une licence Server+.Pour plus d’informations, consultez [À propos de Tableau Server+](https://help.tableau.com/current/server-linux/fr-ca/tab_server_plus_features.htm).

## Limites

- L’image de base utilisée est `redhat/ubi9`.Elle n’est pas modifiable.
- Les pilotes, les certificats et les autres fichiers requis doivent être montés lors de l’exécution.
- Certains pilotes ne peuvent pas être montés; ils doivent être installés.Pour les installer, étendez cette image et exécutez un `docker build`.
- Pour ajouter à l’image un élément nécessitant un accès root, étendez cette image et exécutez un `docker build`.

## Télécharger les images

- Vous pouvez télécharger les images de Tableau Server dans un conteneur depuis notre [référentiel Docker Hub](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Télécharger l’image Docker prédéfinie de Tableau Server dans un conteneur").

Ces images s’utilisent et se déploient de la même façon que celles que vous créez avec le programme d’installation.Pour obtenir des détails, consultez [Tableau Server dans un conteneur](https://help.tableau.com/current/server-linux/fr-ca/server-in-container.htm), [Tableau Server dans un conteneur - Utilisation de l’outil d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_setup-tool.htm), et [Tableau Server dans un conteneur - Utilisation d’une image](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_image.htm).

**Remarque :** Les clients acceptent le CLUF lors de la création de l’image Docker de Tableau Server.Comme c’est Tableau qui crée ces images prédéfinies, vous devez accepter le CLUF lors de l’exécution.Pour cela, définissez la variable d’environnement `ACCEPTEULA=1`.

## Installer les pilotes à l’exécution

L’exemple suivant montre comment monter des pilotes JDBC lors de l’exécution.Si vous devez modifier davantage l’image (ajout d’autres pilotes ou certificats), vous voudrez peut-être créer votre propre image à l’aide de l’outil de configuration.Pour plus d’informations, consultez [Tableau Server dans un conteneur - Utilisation de l’outil d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_setup-tool.htm).

### Installer un pilote JDBC

Vous pouvez ajouter un pilote JDBC en montant les fichiers du pilote lors de l’exécution.Vous pouvez également les copier dans une image étendue.

#### Monter lors de l’exécution

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Extension de l’image prédéfinie

Les exemples suivants montrent comment étendre l’image prédéfinie pour ajouter des pilotes et des certificats.Si vous devez modifier davantage l’image, vous voudrez peut-être créer votre propre image à l’aide de l’outil de configuration.Pour plus d’informations, consultez [Tableau Server dans un conteneur - Utilisation de l’outil d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_setup-tool.htm).

### Installer un pilote JDBC

#### Utiliser un Dockerfile pour installer les pilotes JDBC

Ce modèle a installé des pilotes JDBC dans le conteneur.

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

### Configurer un utilisateur TSM distant

Ce modèle crée un utilisateur supplémentaire qui peut administrer Tableau Server à distance via TSM (Tableau Services Manager).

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

### Configurer SSL externe avec Tableau Server

Ce modèle copie les fichiers de certificat et de clé SSL dans le conteneur.Après le démarrage du serveur, configurez SSL avec les commandes `tsm`.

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

## Ressources supplémentaires

- [Tableau Server dans un conteneur](https://help.tableau.com/current/server-linux/fr-ca/server-in-container.htm)
- [Tableau Server dans un conteneur - Utilisation d’une image](https://help.tableau.com/current/server-linux/fr-ca/server-in-container_image.htm)
- [À propos de Tableau Server+](https://help.tableau.com/current/server-linux/fr-ca/tab_server_plus_features.htm)