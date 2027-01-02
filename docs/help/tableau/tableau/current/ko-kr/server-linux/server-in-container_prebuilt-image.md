---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 516e9a1ac14abd8372398b7ec288adc5699ed58d22f63f1e8ffadec9954a8787
title: Tableau Server 사전 구축 Docker 이미지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeee7dee590998fa0fab69c952e023fe0149d44888e7d83805e3702651dc734a
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 사전 구축 Docker 이미지

## 소개

버전 2026.3.0부터 Tableau는 Tableau Server 컨테이너에 대해 사전 구축된 Docker 이미지를 제공하고 Docker Hub에 게시합니다.설정 도구와 Tableau Server 설치 프로그램을 사용하여 직접 이미지를 구축하는 대신 이러한 이미지를 바로 다운로드할 수 있습니다.설정 도구는 각 릴리스마다 계속 게시되며 이미지를 더 많이 사용자 지정해야 하는 고객에게 적합합니다.

Tableau Server 컨테이너에 대한 자세한 내용은 [Tableau Server 컨테이너](https://help.tableau.com/current/server-linux/ko-kr/server-in-container.htm)를 참조하십시오.Docker 이미지 사용에 대한 자세한 내용은 [Tableau Server 컨테이너 - 이미지 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_image.htm)을 참조하십시오.

## 필수 요건

Tableau Server에는 Server+ 라이선스가 부여되어야 합니다.자세한 내용은 [Tableau Server+ 정보](https://help.tableau.com/current/server-linux/ko-kr/tab_server_plus_features.htm)를 참조하십시오.

## 제한 사항

- 사용되는 기본 이미지는 `redhat/ubi9`입니다.이는 변경할 수 없습니다.
- 필요한 모든 드라이버, 인증서 및 기타 파일은 런타임 중에 마운트해야 합니다.
- 일부 드라이버는 마운트할 수 없고 반드시 설치해야 합니다.설치하려면 이 이미지를 확장하고 `docker build`를 실행합니다.
- 루트 액세스가 필요한 항목을 이미지에 추가하려면 이 이미지를 확장하고 `docker build`를 실행합니다.

## 이미지 다운로드

- Tableau Server 컨테이너 이미지는 [Docker Hub 리포지토리](https://hub.docker.com/r/tableau/tableau-server-2026.3 "Tableau Server 컨테이너의 사전 구축된 Docker 이미지 다운로드")에서 다운로드할 수 있습니다.

설치 프로그램을 사용하여 만든 이미지와 마찬가지로 사전 구축된 이미지를 사용하고 배포할 수 있습니다.자세한 내용은 다음을 참조하십시오. [Tableau Server 컨테이너](https://help.tableau.com/current/server-linux/ko-kr/server-in-container.htm), [Tableau Server 컨테이너 - 설정 도구 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_setup-tool.htm) 및 [Tableau Server 컨테이너 - 이미지 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_image.htm).

**참고:** 고객은 Tableau Server Docker 이미지를 구축하는 과정에서 EULA에 동의합니다.Tableau에서 이러한 이미지를 사전 구축하는 경우에는 고객이 런타임에 EULA에 동의해야 합니다.이를 위해서는 환경 변수 `ACCEPTEULA=1`을 설정해야 합니다.

## 런타임에 드라이버 설치

다음 예에서는 런타임에 JDBC 드라이버를 마운트하는 방법을 보여 줍니다.다른 드라이버 또는 인증서를 추가하는 등 이미지를 추가로 변경해야 하는 경우에는 설정 도구를 사용하여 자체 이미지를 구축할 수도 있습니다.자세한 내용은 [Tableau Server 컨테이너 - 설정 도구 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_setup-tool.htm)을 참조하십시오.

### JDBC 드라이버 설치

런타임에 드라이버 파일을 마운트하여 JDBC 드라이버를 추가할 수 있습니다.또한 확장된 이미지에 파일을 복사하여 추가할 수도 있습니다.

#### 런타임에 마운트

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## 사전 구축된 이미지 확장

다음 예에서는 드라이버 및 인증서를 추가하는 방식으로 사전 구축된 이미지를 확장하는 방법을 보여줍니다.이미지를 추가로 변경해야 하는 경우에는 설정 도구를 사용하여 자체 이미지를 구축할 수도 있습니다.자세한 내용은 [Tableau Server 컨테이너 - 설정 도구 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_setup-tool.htm)을 참조하십시오.

### JDBC 드라이버 설치

#### Dockerfile을 사용하여 JDBC 드라이버 설치

다음 템플릿은 컨테이너에 JDBC 드라이버를 설치합니다.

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

### 원격 TSM 사용자 설정

다음 템플릿은 TSM(Tableau 서비스 관리자)을 통해 Tableau Server를 원격으로 관리할 수 있는 추가 사용자를 생성합니다.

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

### Tableau Server에서 외부 SSL 구성

다음 템플릿은 SSL 인증서 및 키 파일을 컨테이너에 복사합니다.서버가 실행된 후 `tsm` 명령을 사용하여 SSL을 구성하십시오.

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

## 추가 리소스

- [Tableau Server 컨테이너](https://help.tableau.com/current/server-linux/ko-kr/server-in-container.htm)
- [Tableau Server 컨테이너 - 이미지 사용](https://help.tableau.com/current/server-linux/ko-kr/server-in-container_image.htm)
- [Tableau Server+ 정보](https://help.tableau.com/current/server-linux/ko-kr/tab_server_plus_features.htm)