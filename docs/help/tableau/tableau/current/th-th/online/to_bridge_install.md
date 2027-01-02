---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3f9d30283b71255bf74dafd52c3b480dab9ef575abdcc519716cef82ac546b6
title: ติดตั้ง Bridge
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/th-th/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 462d1f1d7d8228cc224c09e5997429935de6aa47b5b2040b0d827e49e16ed609
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Bridge

Tableau Bridge เป็นซอฟต์แวร์ที่คุณสามารถติดตั้งและใช้งานร่วมกับ Tableau Cloud ได้ ติดตั้ง Bridge เวอร์ชันล่าสุดเสมอเพื่อใช้งานได้อย่างเต็มประสิทธิภาพจากการอัปเดตความปลอดภัยและฟีเจอร์ล่าสุด

Tableau Bridge พร้อมใช้งานสำหรับการติดตั้ง Windows และ Linux สำหรับคอนเทนเนอร์ Docker

**หมายเหตุ**: การรองรับโทเค็นการรีเฟรชแบบใช้ครั้งเดียว (บางครั้งเรียกว่าโทเค็นการรีเฟรชแบบใช้หนึ่งครั้ง โทเค็นการรีเฟรชแบบหมุนเวียน หรือการหมุนเวียนโทเค็นการรีเฟรช) สำหรับการเชื่อมต่อ OAuth ได้ถูกเพิ่มเข้ามาใน Tableau Cloud ในรุ่น 2025.2 (ฤดูร้อนปี 2025) และถูกเพิ่มเข้ามาใน Tableau Server ในรุ่น 2025.3 หาก IDP ของผู้ให้บริการแหล่งข้อมูลรองรับ การเชื่อมต่อ Tableau Bridge กับ Tableau Cloud ยังไม่รองรับโทเค็นนี้ หากคุณใช้การกําหนดค่า OAuth ภายนอกสําหรับการเชื่อมต่อ โปรดดู[เอกสารการกําหนดค่าและการใช้งาน OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "เอกสารการกำหนดค่า OAuth") ใน GitHub หากต้องการข้อมูลเพิ่มเติม

## ก่อนการติดตั้ง Bridge

คุณไม่จำเป็นต้องใช้คีย์ผลิตภัณฑ์เพื่อใช้ Bridge การใช้งาน Bridge ขึ้นอยู่กับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA) ผู้ใช้ Bridge จะต้องเป็นผู้ใช้ที่ได้รับอนุญาตจาก Tableau Cloud

คุณสามารถค้นหาเวอร์ชันที่มีอยู่ทั้งหมดได้ที่หน้าการดาวน์โหลดผลิตภัณฑ์และบันทึกประจำรุ่นของ [Tableau Bridge](https://www.tableau.com/th-th/support/releases/bridge)

### การเข้าถึงเครือข่าย

เนื่องจาก Bridge ช่วยให้เชื่อมต่อระหว่างข้อมูลเครือข่ายส่วนตัวของคุณและTableau Cloud ดังนั้นจำเป็นต้องมีการเชื่อมต่อขาออกผ่านอินเทอร์เน็ต หลังจากการเชื่อมต่อขาออกครั้งแรก การสื่อสารเป็นแบบสองทิศทาง

#### พอร์ตที่จำเป็น

Tableau Bridge ใช้พอร์ต 443 เพื่อส่งคำขออินเทอร์เน็ตขาออกไปยัง Tableau Cloud และพอร์ต 80 สำหรับการตรวจสอบใบรับรอง

### Tableau ร่วมกับ MFA

Bridge รองรับการตรวจสอบสิทธิ์หลายปัจจัย (MFA) สำหรับข้อมูลเพิ่มเติมเกี่ยวกับ Tableau กับ MFA โปรดดู[เกี่ยวกับการตรวจสอบสิทธิ์หลายปัจจัยและ Tableau Cloud](https://help.tableau.com/current/online/th-th/security_auth.htm#mfa_requirement)

### ไดรเวอร์ฐานข้อมูล

Bridge ใช้ตัวเชื่อมต่อ Tableau เพื่อเชื่อมต่อกับฐานข้อมูลต่างๆ เพื่อรักษาข้อมูลให้เป็นปัจจุบัน ตัวเชื่อมต่อเหล่านั้นบางตัวต้องใช้ไดรเวอร์ในการสื่อสารกับฐานข้อมูล

หากต้องการใช้ไดรเวอร์สำหรับตัวเชื่อมต่อที่ไคลเอ็นต์รองรับ ไปที่หน้า[การดาวน์โหลดไดรเวอร์](http://www.tableau.com/th-th/support/drivers)บนเว็บไซต์ Tableau ตรวจสอบว่าได้กรองรายการบนระบบปฏิบัติการและปฏิบัติตามคำแนะนำที่ระบุไว้สำหรับแหล่งข้อมูล

## บทความอื่นๆ ในส่วนนี้