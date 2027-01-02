---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e2f5474a4a5249b2e11976c5ffdea4e60528113bf932936ee682b6da3400c69
title: เพิ่มหรือลบไซต์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32fd096013f39374439b768cf0e406e75982c20a02e2cdb1128c7aa511c355c4
description: Add or delete sites on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มหรือลบไซต์

Tableau Server มาพร้อมกับไซต์หนึ่งชื่อค่าเริ่มต้น ผู้ดูแลระบบเซิร์ฟเวอร์สามารถเพิ่มหรือลบไซต์ได้ตามความต้องการขององค์กรที่เปลี่ยนแปลง

## เพิ่มไซต์

1. ทำอย่างใดอย่างหนึ่งต่อไปนี้:
    
    - หากคุณกำลังเพิ่มไซต์ลงในเซิร์ฟเวอร์เป็นครั้งแรก ให้เลือก**การตั้งค่า** > **เพิ่มไซต์**แล้วคลิก**เพิ่มไซต์**
        
        ![เพิ่มตัวเลือกไซต์พร้อมคำแนะนำในการโฮสต์หลายไซต์บน Tableau Server](/tableau/next/th-th/server-linux/th-th/Img/sites_add_ss.png)
    - ถ้าคุณเคยเพิ่มไซต์มาก่อน ในเมนูไซต์ คลิก**จัดการไซต์ทั้งหมด**แล้วคลิก**ไซต์ใหม่**
        
        ![ตัวเลือก Tableau Cloud ในการเพิ่มไซต์ใหม่](/tableau/next/th-th/server-linux/th-th/Img/sites_add_multi.png)
2. [แก้ไขการตั้งค่าของไซต์](https://help.tableau.com/v0.0/server-linux/th-th/sites_add.htm)เพื่อปรับแต่งให้เหมาะกับองค์กรของคุณ

## ลบไซต์

ผู้ดูแลระบบเซิร์ฟเวอร์สามารถลบไซต์ที่เพิ่มลงใน Tableau Server ได้ การลบไซต์ยังนำเวิร์กบุ๊กและแหล่งข้อมูลที่เผยแพร่ไปยังไซต์ ตลอดจนผู้ใช้ออกด้วย หากผู้ใช้อยู่ในไซต์เพิ่มเติม จะไม่ถูกลบออก หากต้องการลบผู้ใช้อย่างถาวร ให้ไปที่หน้าผู้ใช้ของเซิร์ฟเวอร์

**หมายเหตุ:** ไม่สามารถลบไซต์ค่าเริ่มต้นได้

1. ในเมนูไซต์ คลิก**จัดการไซต์ทั้งหมด**แล้วคลิก**ไซต์**
2. เลือกไซต์ที่คุณต้องการลบออก จากนั้นบนเมนูการดำเนินการ ให้คลิกลบ
3. คลิก**ลบ**ในกล่องโต้ตอบการยืนยันที่ปรากฏขึ้น