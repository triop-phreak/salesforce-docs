---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: deceece1446093e040ed01e12734a07ad38cbbcfcfd8ba4c2618edbf3c3c056b
title: ข้อมูลการใช้งานเซิร์ฟเวอร์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bec083f7861d55e7ea23f9b71009e329ba707e904e2d79d116b8cafec1959888
description: Control whether Tableau Server usage data is sent to Tableau.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลการใช้งานเซิร์ฟเวอร์

ผู้ดูแลระบบ Tableau Server สามารถควบคุมได้ว่าข้อมูลการใช้งานจาก Tableau Server จะถูกส่งไปยัง Tableau หรือไม่ ตัวเลือกนี้จะเปิดใช้งานและปิดใช้งานได้ในการติดตั้งครั้งแรก หรือหลังจากติดตั้ง Tableau Server โดยใช้ TSM Web UI หรือบรรทัดคำสั่ง ตามค่าเริ่มต้น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับข้อมูลการใช้งานนี้ โปรดดู[ข้อมูลการใช้งานผลิตภัณฑ์ของ Tableau](http://tableau.com/derived-data)

นอกจากข้อมูลการใช้งานผลิตภัณฑ์แล้ว ผลิตภัณฑ์ Tableau ยังส่งข้อมูลผลิตภัณฑ์พื้นฐานไปยัง Tableau อีกด้วย ข้อมูลนี้จะถูกส่งไม่ว่าคุณจะปิดใช้งานการส่งข้อมูลการใช้งานผลิตภัณฑ์หรือไม่ คุณสามารถปิดใช้งานการส่งข้อมูลผลิตภัณฑ์พื้นฐานแยกต่างหากได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อมูลผลิตภัณฑ์พื้นฐาน](https://help.tableau.com/current/server-linux/th-th/usage_data_basic_product_data.htm)

## ปิดใช้งานการแชร์ข้อมูลการใช้งาน

คุณสามารถปิดใช้งานการแชร์ข้อมูลการใช้งานเมื่อคุณติดตั้ง Tableau Server หรือหลังการติดตั้งได้ทุกเวลา

### การปิดการใช้งานการแชร์ข้อมูลการใช้งานเมื่อติดตั้ง

หากต้องการปิดใช้งานการแชร์ข้อมูลการใช้งานด้วย Tableau เมื่อคุณกำลังติดตั้ง Tableau Server ให้ล้างตัวเลือกระหว่างการกำหนดค่าเริ่มต้นของเซิร์ฟเวอร์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อมูลการใช้ผลิตภัณฑ์](https://help.tableau.com/current/server-linux/th-th/config_general.htm#product_data)

### การปิดการใช้งานการแชร์ข้อมูลการใช้งานหลังติดตั้ง

1. เปิด TSM ในเบราว์เซอร์:
    
    https://<tsm-computer-name>:8850. หากต้องการข้อมูลเพิ่มเติม โปรดดู[เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/th-th/sign_in_tsm.htm)
2. คลิกแท็บการบำรุงรักษา
3. ในส่วนงานบำรุงรักษาอื่นๆ ในข้อมูลการใช้งานเซิร์ฟเวอร์ ให้ล้างส่งข้อมูลการใช้งานเพื่อปรับปรุงฟีเจอร์ของ Tableau:
    
    ![ข้อความข้อมูลการใช้งานผลิตภัณฑ์ขออนุญาตในการรวบรวมข้อมูลเกี่ยวกับการใช้ฟีเจอร์ของคุณ](/tableau/current/th-th/server-linux/th-th/Img/tsm-ui-server-usage.png)
4. เมื่อเสร็จสิ้นแล้ว ให้คลิกการเปลี่ยนแปลงที่รอดำเนินการ จากนั้นคลิกปรับใช้การเปลี่ยนแปลงและรีสตาร์ท

หากคุณไม่ต้องการแชร์ข้อมูลการใช้งานผลิตภัณฑ์ ให้ปิดใช้งานตัวเลือกโดยใช้คำสั่งการกำหนดค่า tsm นี้:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

## บทความอื่นๆ ในส่วนนี้