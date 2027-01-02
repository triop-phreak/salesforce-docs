---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb187cf4c85ef7ae87b78271d784d4177e442de73cff4a85bdf159ea6116fe49
title: ตัวเลือกสคริปต์การเริ่มต้น RMT Agent
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dca92263301021715e5e84724e2f8d2f389a3cac7380b92e5a75271313c31483
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวเลือกสคริปต์การเริ่มต้น RMT Agent

หลังจากติดตั้งRMT Agent คุณต้องเริ่มต้น Agent โดยค่าเริ่มต้น แฟล็กเดียวที่จำเป็นที่คุณต้องรวมไว้เมื่อเรียกใช้สคริปต์การเริ่มต้นคือ `--accepteula` ตัวเลือกอื่นๆ ช่วยให้คุณมีความยืดหยุ่นในการปรับแต่งการติดตั้งตามสภาพแวดล้อมและข้อกำหนดด้านความปลอดภัยขององค์กร

## ตัวเลือกการเริ่มต้น RMT Agent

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

\--rmt-authorized-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเร็กทอรีการติดตั้งฐานการติดตั้งและโฟลเดอร์ `install_dir/prerequisites` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtagentapp`" หรือ `--default-group`

\--rmt-config-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/agent/config` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtagentconfig`" หรือ `--default-group`

\--rmt-logs-group=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของกลุ่มที่เป็นเจ้าของไดเรกทอรี `install_dir/agent/logs` หากระบุแล้ว จะต้องระบุ `--unprivileged-user` ด้วย

ค่าเริ่มต้น: ค่า "`rmtagentlogs`" หรือ `--default-group`

\--unprivileged-user=<value>

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2023.1.0

ไม่บังคับ

ชื่อของบัญชีผู้ใช้ที่ไม่มีสิทธิ์ที่ใช้ในการเรียกใช้ Tableau RMT Agent คุณไม่สามารถเปลี่ยนบัญชีได้หลังจากเริ่มต้น RMT

ค่าเริ่มต้น: "`tabrmt-agent`”