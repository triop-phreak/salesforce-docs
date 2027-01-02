---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ce2cc75ebe9337b957a99a7b0043419fe7090163e333d34de71a39154dde5a3
title: งานที่ดำเนินการในพื้นหลังสำหรับการแยกข้อมูล
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b90630b8eca9714e4bb651296145fc2f662fea45befee938de626fb1393672df
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# งานที่ดำเนินการในพื้นหลังสำหรับการแยกข้อมูล

งานที่ดำเนินการในพื้นหลังสำหรับมุมมองการแยกข้อมูลแสดงงานการแยกข้อมูลโดยเฉพาะที่เรียกใช้บนเซิร์ฟเวอร์

![กราฟอนุกรมเวลาแสดงจำนวนการแยกข้อมูลที่เรียกใช้บนเซิร์ฟเวอร์ในช่วงเจ็ดวันที่ผ่านมา ในขณะที่แผนภูมิแท่งแสดงจำนวนการแยกข้อมูลที่สำเร็จและล้มเหลวในแต่ละวัน](/tableau/next/th-th/server/th-th/Img/adminview_extract.png)

## ทำความเข้าใจมุมมองนี้

หากต้องการทำความเข้าใจมุมมองสำหรับการดูแลระบบที่สร้างไว้ล่วงหน้านี้ให้ดียิ่งขึ้น ให้จดบันทึกต่อไปนี้

- ตาราง "การแยกข้อมูลที่เรียกใช้บนเซิร์ฟเวอร์นี้" แสดงการแยกข้อมูลที่เรียกใช้ในระยะเวลาที่ระบุไว้ในไทม์ไลน์
- คุณสามารถคลิกความสำเร็จหรือข้อผิดพลาดเพื่อกรองตารางตามสถานะได้
- คุณยังสามารถคลิกงานที่ต้องการเพื่ออัปเดตกราฟ “เวลาที่ใช้ในการแยกข้อมูล” สำหรับงานที่เลือกได้อีกด้วย
- ตาราง “จำนวนการแยกข้อมูลที่สำเร็จหรือล้มเหลว” จะอัปเดตสำหรับสถานะ (สำเร็จหรือล้มเหลว) ของงาน แต่จำนวนการแยกข้อมูลที่สำเร็จหรือล้มเหลวจะไม่เปลี่ยนแปลง

### สถานะ

งานอาจมีสถานะความสำเร็จหรือข้อผิดพลาดก็ได้

<table class="table--plain"><thead><tr class="Head-Header1"><th>ไอคอน</th><th>คำอธิบาย</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/th-th/Img/icon_adminview_error.png" alt="ไอคอนข้อผิดพลาดมุมมองผู้ดูแล"></td><td><b>ข้อผิดพลาด</b>—เซิร์ฟเวอร์ไม่สามารถทำงานให้เสร็จได้</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/th-th/Img/icon_adminview_success.png" alt="ไอคอนความสำเร็จของมุมมองผู้ดูแล"></td><td><b>ความสำเร็จ</b>—เซิร์ฟเวอร์ทำงานเสร็จแล้ว</td></tr></tbody></table>

### ดูรายละเอียดเกี่ยวกับงาน

หากต้องการทราบรายละเอียดเกี่ยวกับงาน ให้วางเมาส์เหนือไอคอนความสำเร็จหรือข้อผิดพลาด

![ข้อมูลเกี่ยวกับสถานะการแยกข้อมูล](/tableau/next/th-th/server/th-th/Img/adminview_extract_details.png)