---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc9826054327fd11baafebd9f16cce6e28fefb3e7684246a75f89785ccce76e0
title: Kant-en-klare Docker-image in Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c52a8bb831231018b121dec8fd3ff34d585e8a047c532253e1a291b8c65806d
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kant-en-klare Docker-image in Tableau Server

## Inleiding

Vanaf versie 2026.3.0 biedt Tableau kant-en-klare Docker-images voor Tableau Server in een container en publiceert deze op Docker Hub.In plaats van zelf een image te bouwen met de set-uptool en het Tableau Server-installatieprogramma, kunt u deze images rechtstreeks downloaden.De set-uptool wordt nog steeds voor elke release gepubliceerd en is geschikter voor klanten die hun image verregaand moeten aanpassen.

Zie [Tableau Server in een container](https://help.tableau.com/current/server-linux/nl-nl/server-in-container.htm) voor meer informatie over Tableau Server in een container.Zie [Tableau Server in een container - Een afbeelding gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_image.htm) voor meer informatie over het gebruik van een Docker-image.

## Vereisten

Voor Tableau Server moet een Server+-licentie zijn verstrekt.Zie [Over Tableau Server+](https://help.tableau.com/current/server-linux/nl-nl/tab_server_plus_features.htm) voor meer informatie.

## Beperkingen

- `redhat/ubi9` is de gebruikte basisismage.Dit kan niet worden gewijzigd.
- Alle benodigde stuurprogramma's, certificaten en andere bestanden moeten tijdens runtime worden gekoppeld.
- Sommige stuurprogramma's kunnen niet worden gekoppeld en moeten worden geïnstalleerd.U installeert ze door deze image uit te breiden en een `docker build` uit te voeren.
- Als u iets aan een image wilt toevoegen waarvoor root-toegang vereist is, breidt u deze image uit en voert u een `docker build` uit.

## De images downloaden

- De Tableau Server in een container-images kunnen worden gedownload van onze: [Docker Hub-opslagplaats](https://hub.docker.com/r/tableau/tableau-server-2026.3 "De kant-en-klare Docker-image van Tableau Server in een container downloaden").

Gebruik en implementeer deze images precies zo als images die met het installatieprogramma zijn gemaakt.Zie [Tableau Server in een container](https://help.tableau.com/current/server-linux/nl-nl/server-in-container.htm), [Tableau Server in een container – De set-up-tool gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_setup-tool.htm) en [Tableau Server in een container - Een afbeelding gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_image.htm) voor meer informatie.

**Opmerking:** klanten accepteren de gebruikersovereenkomst voor de eindgebruiker tijdens het samenstellen van de Tableau Server Docker-image.U dient de gebruikersovereenkomst voor de eindgebruiker te accepteren tijdens runtime omdat Tableau deze kant-en-klare images opstelt.Hiervoor stelt u de omgevingsvariabele `ACCEPTEULA=1` in.

## Stuurprogramma's installeren tijdens runtime

Het volgende voorbeeld laat zien hoe u JDBC-stuurprogramma's koppelt tijdens runtime.Als u meer wijzigingen in de image moet aanbrengen (andere stuurprogramma's of certificaten toevoegen), kunt u uw eigen image samenstellen met behulp van de set-uptool.Zie [Tableau Server in een container – De set-up-tool gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_setup-tool.htm) voor meer informatie.

### Een JDBC-stuurprogramma installeren

U kunt een JDBC-stuurprogramma toevoegen door de stuurprogrammabestanden tijdens runtime te koppelen.U kunt dit ook doen door ze te kopiëren naar een uitgebreide image.

#### Koppelen tijdens runtime

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## De kant-en-klare image uitbreiden

De volgende voorbeelden laten zien hoe u de kant-en-klare image kunt uitbreiden en er drivers en certificaten aan kunt toevoegen.Als u meer wijzigingen in de image moet aanbrengen, kunt u uw eigen image samenstellen met behulp van de set-uptool.Zie [Tableau Server in een container – De set-up-tool gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_setup-tool.htm) voor meer informatie.

### Een JDBC-stuurprogramma installeren

#### Een dockerbestand gebruiken om JDBC-stuurprogramma's te installeren

Met deze sjabloon worden de JDBC-stuurprogramma's in de container geïnstalleerd.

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

### Een externe TSM-gebruiker instellen

Met deze sjabloon maakt u een extra gebruiker die Tableau Server op afstand kan beheren via TSM (Tableau Services Manager).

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

### Externe SSL configureren met Tableau Server

Met deze sjabloon kopieert u SSL-certificaat- en sleutelbestanden naar de container.Nadat de server wordt uitgevoerd, configureert u SSL met `tsm`\-opdrachten.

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

## Aanvullende bronnen

- [Tableau Server in een container](https://help.tableau.com/current/server-linux/nl-nl/server-in-container.htm)
- [Tableau Server in een container - Een afbeelding gebruiken](https://help.tableau.com/current/server-linux/nl-nl/server-in-container_image.htm)
- [Over Tableau Server+](https://help.tableau.com/current/server-linux/nl-nl/tab_server_plus_features.htm)