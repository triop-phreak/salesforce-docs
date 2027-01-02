---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86675ca66cb6eb820eb15ce66990c86962f637b16e6fb994e1c700eaeee33731
title: Tableau Extract API
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fe8ae7cf27e29ba8af3754a6cdb99a8ecde0bc9de078069ab7aeb56e945db7f
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Hyper API

คุณสามารถใช้ Tableau Hyper API เพื่อสร้างไฟล์การแยกข้อมูล `.hyper` ได้ (รองรับใน Tableau 10.5 และใหม่กว่า) คุณสามารถใช้ Hyper API เพื่อสร้างแอปพลิเคชันที่สามารถแทรก อ่าน อัปเดต และลบข้อมูลจากไฟล์เหล่านั้นได้

- หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Hyper API โปรดดู[เอกสารประกอบเกี่ยวกับ Hyper API](https://help.tableau.com/current/api/hyper_api/th-th/)
- หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับรูปแบบ `.hyper` โปรดดู[การอัปเกรดการแยกข้อมูลเป็นรูปแบบ .hyper](https://help.tableau.com/v0.0/public/desktop/th-th/extracting_upgrade.htm)

หากคุณใช้ Tableau 10.5 และใหม่กว่า คุณสามารถใช้[อัปเกรดจาก Extract API 2.0 เป็น Hyper API](https://help.tableau.com/current/api/hyper_api/th-th/docs/hyper_api_upgrade.html) เพื่อสร้างไฟล์ `.hyper` ได้ด้วย แต่ Hyper API จะมีตัวเลือกให้ใช้งานกับไฟล์การแยกข้อมูลมากกว่าและมีประสิทธิภาพที่ปรับปรุงให้ดีขึ้น

Hyper API ทำงานบน Windows, Linux และ macOS และรองรับภาษาโปรแกรมหลายรายการ ซึ่งรวมถึง C++, Java และ Python และ .NET (C#)