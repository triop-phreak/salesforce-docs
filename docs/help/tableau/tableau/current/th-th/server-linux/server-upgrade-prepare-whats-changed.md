---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fdc9e4316c7b68cf03e7ae9d98e734019b63541a7a2bbd85ae16a2a755f5811
title: อัปเกรดเซิร์ฟเวอร์ - ตรวจดูว่ามีอะไรเปลี่ยนแปลง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-prepare-whats-changed.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-whats-changed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 411131bdab813e34189a04676fba45500d86671dad38d1da2427a10b1a830cb2
description: Review important product changes before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ตรวจดูว่ามีอะไรเปลี่ยนแปลง

หัวข้อนี้รวมรายการการเปลี่ยนแปลงที่สำคัญต่อผลิตภัณฑ์ใน Tableau Server โดยเริ่มจากเวอร์ชัน 2019.1 การเปลี่ยนแปลงที่แสดงในหัวข้อนี้อาจส่งผลต่อกระบวนการอัปเกรดเอง หรืออาจส่งผลต่อฟังก์ชันการทำงานหลังจากที่คุณอัปเกรดแล้ว โปรดอ่านการเปลี่ยนแปลงเหล่านี้อย่างละเอียดและจดบันทึกการเปลี่ยนแปลงและขั้นตอนการแก้ไขที่คุณต้องดำเนินการ โปรดเพิ่มขั้นตอนการแก้ไขเหล่านี้เป็นส่วนหนึ่งของกระบวนการอัปเกรดหรือแผนการตั้งค่าการกำหนดค่าหลังการอัปเกรด

รายการนี้เป็นแบบสะสม ดังนั้นหากคุณจะอัปเกรดจากเวอร์ชันก่อนหน้า (เช่น 2019.1) โปรดอ่านรายการการเปลี่ยนแปลงสำหรับทุกเวอร์ชันระหว่างเวอร์ชันของคุณกับเวอร์ชันที่คุณจะอัปเกรด คุณยังสามารถดาวน์โหลดเวิร์กบุ๊กพร้อมรายการและใช้สร้างรายการตรวจสอบแบบกำหนดเองของคุณ

หากต้องการพัฒนาแผนการตรวจสอบและทดสอบที่มีประสิทธิภาพยิ่งขึ้น เราขอแนะนำให้คุณตรวจดูฟีเจอร์ใหม่ด้วยก่อนที่จะอัปเกรด หากต้องการดูรายการฟีเจอร์ใหม่และฟีเจอร์ที่เปลี่ยนแปลงทั้งหมด ให้เลือกทุกอย่างที่ระบุไว้ในตัวกรอง**สถานะ**

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - รวบรวมรายละเอียดการกำหนดค่า](https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-gather-config.htm)