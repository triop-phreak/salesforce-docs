---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76ba852345a2f2a56e19868a789a1e618f646c1712a8c41dc22e7a9176429d1c
title: แหล่งข้อมูล “กลุ่ม”
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/th-th/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f15748492361c3075980b4a816e989a7ab34b375098ad4d4e0f019d52c696435
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แหล่งข้อมูล “กลุ่ม”

แหล่งข้อมูล “กลุ่ม” ระบุการเป็นสมาชิกกลุ่มของผู้ใช้ในไซต์ มีข้อมูลหนึ่งแถวสำหรับการจับคู่กลุ่มและผู้ใช้แต่ละชุดที่ไม่ซ้ำกัน กลุ่มที่ไม่มีสมาชิกและผู้ใช้ที่ไม่อยู่ในกลุ่มจะรวมเป็นแถวข้อมูลที่มีค่า null ซึ่งแสดงเป็น “NULL”

## สร้างมุมมองที่กำหนดเอง

หากคุณเป็นผู้ดูแลไซต์หรือผู้ที่ได้รับสิทธิ์เข้าถึงโปรเจกต์ข้อมูลเชิงลึกของผู้ดูแล คุณสามารถเข้าถึงแหล่งข้อมูลสำหรับข้อมูลเชิงลึกของผู้ดูแลได้โดยตรงจาก Tableau Cloud โดยใช้ “การเขียนเว็บ” หรือผ่าน Tableau Desktop เพื่อสร้างมุมมองที่กำหนดเอง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเชื่อมต่อกับแหล่งข้อมูลสำหรับข้อมูลเชิงลึกของผู้ดูแล โปรดดู[ใช้ข้อมูลเชิงลึกของผู้ดูแลเพื่อสร้างมุมมองที่กำหนดเอง](https://help.tableau.com/current/online/th-th/adminview_insights.htm)

### ตัวอย่าง: ผู้ใช้รายใดอยู่ในกลุ่มที่กำหนด

ใช้ขั้นตอนต่อไปนี้เพื่อสร้างมุมมองที่แสดงผู้ใช้ในกลุ่ม

1. เชื่อมต่อแหล่งข้อมูล “กลุ่ม”
2. จากแผงข้อมูล ให้ลากชื่อกลุ่มไปยังแผงแถว
3. (ไม่บังคับ) ในมุมมอง ให้เลือกกลุ่มที่คุณต้องการสำรวจ แล้วเลือกเก็บเฉพาะ
4. จากแผงข้อมูล ให้ลากอีเมลผู้ใช้ไปยังแผงแถว โดยวางไว้ทางด้านขวาของฟิลด์ชื่อกลุ่ม

## ทำอะไรๆ ได้มากขึ้นด้วยข้อมูลของคุณ

เมื่อใช้ Tableau Prep คุณสามารถเข้าร่วมกลุ่มที่มีแหล่งข้อมูลสำหรับข้อมูลเชิงลึกของผู้ดูแลอื่นๆ บนฟิลด์ต่อไปนี้เพื่อให้มองเห็นไซต์ของคุณได้ดียิ่งขึ้น หากคุณกำลังวิเคราะห์ข้อมูลจากไซต์ Tableau Cloud หลายแห่ง คุณต้องเข้าร่วม "Site LUID = Site LUID" ด้วย

- รวมกลุ่มเข้ากับผู้ใช้ TS ใน "LUID ผู้ใช้ = LUID ผู้ใช้"

หากต้องการข้อมูลเพิ่มเติม โปรดดู[รวบรวม รวม หรือผนวกข้อมูล](https://help.tableau.com/current/prep/th-th/prep_combine.htm)ในความช่วยเหลือของ Tableau Prep

## สคีมาวันที่

ตารางต่อไปนี้แสดงฟิลด์ต่างๆ ที่รวมอยู่ในแหล่งข้อมูลกลุ่ม ข้อมูลแต่ละแถวสอดคล้องกับการผสมผสานที่ไม่ซ้ำกันของการจับคู่กลุ่มและผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>โฟลเดอร์</th><th>ชื่อช่อง</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>บูลีน</td><td>ไม่ว่าจะเปิดใช้งาน “อนุมัติใบอนุญาตเมื่อเข้าสู่ระบบ” หรือไม่</td></tr><tr><td>Group LUID</td><td>สตริง</td><td>LUID ของกลุ่มที่เชื่อมโยงกับผู้ใช้ มีประโยชน์เป็นหลักสำหรับการอ้างอิงกลุ่มใน REST API</td></tr><tr><td>Group Minimum Site Role</td><td>สตริง</td><td>บทบาทในไซต์ขั้นต่ำที่เชื่อมโยงกับกลุ่ม จะเป็นค่า null หากไม่ได้เปิดใช้งาน “อนุมัติใบอนุญาตเมื่อเข้าสู่ระบบ”</td></tr><tr><td>Group Name</td><td>สตริง</td><td>ชื่อกลุ่ม</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>สตริง</td><td>LUID ของไซต์ที่เชื่อมโยงกับผู้ใช้ มีประโยชน์เป็นหลักสำหรับการอ้างอิงไซต์ใน REST API</td></tr><tr><td>Site Name</td><td>สตริง</td><td>ชื่อของไซต์ที่เชื่อมโยงกับผู้ใช้</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>สตริง</td><td><p>ที่อยู่อีเมลที่เชื่อมโยงกับบัญชีผู้ใช้</p></td></tr><tr><td>User LUID</td><td>สตริง</td><td>LUID ของผู้ใช้ มีประโยชน์เป็นหลักในการอ้างอิงผู้ใช้ใน REST API</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>วันที่และเวลา</td><td>วันที่และเวลาที่แหล่งข้อมูลข้อมูลเชิงลึกของผู้ดูแลได้รับการเผยแพร่ครั้งสุดท้ายในเขตเวลา UTC</td></tr><tr><td>Count of Distinct Groups</td><td>หมายเลข</td><td>จำนวนที่ไม่ซ้ำกันของกลุ่มในไซต์</td></tr><tr><td>Count of Distinct Users</td><td>หมายเลข</td><td>จำนวนที่ไม่ซ้ำกันของผู้ใช้ในไซต์</td></tr></tbody></table>