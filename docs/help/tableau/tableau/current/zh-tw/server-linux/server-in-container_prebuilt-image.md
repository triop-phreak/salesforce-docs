---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0458ef17e6fb5ae6a30838a2779eec451ffea6695db43100f8307ec512ed00ed
title: Tableau Server 預先建置的 Docker 映像
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f2b512fea128fe52a123a436fc6b412832dca91a6907fe99ee8c5ea8a3955fa
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[跳至主要內容](#main-content)

# Tableau Server 預先建置的 Docker 映像

## 簡介

從版本 2026.3.0 開始，Tableau 為容器中的 Tableau Server 提供預先建置的 Docker 映像，並將它們發佈到 Docker Hub。您可以直接下載這些映像，而無需使用設定工具和 Tableau Server 安裝程式自行建置映像。設定工具仍會針對每個版本發佈，且更適合需要對其映像進行更多自訂的客戶。

有關容器中的 Tableau Server 的詳細資訊，請參閱[容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-in-container.htm)。有關使用 Docker 映像的詳細資訊，請參閱[容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_image.htm)。

## 必要條件

Tableau Server 必須具有 Server+ 授權。有關詳情，請參閱[關於 Tableau Server+](https://help.tableau.com/current/server-linux/zh-tw/tab_server_plus_features.htm)。

## 限制

- 使用的基礎映像為 `redhat/ubi9`。無法變更。
- 任何所需的驅動程式、憑證和其他檔案都應在執行階段掛接。
- 某些驅動程式無法掛接；必須安裝。若要安裝它們，請擴充此映像，並執行 `docker build`。
- 若要在映像中新增任何需要根存取權限的內容，請擴充此映像，並執行 `docker build`。

## 下載映像

- 容器中的 Tableau Server 映像可從我們的 [Docker Hub 存放庫](https://hub.docker.com/r/tableau/tableau-server-2026.3 "下載容器中的 Tableau Server 預先建置的 Docker 映像")下載。

使用和部署這些映像的方式，就如同您使用安裝程式建立的映像一樣。有關詳細資訊，請參閱[容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-in-container.htm)、[容器中的 Tableau Server - 使用設定工具](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_setup-tool.htm)和[容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_image.htm)。

**附註：**客戶在建置 Tableau Server Docker 映像時，即接受 EULA。由於這些預先建置的映像是 Tableau 建置的，您必須在執行階段接受 EULA。若要接受，請設定環境變數 `ACCEPTEULA=1`。

## 在執行階段安裝驅動程式

以下範例顯示如何在執行階段掛接 JDBC 驅動程式。若您需要對映像進行更多變更（新增其他驅動程式或憑證），您可能想要使用設定工具建置自己的映像。有關更多資訊，請參閱[容器中的 Tableau Server - 使用設定工具](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_setup-tool.htm)。

### 安裝 JDBC 驅動程式

您可以透過在執行階段掛接驅動程式檔案來新增 JDBC 驅動程式。您也可以將它們複製到擴充映像中來執行此動作。

#### 在執行階段掛接

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## 擴充預先建置的映像

以下範例會顯示如何擴充預先建置的映像，以新增驅動程式和憑證。若您需要對映像進行更多變更，您可能想要使用設定工具來建置自己的映像。有關更多資訊，請參閱[容器中的 Tableau Server - 使用設定工具](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_setup-tool.htm)。

### 安裝 JDBC 驅動程式

#### 使用 Dockerfile 安裝 JDBC 驅動程式

此範本已在容器中安裝 JDBC 驅動程式。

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

### 設定遠端 TSM 使用者

此範本會建立可透過 TSM（Tableau 服務管理員）遠端管理 Tableau Server 的額外使用者。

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

### 透過 Tableau Server 設定外部 SSL

此範本會將 SSL 憑證和金鑰檔案複製到容器中。伺服器執行後，請使用 `tsm` 命令設定 SSL。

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

## 其他資源

- [容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server-in-container.htm)
- [容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_image.htm)
- [關於 Tableau Server+](https://help.tableau.com/current/server-linux/zh-tw/tab_server_plus_features.htm)