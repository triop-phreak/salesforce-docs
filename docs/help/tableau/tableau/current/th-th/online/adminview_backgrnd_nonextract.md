---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb5058717c9f11fc95d44ecbd44c7cbd0d2664fd997a2d5c72c32191d0da793a
title: งานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/th-th/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e20797cdb9e5a564698ad744482ef996ad8c3033e380aec79e807fcfa0297812
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# งานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล

ทาสก์ที่ดำเนินการในพื้นหลังสำหรับมุมมองที่ไม่ใช่การแยกข้อมูลแสดงงานที่เซิร์ฟเวอร์เรียกใช้ซึ่งไม่ได้เกี่ยวข้องกับการรีเฟรชการแยกข้อมูลออนไลน์แบบมาตรฐาน เช่น งานรีเฟรช Bridge, การเชื่อมต่อ OAuth ที่แก้ไข, การแจ้งเตือนการสมัครใช้งาน และอื่นๆ มุมมองนี้ให้ภาพรวมของกิจกรรม Tableau Cloud ในช่วง 30 วันที่ผ่านมา

ตารางแสดงงานที่เรียกใช้ในช่วงเวลาที่ระบุ คลิกความสำเร็จหรือข้อผิดพลาดเพื่อกรองตารางตามสถานะ เลือกงานที่ต้องการในตารางจำนวนงานที่สำเร็จหรือล้มเหลวบนเว็บไซต์นี้เพื่ออัปเดตกราฟงานที่ดำเนินการในพื้นหลังที่เรียกใช้บนเว็บไซต์นี้สำหรับงานที่เลือก

งานอาจมีสถานะความสำเร็จหรือข้อผิดพลาดก็ได้ หากต้องการทราบรายละเอียดเกี่ยวกับงาน ให้วางเมาส์เหนือไอคอนความสำเร็จหรือข้อผิดพลาด

<table class="table--plain"><thead><tr class="Head-Header1"><th>ไอคอน</th><th>คำอธิบาย</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/th-th/Img/icon_adminview_error.png" alt="ไอคอนข้อผิดพลาดมุมมองผู้ดูแล"></td><td><b>ข้อผิดพลาด</b>—เซิร์ฟเวอร์ไม่สามารถทำงานให้เสร็จได้</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/th-th/Img/icon_adminview_success.png" alt="ไอคอนความสำเร็จของมุมมองผู้ดูแล"></td><td><b>ความสำเร็จ</b>—เซิร์ฟเวอร์ทำงานเสร็จแล้ว</td></tr></tbody></table>

รายละเอียดที่คุณสามารถดูเกี่ยวกับงานได้คือ ID, สถานะ, ลำดับความสำคัญ รวมถึงช่วงเวลาที่งานสร้างขึ้น เริ่มต้น และเสร็จสิ้น นอกจากนี้คุณยังสามารถดูรันไทม์ของงานได้ เช่น รันไทม์ทั้งหมดของงานเบื้องหลัง ซึ่งรวมรันไทม์ของงานและส่วนเกินของงานเบื้องหลัง เช่น การเริ่มต้นและการล้างข้อมูล พร้อมทั้งดูแบ็กกราวเดอร์ที่งานทำงานอยู่ได้อีกด้วย