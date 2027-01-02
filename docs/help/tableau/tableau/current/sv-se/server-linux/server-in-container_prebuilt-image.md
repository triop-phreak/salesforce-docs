---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41f4b3708dce0e6a98d94b760807901d258bf7a8bd969c0679b3ac0120f5cc71
title: Färdig Docker-avbildning för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b98c7b7202df305dab3239374e62c090ed4bfc9641e4e7d579969627816da156
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Hoppa till huvudinnehåll](#main-content)

# Färdig Docker-avbildning för Tableau Server

## Introduktion

Från och med version 2026.3.0 tillhandahåller Tableau färdiga Docker-avbildningar för Tableau Server i en behållare och publicerar dem till Docker Hub.I stället för att bygga en avbildning själv med installationsverktyget och installationsprogrammet för Tableau Server kan du ladda ner de här avbildningarna direkt.Installationsverktyget publiceras fortfarande för varje version och passar bättre för kunder som behöver anpassa en avbildning ytterligare.

Mer information om Tableau Server i en behållare finns i [Tableau Server i en container](https://help.tableau.com/current/server-linux/sv-se/server-in-container.htm).Mer information om hur du använder en Docker-avbildning finns i [Tableau Server i en container - Hur man använder en avbildning](https://help.tableau.com/current/server-linux/sv-se/server-in-container_image.htm).

## Förutsättningar

Tableau Server måste licensieras med en Server+-licens.Mer information finns i [Om Tableau Server+](https://help.tableau.com/current/server-linux/sv-se/tab_server_plus_features.htm).

## Begränsningar

- Basavbildningen som används är `redhat/ubi9`.Detta kan inte ändras.
- Eventuella drivrutiner, certifikat och andra filer som behövs bör monteras under körning.
- Vissa drivrutiner kan inte monteras, utan måste installeras.Installera dem genom att utöka den här avbildningen och köra en `docker build`.
- Om du vill lägga till något i en avbildning som kräver rotåtkomst utökar du den här avbildningen och kör en `docker build`.

## Ladda ner avbildningarna

- Avbildningarna för Tableau Server i en behållare kan laddas ner från vår [Docker Hub-lagringsplats](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Ladda ner den färdiga Docker-avbildningen av Tableau Server i en behållare").

Använd och driftsätt de här avbildningarna på samma sätt som avbildningar som skapats med installationsprogrammet.Mer information finns i [Tableau Server i en container](https://help.tableau.com/current/server-linux/sv-se/server-in-container.htm), [Tableau Server i en container - Använda installationsverktyget](https://help.tableau.com/current/server-linux/sv-se/server-in-container_setup-tool.htm) och [Tableau Server i en container - Hur man använder en avbildning](https://help.tableau.com/current/server-linux/sv-se/server-in-container_image.htm).

**Obs!** Som kund godkänner du slutanvändaravtalet (EULA) när du bygger Docker-avbildningen för Tableau Server.Eftersom Tableau konstruerar de här färdiga avbildningarna måste du godkänna slutanvändaravtalet vid körning.Det gör du genom att ställa in miljövariabeln `ACCEPTEULA=1`.

## Installera drivrutiner vid körning

Följande exempel visar hur du monterar JDBC-drivrutiner vid körning.Om du behöver göra fler ändringar i avbildningen (lägga till andra drivrutiner eller certifikat) kanske du vill bygga en egen avbildning med hjälp av installationsverktyget.Mer information finns i [Tableau Server i en container - Använda installationsverktyget](https://help.tableau.com/current/server-linux/sv-se/server-in-container_setup-tool.htm).

### Installera en JDBC-drivrutin

Du kan lägga till en JDBC-drivrutin genom att montera drivrutinsfilerna vid körning.Du kan också göra det genom att kopiera dem till en utökad avbildning.

#### Montera vid körning

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Utöka den färdiga avbildningen

Följande exempel visar hur du utökar den färdiga avbildningen för att lägga till drivrutiner och certifikat.Om du behöver göra fler ändringar i avbildningen vill du kanske bygga en egen avbildning med hjälp av installationsverktyget.Mer information finns i [Tableau Server i en container - Använda installationsverktyget](https://help.tableau.com/current/server-linux/sv-se/server-in-container_setup-tool.htm).

### Installera en JDBC-drivrutin

#### Använda en Docker-fil för att installera JDBC-drivrutiner

Den här mallen installerar JDBC-drivrutiner i behållaren.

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

### Konfigurera en TSM-fjärranvändare

Den här mallen skapar en extra användare som kan fjärradministrera Tableau Server via TSM (Tableau Services Manager).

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

### Konfigurera extern SSL med Tableau Server

Den här mallen kopierar SSL-certifikat och nyckelfiler till behållaren.När servern är igång konfigurerar du SSL med `tsm`\-kommandon.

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

## Ytterligare resurser

- [Tableau Server i en container](https://help.tableau.com/current/server-linux/sv-se/server-in-container.htm)
- [Tableau Server i en container - Hur man använder en avbildning](https://help.tableau.com/current/server-linux/sv-se/server-in-container_image.htm)
- [Om Tableau Server+](https://help.tableau.com/current/server-linux/sv-se/tab_server_plus_features.htm)