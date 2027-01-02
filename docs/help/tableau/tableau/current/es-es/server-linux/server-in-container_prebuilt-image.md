---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62126d535543dc4b21f915efad4115f2b1797966b885b40989ea13e37dc1e1f0
title: Imagen de Docker precompilada de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfcaaac6e0f9bac94fb5b8c6bd55643254c0c6d5c1d8b9e00a3b8af6d0c7f7fe
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[Saltar al contenido principal](#main-content)

# Imagen de Docker precompilada de Tableau Server

## Introducción

A partir de la versión 2026.3.0, Tableau proporciona imágenes de Docker precompiladas para Tableau Server en un contenedor y los publica en Docker Hub.En lugar de crear una imagen usted mismo con la herramienta de configuración y el instalador de Tableau Server, puede descargar estas imágenes directamente.La herramienta de configuración se sigue publicando para cada versión y es preferible para los clientes que necesitan una mayor personalización de su imagen.

Para obtener más información sobre Tableau Server en un contenedor, consulte [Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container.htm).Para obtener información detallada sobre el uso de una imagen de Docker, consulte [Usar una imagen de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_image.htm).

## Requisitos previos

Tableau Server debe contar con una licencia Server+.Para obtener más información, consulte [Acerca de Tableau Server+](https://help.tableau.com/current/server-linux/es-es/tab_server_plus_features.htm).

## Limitaciones

- La imagen base utilizada es `redhat/ubi9`.No se puede cambiar.
- Los controladores, certificados y otros archivos necesarios deben montarse durante el tiempo de ejecución.
- Algunos controladores no se pueden montar; deben instalarse.Para instalarlos, extienda esta imagen y ejecute un `docker build`.
- Para añadir cualquier elemento a una imagen que requiera acceso raíz, extienda esta imagen y ejecute un `docker build`.

## Descargar las imágenes

- Las imágenes de Tableau Server en un contenedor se pueden descargar desde nuestro [repositorio de Docker Hub](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Descargar la imagen de Docker prediseñada de Tableau Server en un contenedor").

Utilice e implemente estas imágenes del mismo modo que lo haría con las creadas con el programa de instalación.Para obtener más información, consulte [Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container.htm), [Herramienta de configuración de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_setup-tool.htm)y [Usar una imagen de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_image.htm).

**Nota:** Los clientes aceptan el EULA al crear la imagen de Docker de Tableau Server.Dado que Tableau crea estas imágenes precompiladas, debe aceptar el EULA en tiempo de ejecución.Para ello, establezca la variable de entorno `ACCEPTEULA=1`.

## Instalar controladores en tiempo de ejecución

El siguiente ejemplo muestra cómo montar controladores JDBC en tiempo de ejecución.Si necesita realizar más cambios en la imagen (añadir otros controladores o certificados), es posible que desee crear su propia imagen con la herramienta de configuración.Para obtener más información, consulte [Herramienta de configuración de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_setup-tool.htm).

### Instalar un controlador JDBC

Puede añadir un controlador JDBC montando los archivos del controlador en tiempo de ejecución.También puede hacerlo copiándolos en una imagen extendida.

#### Montar en tiempo de ejecución

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## Extender la imagen prediseñada

Los siguientes ejemplos muestran cómo ampliar la imagen prediseñada para añadir controladores y certificados.Si necesita realizar más cambios en la imagen, es posible que desee crear su propia imagen con la herramienta de configuración.Para obtener más información, consulte [Herramienta de configuración de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_setup-tool.htm).

### Instalar un controlador JDBC

#### Usar un Dockerfile para instalar controladores JDBC

Esta plantilla instaló controladores JDBC en el contenedor.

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

### Configurar un usuario remoto de TSM

Esta plantilla crea un usuario adicional que puede administrar Tableau Server de forma remota mediante TSM (Tableau Services Manager).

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

### Configurar SSL externo con Tableau Server

Esta plantilla copia el certificado SSL y los archivos de clave en el contenedor.Una vez que el servidor esté en funcionamiento, configure SSL mediante comandos de `tsm`.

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

## Recursos adicionales

- [Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container.htm)
- [Usar una imagen de Tableau Server en un contenedor](https://help.tableau.com/current/server-linux/es-es/server-in-container_image.htm)
- [Acerca de Tableau Server+](https://help.tableau.com/current/server-linux/es-es/tab_server_plus_features.htm)