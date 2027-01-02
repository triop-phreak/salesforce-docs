---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dec06b6b339f79e96392db5f82bfd3831bd5a749fea4716f80f5c83962cae836
title: 事前に作成された Tableau Server の Docker イメージ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3ef3070943acb3f7b5ef02f759cc95662c3a5b28397474aae060b91b73ee5c6
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[メイン コンテンツに進む](#main-content)

# 事前に作成された Tableau Server の Docker イメージ

## 概要

バージョン 2026.3.0 以降、Tableau では、コンテナ内の Tableau Server 用に、事前に作成された Docker イメージを提供し、Docker Hub にパブリッシュします。セットアップ ツールや Tableau Server インストーラーを使用して自分でイメージを作成しなくても、これらのイメージを直接ダウンロードできます。セットアップ ツールは、各リリースで引き続き公開されており、イメージをさらにカスタマイズする必要があるお客様に適しています。

コンテナ内の Tableau Server の詳細については、[Tableau Server in a Container](https://help.tableau.com/current/server-linux/ja-jp/server-in-container.htm)を参照してください。Docker イメージの使用に関する詳細については、[Tableau Server in a Container - イメージの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_image.htm)を参照してください。

## 前提条件

Tableau Server は Server+ のライセンスが付与されている必要があります。詳細については、[Tableau Server+ について](https://help.tableau.com/current/server-linux/ja-jp/tab_server_plus_features.htm)を参照してください。

## 制限事項

- 使用されるベース イメージは `redhat/ubi9` です。これは変更できません。
- ドライバー、証明書などの必要なファイルは、実行時にマウントする必要があります。
- 一部のドライバーはマウントできず、インストールする必要があります。それらをインストールするには、このイメージを拡張して `docker build` を実行します。
- ルート権限でのアクセスが必要なものをイメージに追加するには、このイメージを拡張して `docker build` を実行します。

## イメージのダウンロード

- コンテナ内の Tableau Server のイメージは、[Docker Hub リポジトリ](https://hub.docker.com/r/tableau/tableau-server-2026.3 "コンテナ内の Tableau Server の事前に作成された Docker イメージのダウンロード")からダウンロードできます。

これらのイメージは、セットアップ プログラムを使用して作成したイメージと同じように使用し、デプロイします。詳細については、[Tableau Server in a Container](https://help.tableau.com/current/server-linux/ja-jp/server-in-container.htm)、[Tableau Server in a Container - セットアップ ツールの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_setup-tool.htm)、[Tableau Server in a Container - イメージの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_image.htm)を参照してください。

**注:** お客様は、Tableau Server Docker イメージを作成する際、EULA に同意するものとします。Tableau はこれらの事前に作成されたイメージをビルドするため、お客様は実行時に EULA に同意する必要があります。これを行うには、環境変数 `ACCEPTEULA=1` を設定します。

## 実行時にドライバーをインストールする

次の例は、実行時に JDBC ドライバーをマウントする方法を示しています。イメージにさらに変更を加える (他のドライバーや証明書を追加する) 必要がある場合は、セットアップ ツールを使用して独自のイメージを構築することもできます。詳細については、[Tableau Server in a Container - セットアップ ツールの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_setup-tool.htm)を参照してください。

### JDBC ドライバーのインストール

JDBC ドライバーを追加するには、実行時にドライバー ファイルをマウントします。拡張イメージにコピーして行うこともできます。

#### 実行時にマウントする

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## 事前に作成されたイメージの拡張

次の例では、事前に作成されたイメージを拡張して、ドライバーと証明書を追加する方法を示します。イメージにさらに変更を加える必要がある場合は、セットアップ ツールを使用して独自のイメージを構築することもできます。詳細については、[Tableau Server in a Container - セットアップ ツールの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_setup-tool.htm)を参照してください。

### JDBC ドライバーのインストール

#### Docker ファイルを使用して JDBC ドライバーをインストールする

このテンプレートにより、コンテナに JDBC ドライバーがインストールされます。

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

### リモート TSM ユーザーを設定する

このテンプレートにより、TSM (Tableau Services Manager) を通じて Tableau Server をリモートで管理できる追加のユーザーが作成されます。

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

### Tableau Server で外部 SSL を設定する

このテンプレートにより、SSL 証明書とキー ファイルがコンテナにコピーされます。サーバーが起動したら、`tsm` コマンドを使用して SSL を設定します。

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

## その他のリソース

- [Tableau Server in a Container](https://help.tableau.com/current/server-linux/ja-jp/server-in-container.htm)
- [Tableau Server in a Container - イメージの使用](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_image.htm)
- [Tableau Server+ について](https://help.tableau.com/current/server-linux/ja-jp/tab_server_plus_features.htm)