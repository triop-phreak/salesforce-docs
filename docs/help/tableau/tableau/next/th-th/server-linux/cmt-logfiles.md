---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b699fc7900cdc2e10bb7428bb5f4d7d5186d8e56b1bb7f77db9a26ce484b44e8
title: ไฟล์บันทึก Content Migration Tool ของ Tableau
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b898a10d225b39e4c34b14429075ab3a6ee9360388a20e2d577c0f31f07731ae
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไฟล์บันทึก Content Migration Tool ของ Tableau

Content Migration Tool ของ Tableau จะสร้างไฟล์บันทึกเมื่อคุณเรียกใช้การย้ายข้อมูล สิ่งเหล่านี้มีประโยชน์สำหรับการแก้ปัญหา

**หมายเหตุ:** หากต้องการข้อมูลเกี่ยวกับการตั้งค่า Content Migration Tool ทั้งหมด โปรดดู [การตั้งค่า Content Migration Tool ของ Tableau](https://help.tableau.com/v0.0/server-linux/th-th/cmt-settings.htm)

## Content Migration Tool ตำแหน่งไฟล์บันทึก

หากต้องการค้นหาไฟล์บันทึก Content Migration Tool จากภายใน Content Migration Tool

1. เริ่ม Content Migration Tool
2. คลิก Help และ Settings
    
    ![ตัวเลือก “การตั้งค่า” ในเมนูดรอปดาวน์ “ความช่วยเหลือ”](/tableau/next/th-th/server-linux/th-th/Img/cmt-help-settings.png)
3. ในกล่องโต้ตอบ Settings ให้คลิก Open Log Folder
    
    ![เคอร์เซอร์วางเหนือเหนือปุ่มสีน้ำเงินที่มีป้ายกำกับว่า “เปิดโฟลเดอร์บันทึก”](/tableau/next/th-th/server-linux/th-th/Img/cmt-logfile-folder.png)
    
    หน้าต่างจะเปิดขึ้นพร้อมกับไฟล์บันทึก

หากคุณกำลังทำงานกับฝ่ายสนับสนุนของ Tableau และพวกเขาขอให้คุณส่งไฟล์บันทึก โปรดบีบอัดไฟล์ก่อนที่จะส่งให้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการส่งไฟล์บันทึกไปยัง Tableau โปรดดู [ฐานความรู้ของ Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=th-th)

## ใครสามารถดำเนินการนี้ได้บ้าง

โดยปกติ รายการงานที่ระบุไว้ข้างต้นสามารถทำได้โดยผู้ใช้ที่มีสิทธิ์การเข้าถึงระดับผู้ดูแลระบบในเครื่องเท่านั้น