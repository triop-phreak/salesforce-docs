---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8d3fbc4a28245ab54f013ed43c834dd39ec011ef2bedd09bcc8c7e39a82ea33
title: แก้ไขปัญหาคำเตือนการใช้งานดิสก์ของตารางข้อความ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e6294170fddb520fec8e213cf92e3180ce02681d66d1a8cac8799f6c1851e0d
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ไขปัญหาคำเตือนการใช้งานดิสก์ของตารางข้อความ

ในสถานการณ์ที่เกิดขึ้นไม่บ่อยนัก คุณอาจเห็นคำเตือนการใช้พื้นที่ดิสก์ที่บรรทัดคำสั่งหลังจากเรียกใช้คำสั่ง `rmtadmin status`

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

ข้อความจะปรากฏขึ้นเมื่อพื้นที่ดิสก์ถึงหรือเกินขีดจำกัดคำเตือนที่ 4 GB

โดยปกติแล้ว ฐานข้อมูลจะล้างตารางที่ไม่จำเป็นโดยอัตโนมัติ แต่หากคำเตือนนี้ปรากฏขึ้น ให้ทำตามขั้นตอนต่อไปนี้เพื่อล้างข้อมูลตารางด้วยตนเอง

1. หยุดเซิร์ฟเวอร์ RMT
    
    rmtadmin stop
2. เริ่มบริการฐานข้อมูล
    
    rmtadmin start --db
3. ล้างข้อมูลตารางที่ไม่จำเป็น:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. เปิดใช้งาน RMT Server:
    
    rmtadmin start

## ใครสามารถดำเนินการนี้ได้บ้าง

คุณจะต้องเป็น ก Resource Monitoring Tool ผู้ดูแลเพื่อเรียกใช้คำสั่งที่จำเป็น