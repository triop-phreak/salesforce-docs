---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba14424485033ac5b6c1126632420d256bb2274d37ca40b8022e82380447c76f
title: งานที่ดำเนินการในพื้นหลังสำหรับการแยกข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/th-th/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8a7fb8d7b52158467bbb8242324575baa4cf66fbb138102fd36f131acc0301c
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# งานที่ดำเนินการในพื้นหลังสำหรับการแยกข้อมูล

งานที่ดำเนินการในพื้นหลังสำหรับมุมมองการแยกข้อมูลแสดงงานการแยกข้อมูลโดยเฉพาะที่เรียกใช้บนเซิร์ฟเวอร์ มุมมองนี้ให้ภาพรวมของกิจกรรม Tableau Cloud ในช่วง 30 วันที่ผ่านมา

![กราฟอนุกรมเวลาแสดงจำนวนการแยกข้อมูลที่เรียกใช้บนเซิร์ฟเวอร์ในช่วงเจ็ดวันที่ผ่านมา ในขณะที่แผนภูมิแท่งแสดงจำนวนการแยกข้อมูลที่สำเร็จและล้มเหลวในแต่ละวัน](/tableau/current/th-th/online/th-th/Img/adminview_extract.png)

## ทำความเข้าใจมุมมองนี้

หากต้องการทำความเข้าใจมุมมองผู้ดูแลที่สร้างไว้ล่วงหน้านี้ให้ดียิ่งขึ้น ให้จดบันทึกต่อไปนี้

- ตาราง "การแยกข้อมูลที่เรียกใช้บนเซิร์ฟเวอร์นี้" แสดงการแยกข้อมูลที่เรียกใช้ในระยะเวลาที่ระบุไว้ในไทม์ไลน์
- คุณสามารถคลิกความสำเร็จหรือข้อผิดพลาดเพื่อกรองตารางตามสถานะได้
- คุณยังสามารถคลิกงานที่ต้องการเพื่ออัปเดตกราฟ “เวลาที่ใช้ในการแยกข้อมูล” สำหรับงานที่เลือกได้อีกด้วย
- ตาราง “จำนวนการแยกข้อมูลที่สำเร็จหรือล้มเหลว” จะอัปเดตสำหรับสถานะ (สำเร็จหรือล้มเหลว) ของงาน แต่จำนวนการแยกข้อมูลที่สำเร็จหรือล้มเหลวจะไม่เปลี่ยนแปลง

### สถานะ

งานอาจมีสถานะความสำเร็จหรือข้อผิดพลาดก็ได้

<table class="table--plain"><thead><tr class="Head-Header1"><th>ไอคอน</th><th>คำอธิบาย</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/th-th/Img/icon_adminview_error.png" alt="ไอคอนข้อผิดพลาดมุมมองผู้ดูแล"></td><td><b>ข้อผิดพลาด</b>—เซิร์ฟเวอร์ไม่สามารถทำงานให้เสร็จได้</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/th-th/Img/icon_adminview_success.png" alt="ไอคอนความสำเร็จของมุมมองผู้ดูแล"></td><td><b>ความสำเร็จ</b>—เซิร์ฟเวอร์ทำงานเสร็จแล้ว</td></tr></tbody></table>

### ดูรายละเอียดเกี่ยวกับงาน

หากต้องการทราบรายละเอียดเกี่ยวกับงาน ให้วางเมาส์เหนือไอคอนความสำเร็จหรือข้อผิดพลาด

![ข้อมูลเกี่ยวกับสถานะการแยกข้อมูล](/tableau/current/th-th/online/th-th/Img/adminview_extract_details.png)

#### ข้อผิดพลาดในรายละเอียดงาน

หากงานรีเฟรชถึงขีดจำกัดการหมดเวลาแล้ว คุณอาจเห็นข้อผิดพลาดต่อไปนี้ในรายละเอียดงาน

- _เกินขีดจำกัดทรัพยากรเวลาค้นหา (7200 วินาที) แล้ว_
- _com.tableau.nativeapi.dll.TableauCancelException: ยกเลิกการดำเนินการแล้ว_
- _เกินขีดจำกัดทรัพยากรเวลาค้นหา (8100 วินาที) แล้ว_

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับขีดจำกัดการหมดเวลาสำหรับงานรีเฟรชและคำแนะนำสำหรับการแก้ไขข้อผิดพลาดเหล่านี้ที่หัวข้อ โปรดดู [จำกัดเวลาสำหรับการรีเฟรชการแยกข้อมูล](https://help.tableau.com/current/online/th-th/schedule_add.htm#timeout)