---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f6e902879a4953eefa09fc8bde1a3a13c12751d40ae78274e245c21bb31e7b8
title: Vorgefertigtes Docker-Image von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ebb7ded11bcc69fc9669bc08b5293028049173d61684c957b8d6c255eaeb260
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Zum Hauptinhalt springen](#main-content)

# Vorgefertigtes Docker-Image von Tableau Server

## Einführung

Ab Version 2026.3.0 bietet Tableau vorgefertigte Docker-Images für Tableau Server in einem Container an und veröffentlicht sie in Docker Hub.Anstatt selbst ein Image mit dem Setup-Tool und dem Tableau Server-Installationsprogramm zu erstellen, können Sie diese Images direkt herunterladen.Das Setup-Tool wird weiterhin für jede Version veröffentlicht und empfiehlt sich für Kunden, die mehr Anpassungen an ihrem Image benötigen.

Weitere Informationen über Tableau Server in einem Container finden Sie unter [Tableau Server in einem Container](https://help.tableau.com/current/server-linux/de-de/server-in-container.htm).Ausführliche Informationen über die Verwendung eines Docker-Images finden Sie unter [Tableau Server in einem Container – Verwenden eines Images](https://help.tableau.com/current/server-linux/de-de/server-in-container_image.htm).

## Voraussetzungen

Tableau Server muss mit einer Server+-Lizenz lizenziert sein.Weitere Informationen finden Sie unter [Über Tableau Server+](https://help.tableau.com/current/server-linux/de-de/tab_server_plus_features.htm).

## Einschränkungen

- Als Basis-Image dient `redhat/ubi9`.Es kann nicht geändert werden.
- Alle benötigten Treiber, Zertifikate und sonstigen Dateien sollten während der Laufzeit eingebunden werden.
- Einige Treiber können nicht eingebunden werden; sie müssen installiert werden.Um sie zu installieren, erweitern Sie dieses Image, und führen Sie `docker build` aus.
- Wenn Sie einem Image etwas hinzufügen möchten, das Root-Zugriff erfordert, erweitern Sie dieses Image, und führen Sie einen `docker build` aus.

## Herunterladen der Images

- Die Images von Tableau Server in einem Container können von unserem [Docker Hub-Repository](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Herunterladen des vorgefertigten Docker-Images von Tableau Server in einem Container") heruntergeladen werden.

Verwenden und stellen Sie diese Images genauso bereit wie Images, die mit dem Setup-Programm erstellt wurden.Weitere Informationen finden Sie unter [Tableau Server in einem Container](https://help.tableau.com/current/server-linux/de-de/server-in-container.htm), [Tableau Server in einem Container – Verwendung des Einrichtungstools](https://help.tableau.com/current/server-linux/de-de/server-in-container_setup-tool.htm)und [Tableau Server in einem Container – Verwenden eines Images](https://help.tableau.com/current/server-linux/de-de/server-in-container_image.htm).

**Hinweis:** Kunden akzeptieren die EULA während der Erstellung des Tableau Server-Docker-Images.Da Tableau diese vorgefertigten Images erstellt, müssen Sie die EULA zur Laufzeit akzeptieren.Zu diesem Zweck müssen Sie die Umgebungsvariable `ACCEPTEULA=1` festlegen.

## Installieren von Treibern zur Laufzeit

Das folgende Beispiel zeigt, wie JDBC-Treiber zur Laufzeit eingebunden werden.Wenn Sie weitere Änderungen an dem Image vornehmen müssen (andere Treiber oder Zertifikate hinzufügen), können Sie lieber mit dem Setup-Tool Ihr eigenes Image erstellen.Weitere Informationen finden Sie unter [Tableau Server in einem Container – Verwendung des Einrichtungstools](https://help.tableau.com/current/server-linux/de-de/server-in-container_setup-tool.htm).

### Installieren eines JDBC-Treibers

Sie können einen JDBC-Treiber hinzufügen, indem Sie die Treiberdateien zur Laufzeit einbinden.Sie können dies auch tun, indem Sie sie in ein erweitertes Image kopieren.

#### Einbinden zur Laufzeit

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Erweitern des vorgefertigten Images

Die folgenden Beispiele zeigen, wie Sie das vorgefertigte Image erweitern, um Treiber und Zertifikate hinzuzufügen.Wenn Sie weitere Änderungen an dem Image vornehmen müssen, möchten Sie vielleicht mit dem Setup-Tool Ihr eigenes Image erstellen.Weitere Informationen finden Sie unter [Tableau Server in einem Container – Verwendung des Einrichtungstools](https://help.tableau.com/current/server-linux/de-de/server-in-container_setup-tool.htm).

### Installieren eines JDBC-Treibers

#### Verwenden einer Docker-Datei zum Installieren von JDBC-Treibern

Mithilfe dieser Vorlage wurden JDBC-Treiber in dem Container installiert.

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

### Einrichten eines Remoten-TSM-Benutzers

Mit dieser Vorlage wird ein zusätzlicher Benutzer erstellt, der Tableau Server über TSM (Tableau Services Manager) remote verwalten kann.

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

### Konfigurieren von externem SSL mit Tableau Server

Diese Vorlage kopiert SSL-Zertifikat- und Schlüsseldateien in den Container.Nachdem der Server ausgeführt wird, konfigurieren Sie SSL mithilfe von `tsm`\-Befehlen.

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

## Zusätzliche Ressourcen

- [Tableau Server in einem Container](https://help.tableau.com/current/server-linux/de-de/server-in-container.htm)
- [Tableau Server in einem Container – Verwenden eines Images](https://help.tableau.com/current/server-linux/de-de/server-in-container_image.htm)
- [Über Tableau Server+](https://help.tableau.com/current/server-linux/de-de/tab_server_plus_features.htm)