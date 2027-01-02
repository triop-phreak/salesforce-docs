---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0d2f347f4a64b9ce609c84dc43b518b0f1341f910151a29f9ca350658edbd1e
title: ขั้นตอนง่ายๆ ในการเผยแพร่เวิร์กบุ๊ก
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/publish_workbooks_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/publish_workbooks_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05505f55b6beb502466402f58f756ae687c744c8e9b54a7e704953348cd55af3
description: Simple steps to publish a workbook to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนง่ายๆ ในการเผยแพร่เวิร์กบุ๊ก

เมื่อต้องการแชร์เวิร์กบุ๊กกับเพื่อนร่วมงาน คุณสามารถเผยแพร่เวิร์กบุ๊กไปยัง Tableau Server หรือ Tableau Cloud ได้ง่ายๆ ในไม่กี่คลิก จากตำแหน่งนั้น คนอื่นๆ จะสามารถดูเวิร์กบุ๊ก โต้ตอบกับเวิร์กบุ๊ก และแม้แต่แก้ไขเวิร์กบุ๊กได้หากสิทธิ์ของเซิร์ฟเวอร์อนุญาต

ก่อนเผยแพร่เวิร์กบุ๊ก โปรดตรวจสอบว่าคุณรู้ข้อมูลต่อไปนี้

- ชื่อของเซิร์ฟเวอร์และวิธีเข้าสู่ระบบ หากองค์กรของคุณใช้ Tableau Cloud คุณสามารถคลิกลิงก์ “การเชื่อมต่อด่วน”
- แนวทางการเผยแพร่ที่ผู้ดูแลระบบ Tableau ของคุณอาจมี เช่น ชื่อโปรเจกต์ที่คุณควรเผยแพร่

## เผยแพร่เวิร์กบุ๊ก

1. เปิดเวิร์กบุ๊กใน Tableau Desktop แล้วคลิกปุ่มแชร์ในแถบเครื่องมือ
    
    ![ไอคอนแชร์ - คลิกเพื่อแชร์เวิร์กบุ๊กบนเซิร์ฟเวอร์](/tableau/current/th-th/pro/desktop/th-th/Img/share_button.png)
    
    หากยังไม่ได้เข้าสู่ระบบ Tableau Server หรือ Tableau Cloud ให้ดำเนินการในขั้นตอนนี้ หากยังไม่มีไซต์ คุณสามารถสร้างใน Tableau Cloud ได้
2. ในกล่องโต้ตอบ “เผยแพร่เวิร์กบุ๊ก” เลือกโปรเจกต์สำหรับการเผยแพร่
3. ตั้งชื่อเวิร์กบุ๊กโดยขึ้นอยู่กับว่าคุณกำลังสร้างเวิร์กบุ๊กใหม่หรือเผยแพร่ทับเวิร์กบุ๊กเดิม
4. ใน “แหล่งข้อมูล” ให้เลือกแก้ไข สำหรับการตรวจสอบสิทธิ์ ให้เลือกอนุญาตการเข้าถึงการรีเฟรชหรือฝังรหัสผ่าน
    
    การเชื่อมต่อข้อมูลบางรายการอาจมีตัวเลือกการตรวจสอบสิทธิ์เพียงรายการเดียว หากไม่มีปรากฏขึ้น ให้ปล่อยไว้ตามนั้น
    
    ![](/tableau/current/th-th/pro/desktop/th-th/Img/publish-workbook-manage-datasources.png)
5. คลิกเผยแพร่
    
    หากคุณเผยแพร่เวิร์กบุ๊กเป็นครั้งแรก ลองทดสอบบนเซิร์ฟเวอร์และแก้ไขข้อบกพร่องใดๆ ที่มีก่อนบอกให้ผู้ใช้รายอื่นทราบว่าเวิร์กบุ๊กใช้ได้แล้ว

หากต้องการรายละเอียดเพิ่มเติม โปรดดูหัวข้อเหล่านี้

- [ขั้นตอนที่ครอบคลุมในการเผยแพร่เวิร์กบุ๊ก](https://help.tableau.com/current/pro/desktop/th-th/publish_workbooks_howto.htm)
- [เผยแพร่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_datasources.htm)
- [ตั้งค่าข้อมูลเข้าสู่ระบบสำหรับการเข้าถึงข้อมูลที่คุณเผยแพร่](https://help.tableau.com/current/pro/desktop/th-th/publishing_sharing_authentication.htm)

## บอกให้ผู้อื่นทราบว่าสามารถใช้เวิร์กบุ๊กบนเซิร์ฟเวอร์ได้

1. ตรวจสอบให้แน่ใจว่าเพื่อนร่วมงานของคุณสามารถเข้าถึงไซต์และโปรเจกต์ที่คุณเผยแพร่เวิร์กบุ๊กได้
2. ส่ง[ลิงก์ไปยังเวิร์กบุ๊กโดยตรง](https://help.tableau.com/current/pro/desktop/th-th/shareworkbooks.htm)ให้เพื่อนร่วมงาน
3. หลังจากเพื่อนร่วมงานเข้าสู่ระบบแล้ว มุมมองจะเปิดให้ดู โต้ตอบ หรือแก้ไข