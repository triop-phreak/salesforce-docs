---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df1de023eaf275b9e976382b7f6e89f216cd7dedb3d37d1fdbedc9f4ad524e05
title: ใช้ธีมที่ควบคุม Viewer
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/viewer_controlled_themes.md
canonical_url: https://help.tableau.com/current/online/th-th/viewer_controlled_themes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe97f18eb4926f5edd4664be85bca9bea3e0801fc70d9857e841e8489c3f1475
description: Customize your viewing experience with a dark viewer theme in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ธีมที่ควบคุม Viewer

ตั้งแต่เวอร์ชัน Tableau Cloud 2026.2 เป็นต้นไป คุณสามารถปรับแต่งประสบการณ์การรับชมในแบบ Tableau Cloud ได้โดยเปลี่ยนธีมของผู้ชม คุณสามารถเปลี่ยนแถบเครื่องมือและพื้นที่การนําทางหรือที่เรียกว่า Chrome เป็นธีมสีเข้มได้

ในขณะนี้ พื้นที่การแสดงเป็นภาพ (viz) ยังคงปรากฏในธีมสีอ่อนเริ่มต้น ซึ่งรวมถึงองค์ประกอบต่างๆ เช่น แท็บชีต การ์ด ส่วนหัว แกน และพื้นหลังแผนภูมิ

## ความพร้อมใช้งานของธีม

ขณะนี้ธีมที่ควบคุม Viewer พร้อมใช้งานในโหมดการดูเท่านั้น ธีมสีเข้มยังไม่พร้อมใช้งานเมื่อคุณสร้างหรือแก้ไขการแสดงเป็นภาพ เมื่อคุณเข้าสู่โหมดการเขียน อินเทอร์เฟซจะสลับกลับไปเป็นธีมสีอ่อนเริ่มต้นโดยอัตโนมัติ อินเทอร์เฟซจะเข้าสู่ธีมสีเข้มที่คุณเลือกอีกครั้งทันทีที่คุณออกจากโหมดการเขียน  
  
![ธีมโหมดมืดที่ตั้งค่าไว้บนหน้าแรกของ Tableau Cloud](/tableau/current/th-th/online/th-th/Img/VCT_darkmode.png)

## เปลี่ยนธีมผู้ชมของคุณ

หากต้องการเปลี่ยนการตั้งค่าธีม ให้เปิดหน้าการตั้งค่าบัญชีของคุณ

1. ไปยังหน้าการตั้งค่าผู้ใช้ของคุณ
2. เลื่อนลงไปที่ส่วนการช่วยการเข้าถึง
3. ภายใต้ธีมให้เลือกสีเข้ม

อินเทอร์เฟซจะอัปเดตแถบเครื่องมือและพื้นที่การนําทางเพื่อใช้ธีมสีเข้ม หากต้องการสลับกลับเมื่อใดก็ได้ ให้ทําซ้ําขั้นตอนเหล่านี้แล้วเลือกค่าเริ่มต้น/แสง  
  
![การตั้งค่าธีมภายใต้การตั้งค่าการช่วยการเข้าถึงใน Tableau Cloud](/tableau/current/th-th/online/th-th/Img/VCT_setting.png)

**หมายเหตุ:** การเปลี่ยนธีมผู้ชมจะส่งผลต่อมุมมองบัญชีส่วนตัวของคุณเท่านั้น การเลือกของคุณจะไม่เปลี่ยนประสบการณ์การใช้งานสําหรับผู้ใช้รายอื่นที่ดูการแสดงเป็นภาพเดียวกัน