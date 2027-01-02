---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb8f62ac71822b0998becc39d9bf842268123af854c250a99123cd78f82d1ed2
title: ตัวเลือกสคริปต์การเริ่มต้นเซิร์ฟเวอร์ RMT
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d46d8e53176a82a1f4dda8771c0bbee830fb287e8ebeaa951b5a1d9057133f81
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวเลือกสคริปต์การเริ่มต้นเซิร์ฟเวอร์ RMT

หลังจากติดตั้งเซิร์ฟเวอร์ RMT คุณต้องเริ่มต้นเซิร์ฟเวอร์ โดยค่าเริ่มต้น แฟล็กเดียวที่จำเป็นที่คุณต้องรวมไว้เมื่อเรียกใช้สคริปต์การเริ่มต้นคือ `--accepteula` ตัวเลือกอื่นๆ ช่วยให้คุณมีความยืดหยุ่นในการปรับแต่งการติดตั้งตามสภาพแวดล้อมและข้อกำหนดด้านความปลอดภัยขององค์กร

\--accepteula

จำเป็น

แสดงว่าคุณได้อ่านและยอมรับข้อกำหนดของข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA)

\-a <username>

ไม่บังคับ

เพิ่มชื่อผู้ใช้ที่ระบุให้กับกลุ่มที่เหมาะสม แทนที่จะเป็นผู้ใช้ที่เรียกใช้สคริปต์เริ่มต้น การดำเนินการนี้ทำให้ผู้ใช้สามารถเข้าถึงทรัพยากรที่เป็นของกลุ่มได้ บัญชีนี้จะไม่เหมือนบัญชี “Run As”

ค่าเริ่มต้น: ผู้ใช้ที่เรียกใช้สคริปต์การเริ่มต้น

\-f

ไม่บังคับ

ข้ามข้อความเตือนหรือการตรวจสอบเวอร์ชันการเผยแพร่

\-h | -?

ไม่บังคับ

แสดงข้อความช่วยเหลือของสคริปต์

\-q

ไม่บังคับ

เงียบ ระงับเอาต์พุตยกเว้นข้อผิดพลาดและคำเตือน

\--debug

ไม่บังคับ

พิมพ์แต่ละคำสั่งในขณะที่เรียกใช้เพื่อวัตถุประสงค์ในการแก้ไขข้อบกพร่อง ให้เอาต์พุตที่กว้างขวาง

\--default-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่ให้สิทธิ์เข้าถึง Tableau RMT Agent หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

\---disable-account-creation

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ระบบจะไม่สร้างบัญชี/กลุ่มที่ไม่มีอยู่ หากระบุแล้ว คุณต้องระบุพารามิเตอร์ `--unprivileged-user` ด้วยและการรวมกันของ `--default-group` และ/หรือพารามิเตอร์ `--rmt-<...>-group` อื่นๆ ID ผู้ใช้และกลุ่มที่พารามิเตอร์เหล่านั้นอ้างถึงต้องมีอยู่แล้ว

\--enable-fips

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2025.3.0 RHEL 8 Linux เท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดู[การปฏิบัติตาม FIPS ใน Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/rmt-fips-compliance.htm)

ไม่บังคับ

เปิดใช้งานโหมด FIPS ใน RMT เมื่อติดตั้งบนคอมพิวเตอร์ RHEL 8

\--rmt-authorized-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเร็กทอรีการติดตั้งฐานการติดตั้งและโฟลเดอร์ `install_dir/prerequisites` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtmasterapp`" หรือ `--default-group`

\--rmt-config-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/master/config` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtmasterconfig`" หรือ `--default-group`

\--rmt-logs-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/master/logs` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtmasterlogs`" หรือ `--default-group`

\--rmt-openssl-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/prerequisites/openssl`

ค่าเริ่มต้น: ค่า "`rmtopenssl`" หรือ `--default-group`

\--rmt-postgres-app-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/prerequisites/postgresql13`

ค่าเริ่มต้น: ค่า "`rmtpostgresapp`" หรือ `--default-group`

\--rmt-postgres-data-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเร็กทอรี install\_dir/master/logs หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtmasterlogs`" หรือ `--default-group`

\--rmt-rabbitmq-app-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/prerequisites/rabbitmq`

ค่าเริ่มต้น: ค่า "`rmtrabbitmqapp`" หรือ `--default-group`

\--rmt-rabbitmq-data-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/data/rabbitmq`

ค่าเริ่มต้น: ค่า "`rmtrabbitmqdata`" หรือ `--default-group`

\--unprivileged-user=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของบัญชีผู้ใช้ที่ไม่มีสิทธิ์ในการเรียกใช้ Tableau RMT Master คุณไม่สามารถเปลี่ยนบัญชีได้หลังจากเริ่มต้น RMT

ค่าเริ่มต้น: "`tabrmt-master`”