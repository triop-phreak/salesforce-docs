---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d22a9b685d2ca8e88a3a7b7605b40b02a071e1e7693d06711dc863e0cdd7a38
title: ปิดใช้งานการตรวจสอบสิทธิ์ไคลเอ็นต์อัตโนมัติ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd19802ed274c527ac39ad6beb86e90d246d6240eea561f4d1c6915916d9b57a
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดใช้งานการตรวจสอบสิทธิ์ไคลเอ็นต์อัตโนมัติ

หลังจากไคลเอ็นต์ที่เชื่อมต่อของ Tableau (Tableau Desktop, Tableau Mobile, Tableau Prep Builder เป็นต้น) และโทเค็นการเข้าถึงส่วนบุคคล (PAT) เข้าสู่ระบบ Tableau Server สำเร็จแล้ว ไคลเอ็นต์จะได้รับการตรวจสอบสิทธิ์โดยอัตโนมัติในอนาคต ทั้งเซสชันไคลเอ็นต์ที่เชื่อมต่อและ PAT จะได้รับการจัดการโดยโทเค็นการรีเฟรช

ตามค่าเริ่มต้น โทเค็นการรีเฟรช จะรีเซ็ตหลังผ่านไป 1 ปี หากไม่ได้ใช้โทเค็นการรีเฟรชเป็นเวลา 14 วัน โทเค็นจะหมดอายุ ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์ คุณสามารถเปลี่ยนค่าเหล่านี้ได้โดยการตั้งค่าตัวเลือก `refresh_token.absolute_expiry_in_seconds` และ `refresh_token.idle_expiry_in_seconds` ดูหัวข้อ[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/v0.0/server/th-th/cli_configuration-set_tsm.htm)

ในฐานะผู้ดูแลระบบ Tableau Server คุณยังสามารถปิดใช้งานการตรวจสอบสิทธิ์อัตโนมัติของ สำหรับไคลเอ็นต์ที่เชื่อมต่อได้อีกด้วย ในกรณีนี้ เซสชันจะหมดอายุตามลักษณะการใช้งานเซสชัน Tableau Server เท่านั้น ซึ่งเป็นการจัดการเซสชันการเขียนเว็บ ดูข้อ [10\. ยืนยันการกำหนดค่าอายุใช้งานของเซสชัน](https://help.tableau.com/v0.0/server/th-th/security_harden.htm#10.) เซสชันการเขียนเว็บไม่ถือเป็น “ไคลเอ็นต์ที่เชื่อมต่อ” และไม่ได้ใช้โทเค็นการรีเฟรช

วิธีการเลิกเชื่อมต่อไคลเอ็นต์ที่เชื่อมต่อจาก Tableau Server และกำหนดให้ผู้ใช้เข้าสู่ระบบทุกครั้งที่เชื่อมต่อ

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์
2. ในเมนูไซต์ ให้คลิกจัดการไซต์ทั้งหมด แล้วจึงคลิกการตั้งค่า > ทั่วไป
3. ในหัวข้อไคลเอ็นต์ที่เชื่อมต่อ ให้ล้างการเลือกช่องให้ไคลเอ็นต์เชื่อมต่อกับ Tableau Server โดยอัตโนมัติ
4. คลิกปุ่มบันทึกที่ด้านบนหรือล่างของหน้า

**หมายเหตุ:** การตั้งค่านี้ที่อธิบายไว้ข้างต้นใช้กับไคลเอ็นต์ที่เชื่อมต่อเท่านั้น และไม่ส่งผลต่อการสร้างและการแลกใช้ PAT