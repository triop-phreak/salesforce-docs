---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83053bdaef4836c662f5c861642714a9d0da9732e04df6d5784ce377d3cef813
title: งานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60ec3aff3b50d76cedb04b9d7551b5b7d7f841349ab3e5b76307a3b9d5a3e80b
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# งานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล

ทาสก์ที่ดำเนินการในพื้นหลังสำหรับมุมมองที่ไม่ใช่การแยกข้อมูลแสดงงานที่เซิร์ฟเวอร์เรียกใช้ซึ่งไม่ได้เกี่ยวข้องกับการรีเฟรชการแยกข้อมูล เช่น , การเชื่อมต่อ OAuth ที่แก้ไข, การแจ้งเตือนการสมัครใช้งาน และอื่นๆ

![แผนภูมิอนุกรมเวลาแสดงจำนวนทาสก์ที่ดำเนินการในพื้นหลังที่เสร็จสิ้นและยกเลิกภายใน 24 ชั่วโมงที่ผ่านมา ในขณะที่ตารางครอบคลุมจะแสดงรายการแต่ละทาสก์และความถี่ในการดำเนินการ](/tableau/current/th-th/server-linux/th-th/Img/adminview_nonextract.png)

ตารางแสดงงานที่เรียกใช้ในช่วงเวลาที่ระบุ คลิกความสำเร็จหรือข้อผิดพลาดเพื่อกรองตารางตามสถานะ เลือกงานที่ต้องการในตารางจำนวนงานที่สำเร็จหรือล้มเหลวบนเว็บไซต์นี้เพื่ออัปเดตกราฟงานที่ดำเนินการในพื้นหลังที่เรียกใช้บนเว็บไซต์นี้สำหรับงานที่เลือก

งานอาจมีสถานะความสำเร็จหรือข้อผิดพลาดก็ได้ หากต้องการทราบรายละเอียดเกี่ยวกับงาน ให้วางเมาส์เหนือไอคอนความสำเร็จหรือข้อผิดพลาด

<table class="table--plain"><thead><tr class="Head-Header1"><th>ไอคอน</th><th>คำอธิบาย</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/th-th/Img/icon_adminview_error.png" alt="ไอคอนข้อผิดพลาดมุมมองผู้ดูแล"></td><td><b>ข้อผิดพลาด</b>—เซิร์ฟเวอร์ไม่สามารถทำงานให้เสร็จได้</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/th-th/Img/icon_adminview_success.png" alt="ไอคอนความสำเร็จของมุมมองผู้ดูแล"></td><td><b>ความสำเร็จ</b>—เซิร์ฟเวอร์ทำงานเสร็จแล้ว</td></tr></tbody></table>

รายละเอียดที่คุณสามารถดูเกี่ยวกับงานได้คือ ID, สถานะ, ลำดับความสำคัญ รวมถึงช่วงเวลาที่งานสร้างขึ้น เริ่มต้น และเสร็จสิ้น นอกจากนี้คุณยังสามารถดูรันไทม์ของงานได้ เช่น รันไทม์ทั้งหมดของงานเบื้องหลัง ซึ่งรวมรันไทม์ของงานและส่วนเกินของงานเบื้องหลัง เช่น การเริ่มต้นและการล้างข้อมูล พร้อมทั้งดูแบ็กกราวเดอร์ที่งานทำงานอยู่ได้อีกด้วย

## บทความอื่นๆ ในส่วนนี้