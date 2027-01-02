---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e228ce79e6730c1691e25143e2ff4e935376bcef335fe9c6141de9b6ac00af0
title: อัปเกรดเซิร์ฟเวอร์ - ปิดใช้งานงานที่กำหนดเวลา
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb8c982966ec38233f76ca1c1f96893c263db76a39b0a11eb5e010f8a40dcda2
description: Disable scheduled tasks before upgrading Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ปิดใช้งานงานที่กำหนดเวลา

**สำคัญ:** เราขอแนะนำอย่างยิ่งให้ปิดทาสก์ที่กำหนดเวลาก่อนทำการอัปเกรด ซึ่งรวมถึงการอัปเดตเนื้อหาข้อมูลทั้งหมด และควรทำก่อนที่คุณจะสร้างการสำรองข้อมูลก่อนการอัปเกรด ซึ่งอาจเกี่ยวข้องกับการปิดการใช้งานที่ถูกทริกเกอร์ภายนอก Tableau Server เช่นงานที่เริ่มต้นผ่านการรีเฟรชการแยกข้อมูลที่ใช้ REST API หรือใช้ tabcmd

ทำตามขั้นตอนต่อไปนี้เพื่อปิดใช้งานการรีเฟรช ลำดับงาน และการสมัครรับข้อมูลแยกตามกำหนดการทั้งหมด

1. [เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/v0.0/server/th-th/sign_in_server_admin.htm) ในฐานะผู้ดูแลระบบ Tableau Server
2. ไปยังหน้ากำหนดการสำหรับทั่วทั้งเซิร์ฟเวอร์:
    
    - ใน Tableau Server ที่มีเพียงไซต์เดียว (ค่าเริ่มต้น) ให้คลิกกำหนดการที่หน้าต่างด้านซ้าย
    - ใน Tableau Server ที่มีมากกว่าหนึ่งไซต์ ให้คลิกจัดการทุกไซต์ในเมนูแบบเลื่อนลงที่ด้านบนของหน้าต่างด้านซ้าย แล้วคลิกกำหนดการ
3. ที่หน้ากำหนดการ คลิก เลือกทั้งหมด
4. บนเมนูดำเนินการ ให้เลือกปิดใช้งาน แล้วคลิกปิดใช้งานในข้อความแจ้งผลลัพธ์

ดำเนินการต่อไปที่: [อัปเกรดเซิร์ฟเวอร์เดี่ยว -- เรียกใช้การตั้งค่า](https://help.tableau.com/v0.0/server/th-th/server-upgrade-baseline-singlenode-setup.htm) หรือ [การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า](https://help.tableau.com/v0.0/server/th-th/server-upgrade-baseline-multinode-setup.htm)