---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60b240d8470185cc3be19d893dce455ac02154c6861074a522ff79ca85c5cc2e
title: Immagine Docker predefinita per Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 257d08e6a0ac9e23cd071f0df0c45de3a22111660bfc3ae79555f745d5f9858b
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Passa al contenuto principale](#main-content)

# Immagine Docker predefinita per Tableau Server

## Introduzione

A partire dalla versione 2026.3.0, Tableau fornisce immagini Docker predefinite per Tableau Server in un contenitore e le pubblica in Docker Hub.Invece di creare un’immagine autonomamente con lo strumento di configurazione e il programma di installazione di Tableau Server, puoi scaricare direttamente queste immagini.Lo strumento di configurazione viene ancora pubblicato per ogni versione ed è la soluzione preferibile per i clienti che necessitano di una maggiore personalizzazione per la propria immagine.

Per maggiori informazioni su Tableau Server in un contenitore, consulta [Tableau Server in un contenitore](https://help.tableau.com/current/server-linux/it-it/server-in-container.htm).Per i dettagli sull’utilizzo di un’immagine Docker, consulta [Tableau Server in un contenitore - Utilizzo di un’immagine](https://help.tableau.com/current/server-linux/it-it/server-in-container_image.htm).

## Prerequisiti

Tableau Server deve disporre di una licenza Server+.Per maggiori informazioni, consulta [Informazioni su Tableau Server+](https://help.tableau.com/current/server-linux/it-it/tab_server_plus_features.htm).

## Limitazioni

- L’immagine di base utilizzata è `redhat/ubi9`.Non può essere modificata.
- Eventuali driver, certificati e altri file necessari devono essere montati durante il runtime.
- Alcuni driver non possono essere montati e devono essere installati.Per installarli, estendi questa immagine ed esegui un comando `docker build`.
- Per aggiungere a un’immagine qualsiasi elemento che richiede l’accesso root, estendi questa immagine ed esegui un comando `docker build`.

## Scaricare le immagini

- Puoi scaricare le immagini di Tableau Server in un contenitore dal nostro [repository Hub di Docker](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Scaricare l’immagine Docker predefinita per Tableau Server in un contenitore").

Utilizza e distribuisci queste immagini proprio come faresti con le immagini create con il programma di installazione.Per dettagli, consulta [Tableau Server in un contenitore](https://help.tableau.com/current/server-linux/it-it/server-in-container.htm), [Tableau Server in un contenitore - Utilizzo dello strumento di configurazione](https://help.tableau.com/current/server-linux/it-it/server-in-container_setup-tool.htm), e [Tableau Server in un contenitore - Utilizzo di un’immagine](https://help.tableau.com/current/server-linux/it-it/server-in-container_image.htm).

**Nota:** i clienti accettano il Contratto di licenza con l’utente finale durante la creazione dell’immagine Docker per Tableau Server.Poiché Tableau crea queste immagini predefinite, devi accettare il Contratto di licenza con l’utente finale durante il runtime.A questo scopo, imposta la variabile di ambiente `ACCEPTEULA=1`.

## Installare i driver durante il runtime

L’esempio seguente mostra come montare i driver JDBC durante il runtime.Se devi apportare ulteriori modifiche all’immagine (aggiungendo altri driver o certificati), potresti voler creare la tua immagine utilizzando lo strumento di configurazione.Per maggiori informazioni, consulta [Tableau Server in un contenitore - Utilizzo dello strumento di configurazione](https://help.tableau.com/current/server-linux/it-it/server-in-container_setup-tool.htm).

### Installare un driver JDBC

Puoi aggiungere un driver JDBC montando i file del driver durante il runtime.Puoi farlo anche copiandoli in un’immagine estesa.

#### Eseguire il montaggio durante il runtime

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Estensione dell’immagine predefinita

Gli esempi seguenti mostrano come estendere l’immagine predefinita per aggiungere driver e certificati.Se devi apportare ulteriori modifiche all’immagine, potresti voler creare la tua immagine utilizzando lo strumento di configurazione.Per maggiori informazioni, consulta [Tableau Server in un contenitore - Utilizzo dello strumento di configurazione](https://help.tableau.com/current/server-linux/it-it/server-in-container_setup-tool.htm).

### Installare un driver JDBC

#### Utilizzare un Dockerfile per installare i driver JDBC

Questo modello ha installato i driver JDBC nel contenitore.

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

### Configurare un utente remoto di TSM

Questo modello consente di creare un utente aggiuntivo che può amministrare Tableau Server da remoto tramite TSM (Tableau Services Manager).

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

### Configurare SSL esterno con Tableau Server

Questo modello consente di copiare il certificato SSL e i file chiave nel contenitore.Una volta che il server è in esecuzione, configura SSL utilizzando i comandi `tsm`.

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

## Risorse aggiuntive

- [Tableau Server in un contenitore](https://help.tableau.com/current/server-linux/it-it/server-in-container.htm)
- [Tableau Server in un contenitore - Utilizzo di un’immagine](https://help.tableau.com/current/server-linux/it-it/server-in-container_image.htm)
- [Informazioni su Tableau Server+](https://help.tableau.com/current/server-linux/it-it/tab_server_plus_features.htm)