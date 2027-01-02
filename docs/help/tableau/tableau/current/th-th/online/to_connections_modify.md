---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e56a74532c4a920b849a13abde08e77e5bd752a71bebdda7112fd216b31724c
title: แก้ไขการเชื่อมต่อบน Tableau Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/th-th/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2e2349f4a426303664444b256cade48f6802b310d58627046379caf31f9e164
description: Edit published data source connection information on Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ไขการเชื่อมต่อบน Tableau Cloud

ผู้ดูแลระบบและเจ้าของแหล่งข้อมูลสามารถจัดการข้อมูลการเชื่อมต่อของแหล่งข้อมูลที่เผยแพร่ได้ ข้อมูลการเชื่อมต่อจะอธิบายแหล่งข้อมูล เจ้าของ และวิธีการเข้าถึงข้อมูล คุณสามารถฝังข้อมูลเข้าสู่ระบบฐานข้อมูลไว้ในการเชื่อมต่อเพื่อให้ผู้ใช้สามารถเข้าถึงข้อมูลได้โดยตรงหรือเปิดใช้งานการรีเฟรชตามกำหนดเวลาสำหรับการแยกข้อมูลได้ หรือคุณสามารถตั้งค่าการเชื่อมต่อเพื่อให้ผู้ใช้ได้รับข้อความแจ้งให้เข้าสู่ระบบได้ และยังสามารถเปลี่ยนชื่อเซิร์ฟเวอร์สำหรับข้อมูลบนคลาวด์ได้ด้วย

เจ้าของแหล่งข้อมูลหรือผู้ดูแลไซต์สามารถจัดการข้อมูลนี้ได้โดยตรงบนไซต์ ตัวอย่างเช่น คุณสามารถอัปเดตแท็กหรือเปลี่ยนเจ้าของแหล่งข้อมูลได้โดยไม่ต้องเผยแพร่แหล่งข้อมูลอีกครั้ง

1. บนไซต์ที่มีแหล่งข้อมูลที่คุณต้องการแก้ไข ให้เปิดหน้าสำรวจ จากนั้นกรองเพื่อแสดง All Data Sources (แหล่งข้อมูลทั้งหมด)
    
    ![สำรวจการกรองแหล่งข้อมูล](/tableau/current/th-th/online/th-th/Img/connections1.png)
    
    หากมีแหล่งข้อมูลจำนวนมาก ให้ใช้ตัวกรองเพื่อจำกัดรายการให้แคบลง
    
    ![ตัวเลือกตัวกรอง](/tableau/current/th-th/online/th-th/Img/connection_filter.png)
2. เลือกช่องทำเครื่องหมายถัดจากแหล่งข้อมูลที่คุณต้องการอัปเดต และบนเมนู Actions (การดำเนินการ) ให้เลือกEdit Connection (แก้ไขการเชื่อมต่อ)
    
    **หมายเหตุ:** หากต้องการแก้ไขประเภทการเชื่อมต่อของการรีเฟรชการแยกข้อมูลสำหรับกำหนดการออนไลน์เพื่อใช้ Tableau Cloud แทน Bridge โปรดดู[เปลี่ยนประเภทการเชื่อมต่อของการรีเฟรชพื่อใช้ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_sync_signout_unlink.htm#use_cloud)
3. อัปเดตข้อมูลการเชื่อมต่อแล้วคลิก Save (บันทึก)
    
    สำหรับการเชื่อมต่อที่รองรับการใช้ข้อมูลเข้าสู่ระบบที่บันทึกไว้เพื่อรีเฟรชข้อมูล โปรดดู[รีเฟรชข้อมูลด้วยการใช้ข้อมูลเข้าสู่ระบบที่บันทึกไว้](https://help.tableau.com/current/online/th-th/to_fresh_data_saved_credentials.htm)
    
    **หมายเหตุ**: ปุ่มทดสอบการเชื่อมต่อไม่รองรับการเชื่อมต่อ Bridge สำหรับวิธีทางเลือกในการทดสอบการเชื่อมต่อของคุณด้วยปุ่มนี้ ให้ลองเรียกใช้การรีเฟรชด้วยตนเองเพื่อทดสอบการเชื่อมต่อแทน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเรียกใช้การรีเฟรชด้วยตนเอง โปรดดู [เริ่มต้นงานรีเฟรชด้วยตนเอง](https://help.tableau.com/current/online/th-th/to_refresh_extract_manual.htm)
4. รีเฟรชหน้าการเชื่อมต่อข้อมูล (กด F5 หรือ Ctrl+R) เพื่อให้การเปลี่ยนแปลงของคุณมีผล