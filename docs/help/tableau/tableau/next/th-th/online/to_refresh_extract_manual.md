---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1817fd2c76892b39133d88f96e5328235e93ae7306c90b1fa3ffced09a3f856f
title: เริ่มต้นงานรีเฟรชด้วยตนเอง
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaa7378e33b9f01838c96e2f6d682a278cfc5052aa00af8aed57db2462fc40a7
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เริ่มต้นงานรีเฟรชด้วยตนเอง

คุณสามารถรีเฟรชการแยกข้อมูลที่โฮสต์โดยผู้ให้บริการข้อมูลระบบคลาวด์ส่วนใหญ่ได้โดยตรงบน Tableau Cloud คุณสามารถเรียกใช้การรีเฟรชจาก Tableau Bridge สำหรับแหล่งข้อมูลที่คุณได้ตั้งค่าเอาไว้บนนั้น

หากแหล่งข้อมูลมีการรีเฟรชที่กำหนดเวลาไว้ การเรียกใช้การรีเฟรชด้วยตนเองจะไม่มีผลต่อกำหนดการ

## เรียกใช้การรีเฟรชบน Tableau Cloud

1. เข้าสู่ระบบไซต์ Tableau Cloud ซึ่งได้เผยแพร่แหล่งข้อมูลไว้
2. บนหน้าแหล่งข้อมูล ให้เลือกไอคอนการดำเนินการเพิ่มเติม (....) ถัดจากแหล่งข้อมูลที่คุณต้องการจะรีเฟรช จากนั้นจึงเลือกรีเฟรชการแยกข้อมูลตอนนี้จากเมนู
    
    ![](/tableau/next/th-th/online/th-th/Img/data_source_refresh_manual_221x707.png)
3. ใต้รีเฟรชการแยกข้อมูลตอนนี้ให้คลิกรีเฟรชแบบเพิ่มหน่วยหรือรีเฟรชแบบเต็ม
    
    ![](/tableau/next/th-th/online/th-th/Img/data_source_refresh_now_617x132.png)

การรีเฟรชแบบเพิ่มหน่วย

ตัวเลือกนี้จะดึงและผนวกเฉพาะข้อมูลใหม่เข้ากับการแยกข้อมูล ซึ่งจะช่วยลดเวลาในการดาวน์โหลด

การรีเฟรชแบบเต็ม

ตัวเลือกนี้จะสร้างการแยกข้อมูลทั้งหมดใหม่ตั้งแต่ต้น ซึ่งอาจใช้เวลานานขึ้นและสิ้นเปลืองฐานข้อมูล

**หมายเหตุ:** สำหรับแหล่งข้อมูลที่มีการรีเฟรชที่กำหนดเวลาไว้ ผู้ดูแลไซต์ยังสามารถเริ่มการรีเฟรชได้จากเมนูการดำเนินการบนงาน > หน้าการรีเฟรชการแยกข้อมูล

## เรียกใช้การรีเฟรชในไคลเอ็นต์ Tableau Bridge

เปิด Tableau Bridge จากถาดระบบของ Windows แล้วเลือกไอคอนเรียกใช้ตอนนี้ (![](/tableau/next/th-th/online/th-th/Img/to_sync_runnow_icon.png)) สำหรับแหล่งข้อมูล