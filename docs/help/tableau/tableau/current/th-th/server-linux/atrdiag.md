---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1654dce6f1532bf417735c5d8a24bdde9614ba6f54ce442661f38a14c75cab39
title: การอ้างอิงบรรทัดคำสั่ง ATRDiag.exe
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aa2e58c2176f722e610677e6b8135cb470e2fc877d263e263dd55088f27ce4a
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอ้างอิงบรรทัดคำสั่ง ATRDiag.exe

คุณสามารถใช้ยูทิลิตี้บรรทัดคำสั่งเพื่อจัดการปัญหาเรื่องการให้สิทธิ์อนุญาตที่เกี่ยวข้องกับฟีเจอร์ การจัดการใบอนุญาตตามการเข้าสู่ระบบ และการให้สิทธิ์เรียกใช้ (ATR) ได้

## สรุป

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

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

![หน้าต่างข้อความแจ้งคำสั่งที่มีรายละเอียดแอตทริบิวต์](/tableau/current/th-th/server-linux/th-th/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

ค่าเริ่มต้นคือ “Professional”

`-container`

โหมดคอนเทนเนอร์ เฉพาะ Tableau Server เท่านั้น ต้องระบุ `-product "Tableau Server"`

`-serverDataPath`

ตำแหน่งข้อมูลเซิร์ฟเวอร์ภายใต้โหมดคอนเทนเนอร์ ค่าเริ่มต้นคือ `"/var/opt/tableau/tableau_server/"`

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