---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 712f9e0ef597427eea6bc22d85c0f0cd1cbecd945a80117c66a853c33bfd3417
title: ผู้ใช้ไม่ถูกต้อง (SharePoint หรือ C#)
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5269197c4e6cd19fc1b5c71e8fbad2e7329b3c4cfeb309d5a3fb9f085d224490
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ผู้ใช้ไม่ถูกต้อง (SharePoint หรือ C#)

คุณอาจเจอกับข้อผิดพลาดนี้หากคุณกำหนดค่า Tableau Server สำหรับการตรวจสอบสิทธิ์ที่เชื่อถือได้

ตัวอย่างโค้ดสำหรับ SharePoint .dll อ้างอิงคำขอ GET ต่อไปนี้

SPContext.Current.Web.CurrentUser.Name

คำขอข้างต้นจะส่งคืนชื่อที่แสดงของผู้ใช้ Windows Active Directory ในปัจจุบัน หากคุณต้องการใช้ ID เข้าสู่ระบบ คุณจะต้องเปลี่ยนโค้ดเป็น

SPContext.Current.Web.CurrentUser.LoginName

หลังจากเปลี่ยน ให้รวบรวม SharePoint .dll ใหม่