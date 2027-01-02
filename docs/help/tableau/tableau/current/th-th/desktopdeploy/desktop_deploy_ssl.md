---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 832636146885a268f54b9781d0d9a16d86dafebc4bbf684c42cdc0f528dd9a89
title: การกำหนดค่า SSL
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d88ec707fb009ea546ce0a5b0b7e2280a5550d789fcb853bcdd7de8a543a2b98
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การกำหนดค่า SSL

คุณสามารถเลือกกำหนดค่าการเข้ารหัส Secure Socket Layer (SSL) เพื่อเชื่อมต่อ Tableau Desktop และ Prep Builder ไปยังเซิร์ฟเวอร์ที่ใช้ SSL ได้ คุณจะต้องแน่ใจว่าได้ติดตั้งใบรับรองรูทที่จำเป็นบนคอมพิวเตอร์ที่ติดตั้ง Tableau Desktop และ Prep ไว้แล้ว

**สำคัญ:** Tableau จะอัปเกรดจาก OpenSSL 3.1.0 เป็น OpenSSL 3.4.0 การเปลี่ยนแปลงนี้จะเกิดขึ้นในเดือนมิถุนายน 2025 สำหรับ Tableau Cloud และเวอร์ชัน 2025.2.0 สำหรับ Tableau Desktop และ Prep Tableau Server จะเริ่มใช้ OpenSSL 3.4.0 ในเวอร์ชัน 2025.3 การเปลี่ยนแปลงนี้มีความสำคัญเนื่องจาก OpenSSL 3.4.0 มีค่าเริ่มต้นเป็นความปลอดภัยระดับ 2 ซึ่งต้องใช้คีย์ 2048 บิตขึ้นไป Tableau แนะนำคีย์ที่มีความยาวระดับนี้มาหลายปีแล้ว แต่ถ้าคุณเลือกใช้ความปลอดภัยระดับ 1 คุณจะต้องสร้างและปรับใช้คู่คีย์ใหม่ หากคุณสร้างและใช้คีย์ 2048 บิตหรือยาวกว่านั้นตามที่แนะนำ คุณไม่จำเป็นต้องดำเนินการใดๆ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการสร้างคีย์ โปรดดู[สร้างคีย์ SSL](https://help.tableau.com/current/server/th-th/ssl_cert_create.htm#generate-a-key) ในความช่วยเหลือของ Tableau Server

ทำตามขั้นตอนเหล่านี้จนเสร็จสิ้นร่วมกับแผนก IT หรือผู้ดูแลระบบของคุณ

สำหรับข้อมูลเรื่องวิธีการกำหนดค่า Tableau Server เพื่อใช้การเข้ารหัส SSL ดูได้ที่ [การกำหนดค่า SSL ภายนอก](https://help.tableau.com/current/server/th-th/ssl_config.htm)

## การกำหนดค่า SSL สำหรับ Tableau Desktop และ Tableau Prep Builder

**Windows**

1. คัดลอกไฟล์ใบรับรอง (.crt) ไปยังคอมพิวเตอร์ที่ใช้ Tableau Desktop หรือ Tableau Prep Builder อยู่
2. ดับเบิลคลิกไฟล์ใบรับรอง คลิก Install Certificate (ติดตั้งใบรับรอง) จากนั้นคลิก **ถัดไป**
3. เลือก Place all certificates in the following store (วางใบรับรองทั้งหมดในร้านค้าต่อไปนี้)
    
    เลือก Trusted Root Certification Authorities (หน่วยงานใบรับรองรูทที่ไว้ใจ) จากนั้นคลิก OK (ตกลง) > Next (ต่อไป) > Finish (เสร็จสิ้น)
4. ตรวจสอบว่ามีการกำหนดค่าไฟล์ลูกโซ่ใบรับรอง SSL ใน Tableau Server
5. รอให้การนำเข้าใบรับรองเสร็จสิ้น จากนั้นคลิก OK (ตกลง)
6. ตรวจสอบว่าไม่มีใบรับรองที่ซ้ำกันสำหรับ Tableau Server CA ในร้านค้าใบรับรองของ Windows
    
    1. จากเมนู “เริ่มต้น” พิมพ์ `certmgr` จากนั้นเปิด Manage computer certificates (จัดการใบรับรองคอมพิวเตอร์)
    2. ไปที่ Trusted Root Certification Authorities (หน่วยงานใบรับรองรูทที่ไว้ใจ)\> ใบรับรอง
    3. หากมีใบรับรองสำหรับ Tableau Server ที่ซ้ำกัน ให้เปิดใบรับรองแต่ละอันและตรวจสอบ “หมายเลขซีเรียล” บนแท็บ Details (รายละเอียด)
    4. ลบใบรับรอง Tableau ทั้งหมดที่มีหมายเลขซีเรียลไม่ตรงกันกับใบรับรอง Tableau Server ที่ถูกต้อง
    5. ทำตามขั้นตอนที่ 3 และ 4 สำหรับใบรับรอง Tableau ใดก็ตามที่ซ้ำกันใน Intermediate Certification Authorities (หน่วยงานใบรับรองสื่อกลาง) > ใบรับรอง

**Mac**

1. ตรวจสอบว่ามีการกำหนดค่าไฟล์ลูกโซ่ใบรับรอง SSL ใน Tableau Server
2. เพิ่มใบรับรองรูืทไปยังคีย์เชนของคอมพิวเตอร์ของคุณเพื่อให้แน่ใจว่าหน่วยงานใบรับรองนั้นได้รับความไว้ใจจากคอมพิวเตอร์ของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู [การเพิ่มใบรับรองไปยังคีย์เชนโดยใช้ Keychain Access บน Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) ใน “ไซต์บริการช่วยเหลือของ Apple”
    
    **ข้อจำกัดความรับผิดชอบ** แม้ว่าเราจะพยายามอย่างเต็มที่เพื่อให้แน่ใจว่าลิงก์ไปยังเว็บไซต์ภายนอกถูกต้อง ทันสมัย และมีความเกี่ยวข้องกัน กระนั้น Tableau ไม่สามารถรับผิดชอบต่อความถูกต้องหรือความสดใหม่ของหน้าต่างๆ ที่ผู้ให้บริการภายนอกเป็นผู้ดูแลได้ ติดต่อไซต์ภายนอกเพื่อขอคำตอบสำหรับคำถามเกี่ยวกับเนื้อหา