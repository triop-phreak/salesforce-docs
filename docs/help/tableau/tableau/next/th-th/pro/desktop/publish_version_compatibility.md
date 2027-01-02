---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2ab7a4e4b983e56834cbd3ccf9ba7d210effa7b5a938ee5c5d40e7c23282ac1
title: ทำเวิร์กบุ๊กให้เข้ากันได้กับเวอร์ชันเก่า
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 472f204479fcaffcc5e3cc1adfea7cf527984bffef1bbde1a8c3c2ebfe18a440
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ทำเวิร์กบุ๊กให้เข้ากันได้กับเวอร์ชันเก่า

คุณสามารถดาวน์เกรดเวิร์กบุ๊กเพื่อแชร์กับผู้ที่ใช้ผลิตภัณฑ์ Tableau เวอร์ชันเก่า

**สำคัญ:** เมื่อดาวน์เกรดสำหรับเวอร์ชันเก่า ระบบจะลบฟีเจอร์หรือฟังก์ชันที่ใช้งานไม่ได้ในเวอร์ชันนั้นเพื่อให้เข้ากันได้ นอกจากนี้ ฟิลด์ที่คำนวณทั้งหมดที่สร้างขึ้นในเวอร์ชันใหม่ซึ่งใช้ฟังก์ชันที่ไม่มีในเวอร์ชันเก่าจะต้องได้รับการแก้ไขหรือนำออกด้วยตนเองเมื่อดาวน์เกรด

## ส่งออกไปยังเวอร์ชันก่อนหน้าจาก Tableau Desktop

1. ใน Tableau Desktop ให้เลือกไฟล์ > ส่งออกเป็นเวอร์ชัน แล้วเลือกเวอร์ชันที่ต้องการดาวน์เกรด (เวอร์ชันเก่าสุดที่คุณส่งออกได้คือ Tableau Desktop 10.5)

![เมนูดรอปดาวน์ “ส่งออกเป็นเวอร์ชัน” แสดงเวอร์ชันส่งออกที่ใช้ได้หลายรายการ](/tableau/next/th-th/pro/desktop/th-th/Img/export_as.png)

3. บันทึกเวิร์กบุ๊กไปยัง “ที่เก็บใน Tableau ของฉัน” หรือเลือกโฟลเดอร์

## ดาวน์เกรดเวิร์กบุ๊กเมื่อเผยแพร่ไปยัง Tableau Server

หากกำลังใช้ Tableau Desktop เวอร์ชันใหม่ร่วมกับ Tableau Server เวอร์ชันเก่า คุณสามารถดาวน์เกรดเวิร์กบุ๊กสำหรับ Tableau Server เวอร์ชันเก่าได้เมื่อเลือกเซิร์ฟเวอร์ > เผยแพร่เวิร์กบุ๊ก ข้อความเตือนจะปรากฏเพื่อบ่งบอกว่าเวิร์กบุ๊กจะถูกดาวน์เกรดเมื่อเผยแพร่ ดังนี้

![กล่องโต้ตอบการเผยแพร่เวิร์กบุ๊กไปยัง Tableau Server ที่มีคำเตือน “เซิร์ฟเวอร์กำลังเรียกใช้เวอร์ชันเก่ากว่าสำเนา Tableau Desktop ของคุณ เวิร์กบุ๊กจะถูกดาวน์เกรดบนและอาจสูญเสียฟังก์ชันการทำงานบางอย่าง แหล่งข้อมูลทั้งหมดต้องฝังอยู่ในเวิร์กบุ๊ก”](/tableau/next/th-th/pro/desktop/th-th/Img/downgrade_workbook.png)

หากคุณเปิดเวิร์กบุ๊กที่ดาวน์เกรดขึ้นมาในภายหลังบน Tableau Desktop เวอร์ชันใหม่กว่า คุณจะเห็นข้อความดังที่แสดงด้านล่าง คุณอาจต้องเพิ่มฟีเจอร์ที่ถูกลบไปเมื่อดาวน์เกรดเวิร์กบุ๊ก

![ข้อความเตือน: เวิร์กบุ๊กจะอัปเกรดจากเวอร์ชัน 10.3 เป็นเวอร์ชัน 10.4 เมื่อบันทึก แอปพลิเคชันเวอร์ชันก่อนหน้าจะอ่านไฟล์ที่อัปเกรดไม่ได้](/tableau/next/th-th/pro/desktop/th-th/Img/downgrade_workbook_upgrade.png)

**หมายเหตุ:** แหล่งข้อมูลจะไม่ถูกดาวน์เกรดระหว่างการเผยแพร่

## ดาวน์โหลดเวอร์ชันเก่ากว่าจาก Tableau Cloud หรือ Tableau Server

หากใช้ Tableau Cloud หรือ Tableau Server คุณสามารถดาวน์โหลดเวิร์กบุ๊กเพื่อเปิดใน Tableau Desktop เวอร์ชันเก่ากว่าได้

1. หากต้องการระบุเวอร์ชัน Tableau Desktop ที่ใช้งานอยู่ ให้เลือกความช่วยเหลือ > เกี่ยวกับ Tableau จากเมนูด้านบน
    
    ![เมนูความช่วยเหลือเกี่ยวกับ Tableau Desktop ที่เลือก “เกี่ยวกับ Tableau” ไว้](/tableau/next/th-th/pro/desktop/th-th/Img/Desktop_AboutTableau.png)
2. เปิดมุมมองที่ต้องการดาวน์โหลดใน Tableau Server หรือ Tableau Cloud
3. คลิกปุ่ม**ดาวน์โหลด** แล้วคลิก**เวิร์กบุ๊ก Tableau**
4. เลือกเวอร์ชันที่ต้องการส่งออก (เวอร์ชันเก่าสุดที่คุณดาวน์โหลดได้คือ Tableau Desktop 10.5)

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ดาวน์โหลดมุมมองและเวิร์กบุ๊ก](https://help.tableau.com/v0.0/pro/desktop/th-th/export.htm)

## ทรัพยากรเพิ่มเติมเกี่ยวกับความเข้ากันได้

ในคู่มือการนำไปใช้งาน Tableau โปรดดูข้อมูลเพิ่มเติมเกี่ยวกับการโต้ตอบของผลิตภัณฑ์ Tableau เวอร์ชันต่างๆ ที่[ทำเวิร์กบุ๊กให้เข้ากันได้ระหว่างเวอร์ชัน](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_compatibility.htm)