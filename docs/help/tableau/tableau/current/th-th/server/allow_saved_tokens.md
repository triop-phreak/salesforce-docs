---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a4e8506c5da03b7aeada71e24d4d3d1b6960e7af27fe1f71310358c0aafa4e3
title: อนุญาตโทเค็นการเข้าถึงที่บันทึกไว้
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/th-th/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d48c9d23d0354e30eff432e0712c216ce63d899709dba51a76b1e43412f85a8
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อนุญาตโทเค็นการเข้าถึงที่บันทึกไว้

หลังจากกำหนดค่า Tableau Server สำหรับ OAuth คุณสามารถเลือกอนุญาตให้ผู้ใช้จัดการข้อมูลเข้าสู่ระบบ OAuth ของตนเองหรือให้คุณเป็นผู้จัดการจากส่วนกลาง หากต้องการให้ผู้ใช้จัดการเอง คุณต้องเปิดใช้งานการตั้งค่าโปรไฟล์ผู้ใช้จากเซิร์ฟเวอร์

**หมายเหตุ:** หากยังไม่ได้กำหนดค่าเซิร์ฟเวอร์ให้เปิดใช้งานการเชื่อมต่อข้อมูล OAuth โปรดดูหัวข้อที่เกี่ยวข้องซึ่งระบุไว้ด้านล่าง

**หมายเหตุ**: ไม่รองรับโทเค็นการรีเฟรชแบบใช้ครั้งเดียวสำหรับการเชื่อมต่อ OAuth กับ Tableau ในขณะนี้ ในกรณีส่วนใหญ่ คุณสามารถตั้งค่าผู้ให้บริการข้อมูลประจำตัว (เช่น Okta หรือ Redshift IDC) ให้ใช้โทเค็นรีเฟรชแบบหมุนเวียนแทนได้ หากต้องการข้อมูลเพิ่มเติม โปรดดูเอกสาร OAuth ของผู้ให้บริการของคุณ

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์
2. **ไซต์เดียว**: คลิกการตั้งค่า \> ทั่วไป
    
    **หลายไซต์**: ในเมนูไซต์ ให้คลิก**จัดการ ไซต์ทั้งหมด** แล้วคลิกการตั้งค่า \> ทั่วไป
3. ในส่วนข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับแหล่งข้อมูล ให้เลือกตัวเลือกต่อไปนี้
    
    - ให้ผู้ใช้บันทึกรหัสผ่านสำหรับแหล่งข้อมูล (อนุญาตให้ผู้ใช้บันทึกข้อมูลเข้าสู่ระบบของตนเองกับแหล่งข้อมูล)
    - ให้ผู้ใช้บันทึกโทเค็นการเข้าถึง OAuth สำหรับแหล่งข้อมูล
    
    ![](/tableau/current/th-th/server/th-th/Img/allow_saved_tokens.png)
4. คลิกบันทึก

หลังจากเลือกช่องทำเครื่องหมายเหล่านี้ ผู้ใช้จะเห็นส่วนจัดการข้อมูลเข้าสู่ระบบ ในการตั้งค่าโปรไฟล์ ซึ่งผู้ใช้สามารถเพิ่มโทเค็นการเข้าถึงสำหรับการเชื่อมต่อข้อมูล OAuth ได้

![](/tableau/current/th-th/server/th-th/Img/allow_saved_tokens3.png)

## การจัดการข้อมูลเข้าสู่ระบบจากส่วนกลาง

ผู้ดูแลระบบเซิร์ฟเวอร์ยังสามารถจัดการข้อมูลเข้าสู่ระบบ OAuth จากส่วนกลางได้ด้วย ซึ่งเป็นวิธีที่เหมาะกับในกรณีต่างๆ เช่น ผู้ใช้หลายคนทำงานโดยใช้ข้อมูลเดียวกัน และคุณมีบัญชีผู้ใช้เฉพาะสำหรับผู้ให้ข้อมูล

หากต้องการจัดการข้อมูลเข้าสู่ระบบจากส่วนกลาง ให้ทำตามขั้นตอนต่อไปนี้

- ล้างช่องทำเครื่องหมายที่อธิบายในขั้นตอนก่อนหน้านี้
- แก้ไขข้อมูลการเชื่อมต่อเมื่อเผยแพร่แหล่งข้อมูล
    
    เมื่อแก้ไขการเชื่อมต่อ คุณได้ฝังข้อมูลเข้าสู่ระบบที่ใช้โทเค็นการเข้าถึง OAuth แทนชื่อผู้ใช้และรหัสผ่านของผู้ใช้แต่ละคน

เมื่อไม่ได้เปิดใช้งานการตั้งค่าสำหรับการบันทึกรหัสผ่านและโทเค็นการเข้าถึง ส่วน “จัดการข้อมูลเข้าสู่ระบบ” จะไม่อยู่ในการตั้งค่าโปรไฟล์ผู้ใช้

## พร็อกซีแบบส่งต่อสำหรับการตรวจสอบสิทธิ์ OAuth

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าพร็อกซีแบบส่งต่อด้วยการตรวจสอบสิทธิ์ OAuth สำหรับ Tableau Server (Windows เท่านั้น) โปรดดู[กำหนดค่าพร็อกซีแบบส่งต่อสำหรับการตรวจสอบสิทธิ์ OAuth](https://help.tableau.com/current/pro/desktop/th-th/config_proxy_oauth.htm#server) ในความช่วยเหลือของ Tableau

## ดูเพิ่มเติม

[ตั้งค่า OAuth สำหรับ Google](https://help.tableau.com/current/server/th-th/config_oauth_google.htm)

[เปลี่ยน Salesforce.com OAuth ตามข้อมูลเข้าสู่ระบบที่บันทึกไว้](https://help.tableau.com/current/server/th-th/config_oauth_sfdc.htm)

[กำหนดค่า OAuth สำหรับการเชื่อมต่อ Snowflake บน Tableau Server](https://help.tableau.com/current/server/th-th/config_oauth_snowflake.htm)

[ตั้งค่า OAuth สำหรับ QuickBooks Online](https://help.tableau.com/current/server/th-th/config_oauth_qbo.htm)