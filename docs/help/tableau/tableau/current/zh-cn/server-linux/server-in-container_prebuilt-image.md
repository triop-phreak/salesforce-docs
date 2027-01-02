---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9cf241d01e99cf34ef3bc8d984e77b30f0b0e9f7ae2c3d7104724c6474f959e
title: Tableau Server 预构建 Docker 映像
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0c53cb9172ea69545f256d74f1b5ec986cce1a9b438fd506417ac718775b8c0
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[跳转到主要内容](#main-content)

# Tableau Server 预构建 Docker 映像

## 简介

从版本 2026.3.0 开始，Tableau 为容器中的 Tableau Server 提供预构建的 Docker 映像，并将它们发布到 Docker Hub。无需使用设置工具和 Tableau Server 安装程序自行构建映像，您可以直接下载这些映像。设置工具仍然会针对每个版本发布，对于需要对其映像进行更多自定义的客户来说是更好的选择。

有关容器中的 Tableau Server 的详细信息，请参见[容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-in-container.htm)。有关使用 Docker 映像的详细信息，请参见[容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_image.htm)。

## 先决条件

Tableau Server 必须使用 Server+ 许可证进行授权。有关详细信息，请参见[关于 Tableau Server+](https://help.tableau.com/current/server-linux/zh-cn/tab_server_plus_features.htm)。

## 限制

- 使用的基础映像是 `redhat/ubi9`。无法更改。
- 应在运行时挂载所需的任何驱动程序、证书和其他文件。
- 某些驱动程序无法挂载；必须安装。若要安装它们，请扩展此映像并运行 `docker build`。
- 若要向映像中添加任何需要 root 访问权限的内容，请扩展此映像并运行 `docker build`。

## 下载映像

- 容器中的 Tableau Server 映像可从我们的 [Docker Hub 存储库](https://hub.docker.com/r/tableau/tableau-server-2026.3 "下载容器中的 Tableau Server 的预构建 Docker 映像")下载。

您可以像使用和部署通过安装程序创建的映像一样，使用和部署这些映像。有关详细信息，请参见[容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-in-container.htm)、[容器中的 Tableau Server - 使用设置工具](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_setup-tool.htm)和[容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_image.htm)。

**注意：**客户在构建 Tableau Server Docker 映像时接受 EULA。由于 Tableau 构建这些预构建映像，因此您必须在运行时接受 EULA。为此，请设置环境变量 `ACCEPTEULA=1`。

## 在运行时安装驱动程序

以下示例演示如何在运行时挂载 JDBC 驱动程序。如果您需要对映像进行更多更改（添加其他驱动程序或证书），您可能需要使用设置工具构建自己的映像。有关详细信息，请参见[容器中的 Tableau Server - 使用设置工具](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_setup-tool.htm)。

### 安装 JDBC 驱动程序

您可以通过在运行时挂载驱动程序文件来添加 JDBC 驱动程序。您也可以通过将它们复制到扩展映像中来实现。

#### 在运行时挂载

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## 扩展预构建映像

以下示例演示如何扩展预构建映像以添加驱动程序和证书。如果您需要对映像进行更多更改，您可能希望使用设置工具构建自己的映像。有关详细信息，请参见[容器中的 Tableau Server - 使用设置工具](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_setup-tool.htm)。

### 安装 JDBC 驱动程序

#### 使用 Dockerfile 安装 JDBC 驱动程序

此模板在容器中安装了 JDBC 驱动程序。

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

### 设置 TSM 远程用户

此模板创建一个可通过 TSM（Tableau 服务管理器）远程管理 Tableau Server 的附加用户。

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

### 为 Tableau Server 配置外部 SSL

此模板将 SSL 证书和密钥文件复制到容器中。服务器运行后，使用 `tsm` 命令配置 SSL。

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

## 其他资源

- [容器中的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-in-container.htm)
- [容器中的 Tableau Server - 使用映像](https://help.tableau.com/current/server-linux/zh-cn/server-in-container_image.htm)
- [关于 Tableau Server+](https://help.tableau.com/current/server-linux/zh-cn/tab_server_plus_features.htm)