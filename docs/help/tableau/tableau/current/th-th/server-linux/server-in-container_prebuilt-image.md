---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2e143a84f30efa56ac58cf7a8b015fa733783ef8483ad17cd1db1fe4a53c178
title: อิมเมจ Docker ที่สร้างไว้ล่วงหน้าของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-in-container_prebuilt-image.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-in-container_prebuilt-image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63b07cf6e99e5817fd1665bd2559748fbc1d52642dfc14c3a1dc60d787f27672
description: Download and extend the pre-built Tableau Server Docker images that Tableau builds and publishes to Docker Hub.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อิมเมจ Docker ที่สร้างไว้ล่วงหน้าของ Tableau Server

## บทนำ

ตั้งแต่เวอร์ชัน 2026.3.0 เป็นต้นไป Tableau จะมอบอิมเมจ Docker ที่สร้างไว้ล่วงหน้าสำหรับ Tableau Server ในคอนเทนเนอร์ และเผยแพร่ไปยัง Docker Hubแทนที่จะสร้างอิมเมจด้วยตนเองโดยใช้เครื่องมือตั้งค่าและตัวติดตั้ง Tableau Server คุณสามารถดาวน์โหลดอิมเมจเหล่านี้ได้โดยตรงเครื่องมือการตั้งค่ายังคงมีการเผยแพร่สำหรับทุกรีลีส และเหมาะกว่าสำหรับลูกค้าที่ต้องการปรับแต่งอิมเมจของตนเพิ่มเติม

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Server in a Container โปรดดู [Tableau Server ในคอนเทนเนอร์](https://help.tableau.com/current/server-linux/th-th/server-in-container.htm)หากต้องการรายละเอียดเกี่ยวกับการใช้อิมเมจ Docker โปรดดู [Tableau Server ในคอนเทนเนอร์ - การใช้อิมเมจ](https://help.tableau.com/current/server-linux/th-th/server-in-container_image.htm)

## ข้อกำหนดเบื้องต้น

Tableau Server ต้องใช้ใบอนุญาต Server+หากต้องการข้อมูลเพิ่มเติม โปรดดู [เกี่ยวกับ Tableau Server+](https://help.tableau.com/current/server-linux/th-th/tab_server_plus_features.htm)

## ข้อจำกัด

- อิมเมจพื้นฐานที่ใช้คือ `redhat/ubi9`ไม่สามารถเปลี่ยนได้
- ควรต่อเชื่อมไดรเวอร์ ใบรับรอง และไฟล์อื่นๆ ที่จำเป็นในระหว่างรันไทม์
- ไดรเวอร์บางตัวไม่สามารถต่อเชื่อมได้ แต่ต้องติดตั้งหากต้องการติดตั้ง ให้ขยายอิมเมจนี้และเรียกใช้ `docker build`
- หากต้องการเพิ่มสิ่งใดลงในอิมเมจที่ต้องมีสิทธิ์การเข้าถึงระดับรูท ให้ขยายอิมเมจนี้และเรียกใช้ `docker build`

## ดาวน์โหลดรูปภาพ

- อิมเมจ Tableau Server in a Container พร้อมให้ดาวน์โหลดจาก[ที่เก็บ Docker Hub](https://hub.docker.com/r/tableau/tableau-server-2026.3 "ดาวน์โหลดอิมเมจ Docker ที่สร้างไว้ล่วงหน้าของ Tableau Server in a Container")ของเรา

ใช้และปรับใช้อิมเมจเหล่านี้เช่นเดียวกับอิมเมจที่สร้างโดยใช้โปรแกรมการตั้งค่าโปรดดูรายละเอียดที่ [Tableau Server ในคอนเทนเนอร์](https://help.tableau.com/current/server-linux/th-th/server-in-container.htm), [Tableau Server ในคอนเทนเนอร์ - การใช้เครื่องมือตั้งค่า](https://help.tableau.com/current/server-linux/th-th/server-in-container_setup-tool.htm), และ [Tableau Server ในคอนเทนเนอร์ - การใช้อิมเมจ](https://help.tableau.com/current/server-linux/th-th/server-in-container_image.htm).

**หมายเหตุ:** ลูกค้ายอมรับ EULA ขณะสร้างอิมเมจ Docker ของ Tableau Serverเนื่องจาก Tableau สร้างอิมเมจที่สร้างไว้ล่วงหน้าเหล่านี้ คุณจึงต้องยอมรับ EULA ในขณะรันไทม์หากต้องการดำเนินการดังกล่าว ให้ตั้งค่าตัวแปรสภาพแวดล้อม `ACCEPTEULA=1`

## ติดตั้งไดรเวอร์ขณะรันไทม์

ตัวอย่างต่อไปนี้แสดงวิธีการเมานต์ไดรเวอร์ JDBC ในขณะรันไทม์หากคุณต้องการเปลี่ยนแปลงอิมเมจเพิ่มเติม (เพิ่มไดรเวอร์หรือใบรับรองอื่นๆ) คุณอาจต้องการสร้างอิมเมจของคุณเองโดยใช้เครื่องมือตั้งค่าหากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Server ในคอนเทนเนอร์ - การใช้เครื่องมือตั้งค่า](https://help.tableau.com/current/server-linux/th-th/server-in-container_setup-tool.htm)

### ติดตั้งไดรเวอร์ JDBC

คุณสามารถเพิ่มไดรเวอร์ JDBC ได้โดยการเมานต์ไฟล์ไดรเวอร์ขณะรันไทม์คุณยังสามารถทำได้โดยการคัดลอกรายการดังกล่าวลงในอิมเมจแบบขยาย

#### เมานต์ขณะรันไทม์

docker run \\

  -e LICENSE\_KEY=<key>
  -e ACCEPTEULA=1
  -p 8080:8080
  -d <Tableau Server in a Container image ID or tag>
  --volume <dir-with-driver-jars>:/opt/tableau/tableau\_server/packages/drivers:ro 

## การขยายอิมเมจที่สร้างไว้ล่วงหน้า

ตัวอย่างต่อไปนี้แสดงวิธีขยายอิมเมจที่สร้างไว้ล่วงหน้าเพื่อเพิ่มไดรเวอร์และใบรับรองหากคุณต้องการทำการเปลี่ยนแปลงเพิ่มเติมกับภาพ คุณอาจต้องการสร้างภาพของคุณเองโดยใช้เครื่องมือการตั้งค่าหากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Server ในคอนเทนเนอร์ - การใช้เครื่องมือตั้งค่า](https://help.tableau.com/current/server-linux/th-th/server-in-container_setup-tool.htm)

### ติดตั้งไดรเวอร์ JDBC

#### ใช้ Dockerfile เพื่อติดตั้งไดรเวอร์ JDBC

เทมเพลตนี้ติดตั้งไดรเวอร์ JDBC ในคอนเทนเนอร์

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

### ตั้งค่าผู้ใช้ระยะไกลของ TSM

เทมเพลตนี้จะสร้างผู้ใช้เพิ่มเติมที่สามารถดูแลระบบ Tableau Server จากระยะไกลผ่าน TSM (Tableau Services Manager)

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

### กำหนดค่า SSL ภายนอกกับ Tableau Server

เทมเพลตนี้จะคัดลอกใบรับรอง SSL และไฟล์คีย์ลงในคอนเทนเนอร์หลังจากเซิร์ฟเวอร์ทำงานแล้ว ให้กำหนดค่า SSL โดยใช้คำสั่ง `tsm`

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

## แหล่งข้อมูลเพิ่มเติม

- [Tableau Server ในคอนเทนเนอร์](https://help.tableau.com/current/server-linux/th-th/server-in-container.htm)
- [Tableau Server ในคอนเทนเนอร์ - การใช้อิมเมจ](https://help.tableau.com/current/server-linux/th-th/server-in-container_image.htm)
- [เกี่ยวกับ Tableau Server+](https://help.tableau.com/current/server-linux/th-th/tab_server_plus_features.htm)