---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5cd27519a3573c1161df9638697d1be1f6fb9301202a6936ae898a49853e22a
title: tsm user-identity-store
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_user-identity_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_user-identity_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1376cba48a58f8d599d31dac2fed4c13d4c879e74fa54f9cd752f2f5e25969f8
description: Reference for tsm user-identity-store commands to modify identity store settings after install.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm user-identity-store

คุณสามารถใช้คำสั่ง `tsm user-identity-store` เพื่อแก้ไขการตั้งค่าของที่เก็บข้อมูลประจำตัวสำหรับ Tableau Server หลังจากการกำหนดค่าเริ่มต้น

การกำหนดค่าเริ่มต้นของที่เก็บข้อมูลประจำตัวเป็นส่วนหนึ่งของกระบวนการติดตั้ง โปรดดู[กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/config_general.htm)

สำหรับข้อมูลเบื้องต้นเกี่ยวกับแนวคิดของที่เก็บข้อมูลประจำตัว โปรดดู [ที่เก็บข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/plan_identity_store.htm)

สำหรับตารางอ้างอิงการกำหนดค่า LDAP - Active Directory โปรดดู [การอ้างอิงการกำหนดค่าที่เก็บข้อมูลประจำตัวภายนอก](https://help.tableau.com/current/server-linux/th-th/ldap_config.htm)

- [get-group-mappings](#TSMGroupMap)
- [get-user-mappings](#TSMUserMap)
- [list](#TSMUIList)
- [set-connection](#TSMSetConnection)
- [set-group-mappings](#TSMSetGroupMap)
- [set-user-mappings](#TSMSetUserMap)
- [verify-group-mappings](#TSMverify-group-mappings)
- [verify-user-mappings](#TSMIDverify-user-mappings__[options])

## tsm user-identity-store get-group-mappings \[options\]

แสดงการจับคู่กลุ่มที่เก็บข้อมูลประจำตัว

### สรุป

tsm user-identity-store get-group-mappings \[global options\]

## tsm user-identity-store get-user-mappings \[options\]

แสดงการจับคู่ผู้ใช้ที่เก็บข้อมูลประจำตัว

### สรุป

tsm user-identity-store get-user-mappings \[global options\]

## tsm user-identity-store list \[options\]

แสดงการกำหนดค่าข้อมูลประจำตัวผู้ใช้

### สรุป

tsm user-identity-store list \[options\] \[global options\]

### ตัวเลือก

\-v, --verbose

ไม่บังคับ

แสดงรายการพารามิเตอร์การกำหนดค่าทั้งหมด

## tsm user-identity-store set-connection \[options\]

กำหนดพารามิเตอร์การเชื่อมต่อที่เก็บข้อมูลประจำตัว

### สรุป

tsm user-identity-store set-connection --kerbkeytab <kerbkeytab> \[options\] \[global options\]

### ตัวเลือก

\-b,--bind <username and password | Kerberos>

ไม่บังคับ

กำหนดประเภทการผูก LDAP

\-d,--domain <domain>

ไม่บังคับ

ชื่อโดเมน

\-hn,--hostname <hostname>

ไม่บังคับ

ชื่อโฮสต์ของเซิร์ฟเวอร์ LDAP คุณสามารถป้อนชื่อโฮสต์หรือที่อยู่ IP สำหรับค่านี้ได้ โฮสต์ที่คุณระบุที่นี่จะใช้สำหรับการค้นหาผู้ใช้/กลุ่มในโดเมนหลัก ในกรณีที่การค้นหาผู้ใช้/กลุ่มอยู่ในโดเมนอื่น Tableau Server จะค้นหา DNS เพื่อระบุตัวควบคุมโดเมนที่เหมาะสม

\-kc,--kerbconfig <kerbconfig>

ไม่บังคับ

เส้นทางไฟล์การกำหนดค่า Kerberos

\-kp,--kerbprincipal <kerbprincipal>

ไม่บังคับ

Kerberos Principal

\-kt,--kerbkeytab <kerbkeytab>

จำเป็น

เส้นทางไฟล์คีย์แท็บ Kerberos

\-l,--port <port>

ไม่บังคับ

กำหนดค่าพอร์ต LDAP

\-lp,--ldappassword <ldappassword>

ไม่บังคับ

รหัสผ่าน LDAP

\-lu,--ldapusername <ldapusername>

ไม่บังคับ

กำหนดค่าชื่อผู้ใช้ LDAP

\-n,--nickname <nickname>

ไม่บังคับ

ชื่อ NetBIOS (ชื่อเล่น)

## tsm user-identity-store set-group-mappings \[options\]

กำหนดการจับคู่กลุ่มของที่เก็บข้อมูลประจำตัวและกำหนดค่า LDAP ไดเรกทอรีที่ใช้สคีมาที่ไร้กฎเกณฑ์หรือที่กำหนดเอง

### สรุป

tsm user-identity-store set-group-mappings \[options\] \[global options\]

### ตัวเลือก

\-b,--basefilter <groupbasefilter>

ไม่บังคับ

กำหนด BaseFilter ของกลุ่ม

\-cn,--classnames <group\_classnames>

ไม่บังคับ

แทนที่ค่าเริ่มต้นของชื่อคลาสของผู้ใช้ (ประกอบด้วยสตริง "กลุ่ม") ด้วยค่าที่คุณกำหนดไว้ที่นี่ คุณระบุชื่อคลาสได้หลายชื่อโดยคั่นด้วยเครื่องหมายจุลภาค

\-d,--description <description>

ไม่บังคับ

คำอธิบายกลุ่ม

\-e,--groupemail <groupemail>

ไม่บังคับ

ค่าอีเมลกลุ่ม

\-m,--member <member>

ไม่บังคับ

กำหนดสมาชิกกลุ่ม

\-n,--groupname <groupname>

ไม่บังคับ

ชื่อของกลุ่ม

## tsm user-identity-store set-user-mappings \[options\]

กำหนดการจับคู่ผู้ใช้ของที่เก็บข้อมูลประจำตัวและกำหนดค่า LDAP ไดเรกทอรีที่ใช้สคีมาที่ไร้กฎเกณฑ์หรือที่กำหนดเอง

### สรุป

tsm user-identity-store set-user-mappings --certificate <certificate> \[options\] \[global options\]

### ตัวเลือก

\-c,--certificate <certificate>

ไม่บังคับ

ตำแหน่งไฟล์ใบรับรองของผู้ใช้

\-cn,--classnames <user\_classnames>

ไม่บังคับ

แทนที่ค่าของชื่อคลาสเริ่มต้นของผู้ใช้ ("ผู้ใช้" และ "inetOrgPerson") ด้วยค่าที่คุณกำหนดไว้ที่นี่ คุณระบุชื่อคลาสได้หลายชื่อโดยคั่นด้วยเครื่องหมายจุลภาค

\-dn,--displayname <displayname>

ไม่บังคับ

ชื่อที่แสดงของผู้ใช้

\-e,--email <email>

ไม่บังคับ

ที่อยู่อีเมลผู้ใช้

\-jp,--jpegphoto <jpegfile>

ไม่บังคับ

ตำแหน่งภาพถ่าย JPEG ของผู้ใช้

\-m,--memberof <groupname>

ไม่บังคับ

กลุ่มที่ผู้ใช้เป็นสมาชิก

\-t,--thumbnail <thumbnail>

ไม่บังคับ

ตำแหน่งภาพขนาดย่อของผู้ใช้

\-ub,--basefilter <userbasefilter>

ไม่บังคับ

BaseFilter ของผู้ใช้

\-uu,--ldapusername <ldapusername>

ไม่บังคับ

ชื่อผู้ใช้

## tsm user-identity-store verify-group-mappings \[options\]

ตรวจสอบการกำหนดค่าสำหรับการจับคู่กลุ่ม LDAP

**หมาย เหตุ:** คําสั่งนี้ใช้ข้อมูลเข้าสู่ระบบที่เก็บไว้ใน `[wgserver.domain.username](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#wgserver-domain-username)` และ `[wgserver.domain.password](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#wgserver-domain-password)` หากไม่ได้กําหนดค่าคีย์เหล่านี้ คําสั่งจะล้มเหลวแม้ว่า Tableau Server จะเชื่อมต่อกับ Active Directory ได้สําเร็จก็ตาม

### สรุป

tsm user-identity-store verify-group-mappings --verify <group\_name> \[global options\]

### ตัวเลือก

\-v,--verify <group\_name>

ไม่บังคับ

ชื่อกลุ่มที่ต้องการค้นหา

## tsm user-identity-store verify-user-mappings \[options\]

ตรวจสอบการกำหนดค่าสำหรับการจับคู่ผู้ใช้ LDAP

**หมาย เหตุ:** คําสั่งนี้ใช้ข้อมูลเข้าสู่ระบบที่เก็บไว้ใน `[wgserver.domain.username](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#wgserver-domain-username)` และ `[wgserver.domain.password](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#wgserver-domain-password)` หากไม่ได้กําหนดค่าคีย์เหล่านี้ คําสั่งจะล้มเหลวแม้ว่า Tableau Server จะเชื่อมต่อกับ Active Directory ได้สําเร็จก็ตาม

### สรุป

tsm user-identity-store verify-user-mappings --verify <user\_name> \[global options\]

### ตัวเลือก

\-v,--verify <user\_name>

ไม่บังคับ

ชื่อผู้ใช้ที่ต้องการค้นหา

## ตัวเลือกที่ใช้ได้ทุกส่วน

\-h, --help

ไม่บังคับ

แสดงความช่วยเหลือสำหรับคำสั่ง

\-p, --password <รหัสผ่าน>

จำเป็นต้องใช้ พร้อมด้วย `-u` หรือ `--username` หากไม่มีเซสชันที่ใช้งานอยู่

ระบุรหัสผ่านสำหรับผู้ใช้ที่ระบุใน `-u` หรือ `--username`

หากรหัสผ่านมีช่องว่างหรืออักขระพิเศษ ให้ใส่เครื่องหมายคำพูด:

`--password 'my password'`

\-s, --server https://<ชื่อโฮสต์>:8850

ไม่บังคับ

ใช้ที่อยู่ที่ระบุสำหรับ Tableau Services Manager URL ต้องขึ้นต้นด้วย `https` ได้แก่พอร์ต 8850 และใช้ชื่อเซิร์ฟเวอร์ไม่ใช่ที่อยู่ IP ตัวอย่างเช่น `https://<tsm_hostname>:8850` หากไม่มีการระบุเซิร์ฟเวอร์ จะถือว่าเป็น `https://<localhost | dnsname>:8850`

\--trust-admin-controller-cert

ไม่บังคับ

ใช้การตั้งค่าสถานะนี้เพื่อเชื่อถือใบรับรองที่ลงนามเองบนตัวควบคุม TSM สำหรับข้อมูลเพิ่มเติมเกี่ยวกับความเชื่อถือของใบรับรองและการเชื่อมต่อ CLI โปรดดูที่[เชื่อมต่อไคลเอ็นต์ TSM](https://help.tableau.com/current/server-linux/th-th/tsm_overview.htm#Connecti)

\-u, --username <ชื่อผู้ใช้>

จำเป็นต้องใช้หากไม่มีเซสชันใดใช้งานอยู่ ร่วมกับ `-p` หรือ `--password`

ระบุบัญชีผู้ใช้ หากคุณไม่ได้รวมตัวเลือกนี้ คำสั่งจะเรียกใช้โดยใช้ข้อมูลเข้าสู่ระบบที่คุณเข้าสู่ระบบ