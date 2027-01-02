---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cecce66714cb2700e180beed970d266de85814d87382dba3f4810cf1c4b170b7
title: อัปเกรดเซิร์ฟเวอร์ - ปิดใช้งานงานที่กำหนดเวลา
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ebd081da13a0d67d298127eccc3dc29c0e8087603536487b1625a4ec7d45be4
description: Disable scheduled tasks before upgrading Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ปิดใช้งานงานที่กำหนดเวลา

**สำคัญ:** เราขอแนะนำอย่างยิ่งให้ปิดทาสก์ที่กำหนดเวลาก่อนทำการอัปเกรด ซึ่งรวมถึงการอัปเดตเนื้อหาข้อมูลทั้งหมด และควรทำก่อนที่คุณจะสร้างการสำรองข้อมูลก่อนการอัปเกรด ซึ่งอาจเกี่ยวข้องกับการปิดการใช้งานที่ถูกทริกเกอร์ภายนอก Tableau Server เช่นงานที่เริ่มต้นผ่านการรีเฟรชการแยกข้อมูลที่ใช้ REST API หรือใช้ tabcmd

ทำตามขั้นตอนต่อไปนี้เพื่อปิดใช้งานการรีเฟรช ลำดับงาน และการสมัครรับข้อมูลแยกตามกำหนดการทั้งหมด

1. [เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/sign_in_server_admin.htm) ในฐานะผู้ดูแลระบบ Tableau Server
2. ไปยังหน้ากำหนดการสำหรับทั่วทั้งเซิร์ฟเวอร์:
    
    - ใน Tableau Server ที่มีเพียงไซต์เดียว (ค่าเริ่มต้น) ให้คลิกกำหนดการที่หน้าต่างด้านซ้าย
    - ใน Tableau Server ที่มีมากกว่าหนึ่งไซต์ ให้คลิกจัดการทุกไซต์ในเมนูแบบเลื่อนลงที่ด้านบนของหน้าต่างด้านซ้าย แล้วคลิกกำหนดการ
3. ที่หน้ากำหนดการ คลิก เลือกทั้งหมด
4. บนเมนูดำเนินการ ให้เลือกปิดใช้งาน แล้วคลิกปิดใช้งานในข้อความแจ้งผลลัพธ์

ดำเนินการต่อไปที่: [อัปเกรดเซิร์ฟเวอร์เดี่ยว -- เรียกใช้การตั้งค่า](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-singlenode-setup.htm) หรือ [การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-multinode-setup.htm)