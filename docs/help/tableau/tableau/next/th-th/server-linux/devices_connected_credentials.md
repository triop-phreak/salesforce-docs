---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24f9f80d47bdfd93ed2cd3878e04cdf1c4337679754b33b58519eae578ec496d
title: ปิดใช้งานการตรวจสอบสิทธิ์ไคลเอ็นต์อัตโนมัติ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3762a438c40b8f699913703e0149175aae33162592de10c99f9fe13a346f12b8
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดใช้งานการตรวจสอบสิทธิ์ไคลเอ็นต์อัตโนมัติ

หลังจากไคลเอ็นต์ที่เชื่อมต่อของ Tableau (Tableau Desktop, Tableau Mobile, Tableau Prep Builder เป็นต้น) และโทเค็นการเข้าถึงส่วนบุคคล (PAT) เข้าสู่ระบบ Tableau Server สำเร็จแล้ว ไคลเอ็นต์จะได้รับการตรวจสอบสิทธิ์โดยอัตโนมัติในอนาคต ทั้งเซสชันไคลเอ็นต์ที่เชื่อมต่อและ PAT จะได้รับการจัดการโดยโทเค็นการรีเฟรช

ตามค่าเริ่มต้น โทเค็นการรีเฟรช จะรีเซ็ตหลังผ่านไป 1 ปี หากไม่ได้ใช้โทเค็นการรีเฟรชเป็นเวลา 14 วัน โทเค็นจะหมดอายุ ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์ คุณสามารถเปลี่ยนค่าเหล่านี้ได้โดยการตั้งค่าตัวเลือก `refresh_token.absolute_expiry_in_seconds` และ `refresh_token.idle_expiry_in_seconds` ดูหัวข้อ[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/v0.0/server-linux/th-th/cli_configuration-set_tsm.htm)

ในฐานะผู้ดูแลระบบ Tableau Server คุณยังสามารถปิดใช้งานการตรวจสอบสิทธิ์อัตโนมัติของ สำหรับไคลเอ็นต์ที่เชื่อมต่อได้อีกด้วย ในกรณีนี้ เซสชันจะหมดอายุตามลักษณะการใช้งานเซสชัน Tableau Server เท่านั้น ซึ่งเป็นการจัดการเซสชันการเขียนเว็บ ดูข้อ [9\. ยืนยันการกำหนดค่าอายุใช้งานของเซสชัน](https://help.tableau.com/v0.0/server-linux/th-th/security_harden.htm#9.) เซสชันการเขียนเว็บไม่ถือเป็น “ไคลเอ็นต์ที่เชื่อมต่อ” และไม่ได้ใช้โทเค็นการรีเฟรช

วิธีการเลิกเชื่อมต่อไคลเอ็นต์ที่เชื่อมต่อจาก Tableau Server และกำหนดให้ผู้ใช้เข้าสู่ระบบทุกครั้งที่เชื่อมต่อ

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์
2. ในเมนูไซต์ ให้คลิกจัดการไซต์ทั้งหมด แล้วจึงคลิกการตั้งค่า > ทั่วไป
3. ในหัวข้อไคลเอ็นต์ที่เชื่อมต่อ ให้ล้างการเลือกช่องให้ไคลเอ็นต์เชื่อมต่อกับ Tableau Server โดยอัตโนมัติ
4. คลิกปุ่มบันทึกที่ด้านบนหรือล่างของหน้า

**หมายเหตุ:** การตั้งค่านี้ที่อธิบายไว้ข้างต้นใช้กับไคลเอ็นต์ที่เชื่อมต่อเท่านั้น และไม่ส่งผลต่อการสร้างและการแลกใช้ PAT