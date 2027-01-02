---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61e6f2e26df7f720e722ab4149b9e7af38c597b48af7ee57ce8388bea9800b7e
title: tsm data-access
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_data-access.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_data-access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d5b02ca9347503437e354a43c5bab27172b8de65860000b62afe1e3378d7a2c
description: Reference for tsm data-access commands to configure caching, repository access, SAML, and WDCs.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm data-access

คุณสามารถใช้คำสั่ง `tsm data-access` เพื่อกำหนดค่าการแคชข้อมูล, เปิดหรือปิดการเข้าถึงที่เก็บข้อมูล, เปิดหรือปิดการใช้งาน SAML สำหรับการลงชื่อเพียงครั้งเดียว และกำหนดการตั้งค่าสำหรับตัวเชื่อมต่อข้อมูลบนเว็บ (WDC)

- การแคช
    - [data-access caching list](#caching-list)
    - [data-access caching set](#caching-set)
- ที่เก็บ
    - [repository-access disable](#repository-access-disable)
    - [repository-access enable](#repository-access-enable)
    - [repository-access list](#repository-access-list)
- set-saml-delegation
    - [set-saml-delegation configure](#set-saml-config)
    - [set-saml-delegation disable](#set-saml-disable)
    - [set-saml-delegation enable](#set-saml-enable)
- web-data-connectors
    - [web-data-connectors add](#web-data-connectors-add)
    - [web-data-connectors allow](#web-data-connectors-allow)
    - [web-data-connectors delete](#web-data-connectors-delete)
    - [web-data-connectors list](#web-data-connectors-list)

## tsm data-access caching list

Displays data connection caching settings. หากต้องการดูข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าการแคชการเชื่อมต่อข้อมูล โปรดดู [กำหนดค่าแคชข้อมูล](https://help.tableau.com/current/server-linux/th-th/config_cache.htm)

### สรุป

`tsm data-access caching list [global options]`

## tsm data-access caching set

ตั้งค่าการแคชการเชื่อมต่อข้อมูล หากต้องการดูข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าการแคชการเชื่อมต่อข้อมูล โปรดดู [กำหนดค่าแคชข้อมูล](https://help.tableau.com/current/server-linux/th-th/config_cache.htm)

### สรุป

`tsm data-access caching set [options] [global options]`

### ตัวเลือก

\-r, --refresh-frequency

ไม่บังคับ

ตั้งความถี่เพื่อรีเฟรชข้อมูลที่แคชโดยใช้การค้นหาใหม่สำหรับแหล่งข้อมูลเบื้องหลัง คุณสามารถระบุตัวเลขเพื่อกำหนดจำนวนนาทีสูงสุดที่จะแคชข้อมูลได้ คุณยังสามารถระบุเป็น **low** (ต่ำ) เพื่อแคชและใช้ข้อมูลซ้ำให้นานที่สุด หรือระบุเป็น **always** (เสมอ ซึ่งเทียบเท่ากับ **0**) เพื่อรีเฟรชข้อมูลทุกครั้งที่มีการโหลดหน้า หากไม่ได้กำหนดตัวเลือกนี้ ค่าเริ่มต้นจะเป็น **low** (ต่ำ)

## tsm data-access repository-access disable (ปิดใช้งานการเข้าถึงที่เก็บการเข้าถึงข้อมูล TSM)

ปิดการเข้าถึงจากภายนอกไปยังฐานข้อมูล Tableau PostgreSQL สำหรับผู้ใช้ระยะไกลที่เป็นค่าเริ่มต้น คำสั่งนี้จะไม่ปิดการใช้งานการเข้าถึงจาก localhost

### สรุป

`tsm data-access repository-access disable [options] [global options]`

### ตัวเลือก

\--repository-username <ชื่อผู้ใช้>

จำเป็น

ชื่อผู้ใช้ ไม่ว่าจะเป็น **tableau** หรือ **readonly** ที่มีสิทธิ์การเข้าถึงที่เก็บข้อมูล

\--request-timeout <การหมดเวลาในหน่วยวินาที>

ไม่บังคับ

รอตามระยะเวลาที่กำหนดเพื่อให้คำสั่งเสร็จสิ้น ค่าเริ่มต้นคือ 1500 (25 นาที)

\--ignore-prompt

ไม่บังคับ

ระงับข้อความแจ้งสำหรับการรีสตาร์ทแล้วรีสตาร์ท Tableau Server

## tsm data-access repository-access enable

เปิดใช้งานการเข้าถึงฐานข้อมูล Tableau PostgreSQL

ตามค่าเริ่มต้น การเชื่อมต่อกับ PostgreSQL จะใช้พอร์ต 8060 (TCP) หากคุณมีการใช้งานไฟร์วอลล์ในระบบ โปรดตรวจดูว่าคุณอนุญาตให้การเชื่อมต่อใช้พอร์ตนี้ หากต้องการเปลี่ยนพอร์ต PostgreSQL โปรดดู [พอร์ตที่ไม่ได้แมปแบบไดนามิก](https://help.tableau.com/current/server-linux/th-th/ports.htm#PortsNotDynamic)

### สรุป

`tsm data-access repository-access enable [options] [global options]`

### ตัวเลือก

\--repository-password <รหัสผ่าน>

จำเป็น

ตั้ง (หรือเปลี่ยน) รหัสผ่านเพื่อเข้าถึงที่เก็บข้อมูลสำหรับชื่อผู้ใช้ที่ระบุ

\--repository-username <ชื่อผู้ใช้>

จำเป็น

ชื่อผู้ใช้ ไม่ว่าจะเป็น **tableau** หรือ **readonly** ที่มีสิทธิ์การเข้าถึงที่เก็บข้อมูล

\--request-timeout <การหมดเวลาในหน่วยวินาที>

ไม่บังคับ

รอตามระยะเวลาที่กำหนดเพื่อให้คำสั่งเสร็จสิ้น ค่าเริ่มต้นคือ 1500 (25 นาที)

\--ignore-prompt

ไม่บังคับ

ระงับข้อความแจ้งสำหรับการรีสตาร์ทแล้วรีสตาร์ท Tableau Server

## tsm data-access repository-access list

ระบุผู้ใช้ที่มีสิทธิ์เข้าถึงฐานข้อมูล Tableau PostgreSQL

### สรุป

`tsm data-access repository-access list [global options]`

## tsm data-access set-saml-delegation configure

ตั้งค่าการลงชื่อเพียงครั้งเดียวสำหรับ SAML SAP HANA เพื่อให้ Tableau Server ทำหน้าที่เป็นผู้ให้บริการข้อมูลประจำตัว (IdP) ที่ให้บริการการลงชื่อเพียงครั้งเดียวสำหรับผู้ใช้ที่ทำการเชื่อมต่อข้อมูล SAP HANA

### สรุป

`tsm data-access set-saml-delegation configure [options] [global options]`

### ตัวเลือก

\-kf, --cert-key <คีย์การรับรอง>

ไม่บังคับ

ไฟล์คีย์การรับรอง SAML

\-cf, --cert-file <เส้นทางไฟล์>

ไม่บังคับ

ตำแหน่งที่ตั้งของไฟล์การอนุญาต SAML

\-uf, --username-format <รูปแบบชื่อผู้ใช้>

ไม่บังคับ

รูปแบบชื่อผู้ใช้ คีย์ของรูปแบบที่ถูกต้องคือ: ''username'', ''domain\_and\_username'' และ ''email''

\-uc,--username-case <กรณีชื่อผู้ใช้>

ไม่บังคับ

กรณีชื่อผู้ใช้ คีย์ของกรณีที่ถูกต้องคือ: ''lower'', ''upper'' และ ''preserve''

.

## tsm data-access set-saml-delegation disable

ปิดใช้งานการลงชื่อเพียงครั้งเดียวสำหรับ SAML SAP HANA

### สรุป

`tsm data-access set-saml-delegation disable [global options]`

## tsm data-access set-saml-delegation enable

เปิดใช้งานการลงชื่อเพียงครั้งเดียวสำหรับ SAML SAP HANA

### สรุป

`tsm data-access set-saml-delegation enable [global options]`

## tsm data-access web-data-connectors add

เพิ่มตัวเชื่อมต่อข้อมูลบนเว็บ (WDC) ลงในรายการที่อนุญาตของ WDC

### สรุป

`tsm data-access web-data-connectors add [options] [global options]`

### ตัวเลือก

\-n, --name <ชื่อ>

จำเป็น

ชื่อของ WDC ที่จะแสดงในรายชื่อแหล่งข้อมูล Tableau ชื่อนี้จะต้องครอบด้วยเครื่องหมายคำพูดเดียว (') หรือเครื่องหมายคำพูดคู่ (") ใช้เครื่องหมายคำพูดคู่ (") หากมีการเว้นวรรคในชื่อ

\-sec, --secondary <URL-รอง-1>, <URL-รอง-2>

จำเป็นหาก WDC ใช้โดเมนรอง

รายการที่คั่นด้วยจุลภาคของ URL ที่ระบุว่าโดเมนใดที่ตัวเชื่อมต่อสามารถส่งคำขอหรือรับข้อมูลได้ ยกตัวอย่างเช่น คลัง JavaScript ภายนอก, REST API หรือไฟล์ในเครื่อง อย่าครอบ URL ในเครื่องหมายคำพูด หากต้องการเพิ่มทั้งโดเมนในรายการที่อนุญาตรองนี้ คุณสามารถใช้สัญลักษณ์แทนค่า `.*` ต่อท้าย URL ได้ตามที่แสดงในตัวอย่างต่อไปนี้: `https://www.example.com/.*`

โปรดทราบว่าสำหรับ Windows คุณสามารถเพิ่มวงเล็บ `(.*)` รอบสัญลักษณ์แทนค่าได้ แต่ไม่จำเป็น บน Linux วงเล็บอาจทำให้เกิดข้อผิดพลาดได้ ใช้ `.*` เป็นสัญลักษณ์แทนค่า

หากคุณไม่ทราบว่า WDC ใช้โดเมนรองหรือไม่ หรือโดเมนรองคืออะไร คุณอาจต้องติดต่อนักพัฒนาของ WDC คุณยังสามารถเลือกใช้ URL ของไวลด์การ์ด `http://.*` และ `https://.*` เพื่ออนุญาตโดเมนทั้งหมดได้ด้วย อย่างไรก็ตาม เพื่อเพิ่มความปลอดภัย เราขอแนะนำอย่างยิ่งให้คุณใช้ URL ที่เฉพาะเจาะจงมากขึ้น

\--url <URL>

จำเป็น

URL ของ WDC (รูปแบบเป็น `<scheme>://<host>:<port>/<path>` ยกตัวอย่างเช่น `https://www.tableau.com:443/example/`) สำหรับ WDC หลายตัว ค่าของ <พอร์ต> คือ 443 ซึ่งเป็นพอร์ตเริ่มต้นที่ใช้สำหรับ HTTPS แต่คุณสามารถตรวจดูค่าของตัวเชื่อมต่อของคุณได้ที่รายละเอียดแหล่งข้อมูลบน Tableau Server หรือ Tableau Cloud โปรดทราบว่าคุณไม่สามารถใช้สัญลักษณ์แทนค่า (`.*`) เป็นส่วนหนึ่งของ URL สำหรับ WDC ได้

## tsm data-access web-data-connectors allow

เปิดหรือปิดใช้งานการรีเฟรช WDC และเปิดหรือปิดใช้งานการใช้ WDC บน Tableau Server

### สรุป

`tsm data-access web-data-connectors allow [options] [global options]`

### ตัวเลือก

ใช้หนึ่งหรือสองตัวเลือก อย่างน้อยต้องมี `--refreshes` หรือ `--type`

\-r, --refreshes <รีเฟรชที่อนุญาต>

ไม่บังคับหากระบุ `--type` แล้ว

ตั้งเป็น `false` เพื่อปิดใช้งานการรีเฟรช WDC หรือ `true` เพื่ออนุญาตการรีเฟรช WDC

\-t, --type <WDC-ที่อนุญาต>

ไม่บังคับหากระบุ `--refreshes` แล้ว

ตั้งเป็น `none` เพื่อไม่อนุญาตให้ใช้ WDC บน Tableau Server (และข้ามการสำรองข้อมูล WDC) หรือ `all` เพื่ออนุญาตการใช้ WDC

## tsm data-access web-data-connectors delete

ลบ WDC ที่ระบุหรือ WDC ทั้งหมดจากรายการที่อนุญาตของ Tableau Server

### สรุป

`tsm data-access web-data-connectors delete [options] [global options]`

### ตัวเลือก

\--all

ไม่บังคับ

ตัวเลือกนี้จะลบ WDC ทั้งหมด

\--url <URL>

ไม่บังคับ

URL สำหรับ WDC ที่จะลบ

## tsm data-access web-data-connectors list

ระบุ WDCs ทั้งหมดที่อยู่ในรายการที่อนุญาตในปัจจุบัน

### สรุป

`tsm data-access web-data-connectors list [options] [global options]`

### ตัวเลือก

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