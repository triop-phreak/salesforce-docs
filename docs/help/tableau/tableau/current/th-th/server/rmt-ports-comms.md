---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ceaeb58d7fbb0d0a4ddd8a8033a4c2e5127f924a183774e188cec49ef2211f6a
title: พอร์ตการสื่อสารของ Resource Monitoring Tool ของ Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77c9159a72521ec405c6011e56f89a4ad702ada237cd480ceabf2d1fa25f23cd
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# พอร์ตการสื่อสารของ Resource Monitoring Tool ของ Tableau

บทความนี้แสดงรายการพอร์ตการสื่อสารที่ Resource Monitoring Tool ของ Tableau ใช้ การกำหนดค่าพอร์ตเริ่มต้น และวิธีเปลี่ยนพอร์ตเหล่านี้เมื่อข้อกำหนดเครือข่ายของคุณต้องการให้พอร์ตเหล่านี้แตกต่างจากค่าเริ่มต้นที่ตั้งไว้

## เซิร์ฟเวอร์ RMT

คุณสามารถเปลี่ยนหรืออัปเดตข้อมูลพอร์ตโดยใช้:

- คำสั่ง [rmtadmin master-setup](https://help.tableau.com/current/server/th-th/rmt-admin-cmdline.htm#rmtadmin_master_setup)
- อินเทอร์เฟซเว็บ: จากเครื่องที่ติดตั้งเซิร์ฟเวอร์ RMT โปรดไปที่: `http://localhost/setup/server`

### การสื่อสารเซิร์ฟเวอร์ RMT

พอร์ตที่ใช้: 9001, 443 และ 80

- การตั้งค่าเริ่มต้นจะเป็นพอร์ต 9001 แต่จะเปลี่ยนค่าเริ่มต้นเป็น 80 หลังจากการกำหนดค่าเริ่มต้น
- ใบรับรองแบบลงนามเอง SSL ในการติดตั้งเริ่มต้นสำหรับพอร์ต 443 เซิร์ฟเวอร์ RMT ใช้พอร์ต 80 เป็นค่าเริ่มต้นและส่งต่อทราฟฟิกไปยัง 443 สำหรับ SSL ใบรับรองที่กำหนดผู้ใช้ใดๆ จะใช้สำหรับพอร์ต 443 เช่นกัน
    - ใบรับรองจะถูกใช้ในการรับส่งข้อมูลของผู้ใช้ไปยังเซิร์ฟเวอร์ RMT และเมื่อเอเจนต์ลงทะเบียนโดยใช้อินเทอร์เฟซเว็บ
    - โดยปกติเราไม่แนะนำให้ทำการเปลี่ยนแปลงกับพอร์ต 443 อย่างไรก็ตาม หากคุณต้องการทำการเปลี่ยนแปลงเนื่องจากข้อจำกัดสภาพแวดล้อมของคุณ คุณจะต้องระบุหมายเลขพอร์ตอย่างชัดเจนเมื่อเชื่อมต่อกับเซิร์ฟเวอร์ RMT หากคุณลงทะเบียนเอเจนต์โดยใช้อินเทอร์เฟซเว็บ คุณจะต้องระบุหมายเลขพอร์ตอย่างชัดเจนเพื่อเชื่อมต่อกับเซิร์ฟเวอร์ RMT
- พอร์ต 80 จะใช้สำหรับทราฟฟิกที่ไม่ใช่ SSL และสามารถเปลี่ยนระหว่างการตั้งค่าเริ่มต้นหรือหลังการติดตั้ง
- เซิร์ฟเวอร์ RMT จะติดต่อเกตเวย์ Tableau Server โดยตรงสำหรับการเรียกใช้ REST API
- เซิร์ฟเวอร์ RMT จะติดต่อที่เก็บของ Tableau Server โดยตรงเพื่อค้นหาข้อมูลหากมีข้อมูล PostgreSQL (ไม่บังคับ) หากต้องการข้อมูลเกี่ยวกับการกำหนดค่า SSL ระหว่างเซิร์ฟเวอร์ RMT และที่เก็บของ Tableau Server โปรดดู[รายการตรวจสอบก่อนการติดตั้ง - Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server/th-th/rmt-install-checklist.htm)

### RabbitMQ

RabbitMQ เป็นส่วนประกอบ (คิวข้อความ) ที่ใช้เพื่อส่งข้อมูลระหว่างเอเจนต์และเซิร์ฟเวอร์ RMT

พอร์ตที่ใช้: 5671, 5672

- RabbitMQ จะได้รับการติดตั้งและฟังเพื่อใช้พอร์ต 5671 (TLS), 5672 (ไม่ใช่ TLS)
- การสื่อสาร TLS สำหรับ RabbitMQ จะเปิดใช้งานตามค่าเริ่มต้น

### ฐานข้อมูล PostgreSQL

พอร์ตที่ใช้: 5555

- ฐานข้อมูล PostgreSQL จะถูกติดตั้งและใช้พอร์ต 5555 ซึ่งไม่สามรถเปลี่ยนแปลงได้
- PostgreSQL มีผู้ใช้ `admin` ที่ใช้โดย Resource Monitoring Tool ผู้ใช้ `readonly` ถูกใช้เชื่อมต่อกับฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool ในไฟล์ .tds ที่ดาวน์โหลดจากอินเทอร์เฟซเว็บ Resource Monitoring Tool หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการดาวน์โหลดไฟล์ .tds โปรดดู[ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau](https://help.tableau.com/current/server/th-th/rmt-tds-files.htm)
- PostgreSQL ต้องใช้การตรวจสอบสิทธิ์ SCRAM-SHA-256 หากต้องการข้อมูลเพิ่มเติม โปรดดู [ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau](https://help.tableau.com/current/server/th-th/rmt-tds-files.htm)

## เอเจนต์

พอร์ตที่ใช้: 9002, 443, 5672

- ในการติดตั้ง ตัวติดตั้งเอเจนต์จะเปิดเว็บเบราว์เซอร์ที่ใช้สำหรับการลงทะเบียนซึ่งใช้พอร์ต 9002
- หากทำการลงทะเบียนเอเจนต์โดยใช้อินเทอร์เฟซเว็บ กระบวนการลงทะเบียนจะใช้พอร์ต 443 หากทำการลงทะเบียนโดยใช้บรรทัดคำสั่ง กระบวนการลงทะเบียนจะทำผ่าน RabbitMQ และใช้พอร์ต 5672
- เอเจนต์จะส่งไฟล์บันทึกและข้อมูล WMI ผ่าน RabbitMQ ด้วยพอร์ต 5672