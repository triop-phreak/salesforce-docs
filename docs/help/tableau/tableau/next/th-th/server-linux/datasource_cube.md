---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f176ebcb95c9c715301f4c6490629a25fcdd4ad5351bab23b6cd35963403910d
title: แหล่งข้อมูลคิวบ์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c2497e3708da51c046a864e0c3161a5b64515b504d518c4aeb9a1109f40e02f
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แหล่งข้อมูลคิวบ์

แหล่งข้อมูลคิวบ์ (หลายมิติข้อมูล) มีลักษณะเฉพาะที่ทำให้เป็นเอกลักษณ์ใน Tableau

แหล่งข้อมูลคิวบ์ไม่รองรับการเชื่อมต่อแบบส่งผ่าน ซึ่งหมายความว่าเมื่อมีการเผยแพร่แหล่งข้อมูลคิวบ์ คุณไม่สามารถทำการเชื่อมต่อจาก Tableau Server โดยใช้แหล่งข้อมูลได้ นอกจากนี้ ยังหมายความว่าคุณไม่สามารถสร้างเวิร์กบุ๊กโดยใช้แหล่งข้อมูลใน Tableau Server ได้อีกด้วย

การเผยแพร่แหล่งข้อมูลคิวบ์ไปยัง Tableau Server จะช่วยให้คุณจัดเก็บแหล่งข้อมูลบนเซิร์ฟเวอร์ได้ อย่างไรก็ตาม ในการใช้แหล่งข้อมูล คุณต้องดาวน์โหลดแหล่งข้อมูลไปที่ Tableau Desktop และใช้งานในเครื่อง หากต้องการดาวน์โหลดแหล่งข้อมูลที่เผยแพร่ คุณต้องทำดังนี้

- สิทธิ์การดาวน์โหลด/บันทึกเป็นสำหรับแหล่งข้อมูล หากต้องการข้อมูลเพิ่มเติม โปรดดู [สิทธิ์](https://help.tableau.com/v0.0/server-linux/th-th/permissions.htm#permissioncapabilities)
- ติดตั้งไดรเวอร์ที่ถูกต้องและเปิดพอร์ตบนคอมพิวเตอร์ที่ใช้ Tableau Desktop

สำหรับข้อมูลเกี่ยวกับการใช้แหล่งข้อมูลคิวบ์กับ Tableau Desktop [โปรดดูแหล่งข้อมูลคิวบ์](https://help.tableau.com/current/pro/desktop/th-th/cubes.htm)