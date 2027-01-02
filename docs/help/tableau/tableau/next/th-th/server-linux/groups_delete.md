---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 984d4858fceff25768f5350ea57ce7ba9978584643939b4890a3ce87d844bb04
title: ลบกลุ่ม
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c11c171abae4450e5095f4590030c8d1f00ea4cfc63a529ed758740b01efdc0
description: Delete groups on a Tableau site and understand the effects on users.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ลบกลุ่ม

คุณสามารถลบกลุ่มใดก็ได้จากเซิร์ฟเวอร์ ยกเว้นกลุ่มผู้ใช้ทั้งหมด เมื่อลบกลุ่ม ระบบจะนำผู้ใช้ออกจากกลุ่ม แต่จะไม่ลบผู้ใช้ออกจากไซต์

1. เข้าสู่ระบบไซต์ Tableau Server เป็นผู้ดูแล
2. คลิกกลุ่มจากบานหน้าต่างนำทางด้านซ้าย
3. ในหน้า “กลุ่ม” ให้เลือกอย่างน้อยหนึ่งกลุ่มเพื่อลบ
4. เลือกการดำเนินการ \> ลบ
    
    ![หน้ากลุ่มที่แสดงกลุ่มที่เลือกไว้สองกลุ่มและมีการไฮไลต์การดำเนินการลบกลุ่ม](/tableau/next/th-th/server-linux/th-th/Img/groups6.png)

## ผลกระทบของการลบกลุ่ม

### กลุ่มในเซตกลุ่ม

ตั้งแต่ Tableau Server 2024.2) สามารถเพิ่มกลุ่มลงในเซตกลุ่มได้ เมื่อสิทธิ์เนื้อหาขึ้นอยู่กับเซตกลุ่ม ความสามารถของเนื้อหาจะได้รับการประเมินเมื่อผู้ใช้อยู่ในกลุ่มทั้งหมดในเซตกลุ่ม หากกลุ่มที่อยู่ในเซตกลุ่มถูกลบ ก็จะสามารถเปลี่ยนสิทธิ์เข้าถึงของผู้ใช้สำหรับเนื้อหา Tableau ได้เมื่อสิทธิ์ของเนื้อหาขึ้นอยู่กับเซตกลุ่ม