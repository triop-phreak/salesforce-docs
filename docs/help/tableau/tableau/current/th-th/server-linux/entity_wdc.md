---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38dfc5d306bc490ca31e2ad83a15f285ef09c4ba6e8b6ff6e8a392d433c5d210
title: เอนทิตี web-data-connector-settings
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e665b4a28433da78710ddad3c1a60f88546c87530ca0978cdf5228c43aacadc0
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอนทิตี web-data-connector-settings

เอนทิตีนี้ใช้เพื่อจัดการการตั้งค่าตัวเชื่อมต่อข้อมูลเว็บ (WDC) หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับการใช้ WDC ใน Tableau Server โปรดดู[ตัวเชื่อมต่อข้อมูลเว็บใน Tableau Server](https://help.tableau.com/current/server-linux/th-th/datasource_wdc.htm) และ [tsm data-access](https://help.tableau.com/current/server-linux/th-th/cli_data-access.htm)

ใช้เทมเพลตไฟล์การกำหนดค่าด้านล่างเพื่อสร้างไฟล์ .json หลังจากคุณกรอกตัวเลือกด้วยค่าที่เหมาะสมแล้ว ให้ส่งผ่านไฟล์ json และปรับใช้การตั้งค่าด้วยคำสั่งดังต่อไปนี้:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

### การตั้งค่าตัวเชื่อมต่อข้อมูลเว็บ

การตั้งค่าตัวเชื่อมต่อข้อมูลเว็บ (WDC) ในเทมเพลตด้านล่างระบุว่าได้เปิดใช้งาน WDC หรือไม่ ได้เปิดใช้งานการรีเฟรชของ WDC หรือไม่ และรายการที่อนุญาตหลักและรอง รายการที่อนุญาตระบุ URL WDC ที่อนุมัติสำหรับการใช้ในการติดตั้ง Tableau Server ของคุณ และโดเมนหรือ URL ที่ตัวเชื่อมต่อสามารถส่งคำขอและรับคำขอได้

### เทมเพลตการกำหนดค่า

ใช้เทมเพลตนี้เพื่อกำหนดการตั้งค่า WDC

**สำคัญ:** ตัวเลือกเอนทิตีทั้งหมดคำนึงถึงตัวอักษรพิมพ์ใหญ่และพิมพ์เล็ก

หากต้องการคำอธิบายเพิ่มเติมเกี่ยวกับไฟล์การกำหนดค่า เอนทิตี และคีย์ โปรดดู [ตัวอย่างไฟล์การกำหนดค่า](https://help.tableau.com/current/server-linux/th-th/config_file_example.htm)

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*"
          \]
        },
        "https://www.mysite.com:443/coolwdc/": {
          "secondaryWhitelist": \[
          "https://www.mysite.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

### การอ้างอิงไฟล์การกำหนดค่า

ตารางนี้รวมตัวเลือกทั้งหมดที่สามารถรวมอยู่ในชุดเอนทิตี `web-data-connector-settings` ได้

\_type

จำเป็น

ค่า: `webDataConnectorSettingsType`

อย่าเปลี่ยน

refreshEnabled

ตั้งค่าเป็น `false` เพื่อปิดใช้งานการรีเฟรชของ WDC ค่าเริ่มต้นคือ `true`

รายการที่อนุญาต

จำเป็น

สามารถมีเซตที่ตรงกันของรายการที่อนุญาตและรายการที่อนุญาตรองได้หนึ่งรายการหรือมากกว่า (เซตเดียวต่อ WDC) URL แรกที่ได้คือรายการที่อนุญาตซึ่งคุณได้ระบุ URL และพอร์ตของ WDC ที่มีรูปแบบดังนี้:

`<scheme>://<host>:<port>/<path>`

สำหรับ WDC หลายตัว ค่าของ `<port>` คือ 443 ซึ่งเป็นพอร์ตเริ่มต้นสำหรับ HTTPS แต่คุณสามารถตรวจดูค่าของตัวเชื่อมต่อของคุณได้ที่รายละเอียดแหล่งข้อมูลบน Tableau Server หรือ Tableau Cloud

secondaryWhitelist

จำเป็น

ระบุ URL หรือโดเมนที่ตัวเชื่อมต่อสามารถส่งและรับคำขอได้ ตัวอย่างเช่น คลัง JavaScript ภายนอก, REST API หรือไฟล์ในเครื่อง หากต้องการเพิ่มทั้งโดเมนในรายการที่อนุญาตรองนี้ คุณสามารถใช้สัญลักษณ์แทนค่า `.*` ต่อท้าย URL ได้ตามที่แสดงในตัวอย่างต่อไปนี้:

`https://www.example.com/.*`  

เปิดใช้งาน

ตั้งค่าเป็น `false` เพื่อปิดใช้งานของ WDC ค่าเริ่มต้นคือ `true`