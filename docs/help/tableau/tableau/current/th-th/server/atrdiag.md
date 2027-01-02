---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b764bf816e9b8edabff700ec326746b05842cda670940b4daffc6d485989b5e
title: การอ้างอิงบรรทัดคำสั่ง ATRDiag.exe
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/atrdiag.md
canonical_url: https://help.tableau.com/current/server/th-th/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a76206c35abe8b85baf2a286567086fc57c730ed31021184484aaf4528ba763d
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอ้างอิงบรรทัดคำสั่ง ATRDiag.exe

คุณสามารถใช้ยูทิลิตี้บรรทัดคำสั่งเพื่อจัดการปัญหาเรื่องการให้สิทธิ์อนุญาตที่เกี่ยวข้องกับฟีเจอร์ การจัดการใบอนุญาตตามการเข้าสู่ระบบ และการให้สิทธิ์เรียกใช้ (ATR) ได้

## สรุป

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**หมายเหตุ:** ตัวเลือก ATRDiag ทั้งหมดไม่คำนึงถึงตัวพิมพ์เล็กและตัวพิมพ์ใหญ่

## ตัวเลือก

`-dumpATR`

แสดงการให้สิทธิ์เรียกใช้ (ATR) ที่ใช้ได้ในข้อความแจ้งคำสั่ง (หากมี) ใช้ `-version/-product/-subProduct/-version` เพื่อควบคุม ATR ที่มีการดัมพ์หากใช้ได้มากกว่าหนึ่งรายการ

`-showAll`

แจกแจงเนื้อหาของรีจิสทรีเพื่อดู ATR ที่พร้อมใช้งาน (ATR บางส่วนอาจใช้ไม่ได้)

`-showVerbose`

แจกแจงเนื้อหาของรีจิสทรีและใช้ `-version/-product/-subProduct/-version` เพื่อระบุตามผลิตภัณฑ์

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

ค่าเริ่มต้นคือ "Tableau Desktop" ต้องระบุ "Tableau Server" เพื่อแสดง ATR เซิร์ฟเวอร์

ตัวอย่าง: `atrdiag -product "Tableau Server"`

![หน้าต่างข้อความแจ้งคำสั่งที่มีรายละเอียดแอตทริบิวต์](/tableau/current/th-th/server/th-th/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

ค่าเริ่มต้นคือ “Professional”

`-version {version}`

ไม่มีค่าเริ่มต้น ค่าที่ใช้ได้สำหรับฟิลด์นี้คือ “Tableau 2021.1”

`-setVersion {version}`

คงค่าเริ่มต้นสำหรับ -version ไว้

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

แสดงข้อมูลบันทึก ATR

`-status`

ระบุสถานะฟีเจอร์ ATR (เปิดใช้หรือปิดใช้อยู่) เซิร์ฟเวอร์ใบอนุญาต และทิ้ง ATR

`-deleteAllATRs`

นำ ATR ทั้งหมดที่แสดงในเครื่องออก

`-deleteInvalidATRs`

นำ ATR ทั้งหมดที่ไม่ถูกต้องออก

`-deleteATR {atrIdToDelete}`

นำ ATR ออกโดย ID

`-enableATRFeature`

เปิดฟีเจอร์ ATR ต้องเรียกใช้ในฐานะผู้ดูแล สำหรับใช้บน Tableau Desktop เท่านั้น

`-disableATRFeature`

ปิดฟีเจอร์ ATR ต้องเรียกใช้ในฐานะผู้ดูแล สำหรับใช้บน Tableau Desktop เท่านั้น

`-enableLBLMFeature`

เปิด การจัดการใบอนุญาตตามการเข้าสู่ระบบ (LBLM) ต้องเรียกใช้ในฐานะผู้ดูแล

`-disableLBLMFeature`

ปิด การจัดการใบอนุญาตตามการเข้าสู่ระบบ (LBLM) ต้องเรียกใช้ในฐานะผู้ดูแล

`-requireLBLMFeature`

กำหนดฟีเจอร์ การจัดการใบอนุญาตตามการเข้าสู่ระบบ (LBLM) เป็นจำเป็น ต้องเรียกใช้ในฐานะผู้ดูแล

`-setDuration {seconds}`

กำหนด `ATRRequestedDurationSeconds` เป็นวินาที ต้องเรียกใช้ในฐานะผู้ดูแล

## ตัวเลือกที่ใช้ได้ทุกส่วน

`-h, --help`

ไม่บังคับ

แสดงความช่วยเหลือสำหรับคำสั่ง