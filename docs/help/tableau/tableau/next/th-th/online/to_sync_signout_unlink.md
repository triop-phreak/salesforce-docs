---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37d4166efe61bf3172616073be886d6c946e19b8493644c0a3f8b41082225708
title: หยุดการรักษาข้อมูลให้เป็นปัจจุบันเสมอผ่าน Bridge
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cdf33057a541053c7a286166b09e7ea0f92c1aa5cae2949a57bcdf523f64cba
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# หยุดการรักษาข้อมูลให้เป็นปัจจุบันเสมอผ่าน Bridge

คุณสามารถหยุดการรีเฟรชข้อมูลผ่าน Tableau Bridge เมื่อเรียกใช้กำหนดการของ Bridge

หากคุณหยุดใช้ Bridge มุมมองที่อาศัยแหล่งข้อมูลที่พึ่งพา Bridge จะไม่แสดงข้อมูลและสร้างหน้าว่างแทน

กำหนดการเดิมของ Bridge ไม่รองรับการรีเฟรชสำหรับการเชื่อมต่อแบบเสมือน

## เปลี่ยนประเภทการเชื่อมต่อของการรีเฟรชพื่อใช้ Tableau Cloud

โดยค่าเริ่มต้น Tableau Cloud ใช้ Bridge เมื่อแหล่งข้อมูลที่เผยแพร่มีการเชื่อมต่อข้อมูลหลายรายการ ประเภทการเชื่อมต่อข้อมูลหลายรายการคือแหล่งข้อมูลที่มีการเชื่อมต่อระบบคลาวด์สาธารณะอย่างน้อยหนึ่งรายการและการเชื่อมต่อในองค์กรหนึ่งรายการ คุณสามารถแก้ไขประเภทการเชื่อมต่อของการรีเฟรชการแยกข้อมูลสำหรับการกำหนดเวลารีเฟรช Bridge เพื่อใช้ Tableau Cloud แทน Bridge ได้

วิธีเปลี่ยนประเภทการเชื่อมต่อ:

1. จากแท็บ “การเชื่อมต่อ” ของแหล่งข้อมูล คลิกแก้ไขการเชื่อมต่อ
    
    ![แหล่งข้อมูลชื่อ World Indicators จะปรากฏในรายการการเชื่อมต่อข้อมูล](/tableau/next/th-th/online/th-th/Img/bridge_network_edit.png)
2. หากต้องการหยุดใช้ Bridge สำหรับประเภทการเชื่อมต่อเครือข่าย ให้เลือก **Tableau Cloud** หากต้องการใช้ Bridge สำหรับประเภทการเชื่อมต่อ ให้เลือก**เครือข่ายส่วนตัว**
    
    **หมายเหตุ**: คุณต้องเปลี่ยนการเชื่อมต่อข้อมูลทั้งหมดที่เกี่ยวข้องกับแหล่งข้อมูลเป็นประเภทการเชื่อมต่อเดียวกัน
    
    ![กล่องโต้ตอบแก้ไขการเชื่อมต่อข้อมูลช่วยให้คุณแก้ไขการเชื่อมต่อข้อมูลและเลือกระหว่าง Tableau Cloud หรือเครือข่ายส่วนตัว](/tableau/next/th-th/online/th-th/Img/bridge_network_edit_private.png)

## บทความอื่นๆ ในส่วนนี้