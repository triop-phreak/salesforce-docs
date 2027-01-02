---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a62a8bf148e9134b26e6dbeba8dde32b2f88c3d50b8858a24baded8a027a295f
title: เข้าถึงสถานะจากระยะไกล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/service_remote.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33166529473669f3a52e662fa151b98cba2f1f388f35cabc8e2adc35c9bb02c8
description: Grant remote access to the Tableau Server status page.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เข้าถึงสถานะจากระยะไกล

**หมายเหตุ**: ข้อมูลในบทความนี้จะกล่าวถึงหน้าสถานะของ Tableau Server หากต้องการข้อมูลเกี่ยวกับหน้าสถานะของ Tableau Server และหน้าสถานะของ TSM โปรดดู[ดูสถานะกระบวนการของเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm)

คุณต้องเป็นผู้ดูแลระบบ Tableau Server จึงจะดูหน้าสถานะเซิร์ฟเวอร์ได้ แต่คุณสามารถให้สิทธิ์การเข้าถึงระยะไกลกับคอมพิวเตอร์เครื่องอื่นเพื่ออนุญาตให้เข้าถึงเวอร์ชันที่เครื่องอ่านได้ (XML) ของตารางสถานะโดยผู้ใช้ที่ไม่ใช่ผู้ดูแลระบบและโดยคอมพิวเตอร์อื่นที่ไม่ใช่โหนด Tableau Server เริ่มต้น เหตุผลหนึ่งที่คุณอาจทำเช่นนี้เพราะเป็นส่วนหนึ่งของกระบวนการตรวจสอบระยะไกล

วิธีให้สิทธิ์การเข้าถึงสถานะ Tableau Server จากระยะไกลมีดังนี้

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบแล้วป้อนสิ่งต่อไปนี้:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    ในคำสั่งข้างต้น `<ip address>` คือที่อยู่ IPv4 ของคอมพิวเตอร์ที่คุณเปิดใช้งานสิทธิ์การเข้าถึงระยะไกลไปที่ XML สถานะของ Tableau Server
    
    ตัวอย่าง:
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    หากคุณเปิดใช้การเข้าถึงระยะไกลสำหรับคอมพิวเตอร์มากกว่าหนึ่งเครื่อง ให้ใช้เครื่องหมายจุลภาคเพื่อแยกที่อยู่ IP แต่ละรายการ
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. ใช้การเปลี่ยนแปลงการกำหนดค่า
    
    tsm pending-changes apply
    
    หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)
    
    ตอนนี้ ผู้ใช้คอมพิวเตอร์ที่มีที่อยู่ IP ที่เพิ่มเข้ามาจะสามารถดูสถานะกระบวนการ Tableau ได้โดยป้อน URL `http://<server>/admin/systeminfo.xml` ในเบราว์เซอร์หรือจากบรรทัดคำสั่ง (เช่น `curl http://jsmith/admin/systeminfo.xml`)
    
    หากมีการกำหนดค่า Tableau Server ให้ทำงานกับตัวปรับสมดุลโหลดหรือเซิร์ฟเวอร์พร็อกซี ให้ใช้ชื่อโฮสต์หรือที่อยู่ IP ของโหนด Tableau Server เริ่มต้นเพื่อเข้าถึงเวอร์ชัน XML ของหน้าสถานะ

หากต้องการรายละเอียดของ XML ที่แสดง โปรดดู [รับสถานะกระบวนการเป็น XML](https://help.tableau.com/current/server-linux/th-th/service_status_xml.htm)