---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12b711f9bae2c33c682d9f6314e6d0ad89afc5cbc3540059d261d8b6b4d57aca
title: เพิ่มตัวจัดสรรภาระงาน
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/distrib_lb.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4af2514f70fdc85627a483c87838142efa526ec9c10c94827fe500709e71f89a
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มตัวจัดสรรภาระงาน

คุณสามารถเพิ่มความน่าเชื่อถือของ Tableau Server ได้โดยการเรียกใช้เกตเวย์บนหลายโหนด และกำหนดค่าตัวจัดสรรภาระงานเพื่อแจกจ่ายคำขอข้ามเกตเวย์ ต่างจากกระบวนการทำงานของที่เก็บซึ่งสามารถตั้งค่าแอ็คทีฟหรือพาสซีฟได้ กระบวนการบนเกตเวย์ทั้งหมดตั้งค่าได้แค่แอ็คทีฟ หากเกตเวย์หนึ่งในคลัสเตอร์ไม่พร้อมใช้งาน ตัวจัดสรรภาระงานจะหยุดส่งคำขอไปยังเกตเวย์นั้น อัลกอริทึมตัวจัดสรรภาระงานที่คุณเลือกจะกำหนดวิธีที่เกตเวย์กำหนดเส้นทางคำขอของไคลเอ็นต์

- **Kerberos**: หากคุณจะใช้การตรวจสอบสิทธิ์ Kerberos คุณต้องกำหนดค่า Tableau Server สำหรับตัวจัดสรรภาระงานของคุณ ก่อนที่คุณจะกำหนดค่า Tableau Server สำหรับ Kerberos หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่า Kerberos](https://help.tableau.com/current/server-linux/th-th/config_kerberos.htm)
- **ตัวจัดสรรภาระงานที่ทดสอบแล้ว**: คลัสเตอร์ Tableau Server ที่มีหลายเกตเวย์ได้รับการทดสอบกับตัวจัดสรรภาระงาน Apache และ F5
    
    หากคุณกำลังใช้ตัวจัดสรรภาระงาน Apache และสร้างมุมมองสำหรับการดูแลระบบแบบกำหนดเอง คุณต้องเชื่อมต่อโดยตรงกับที่เก็บของ Tableau Server คุณไม่สามารถเชื่อมต่อผ่านตัวจัดสรรภาระงานได้
- **URL ของ Tableau Server**: เมื่อตัวจัดสรรภาระงานอยู่หน้าคลัสเตอร์ Tableau Server URL ที่ผู้ใช้ Tableau Server เข้าถึงจะเป็นของตัวจัดสรรภาระงาน ไม่ใช่ของโหนดเริ่มต้นของ Tableau Server
- **ปลายทางตัวจัดสรรภาระงานเดี่ยว**: คุณต้องกำหนดค่าตัวจัดสรรภาระงานสำหรับปลายทาง URL เดียว คุณไม่สามารถกำหนดค่าโฮสต์ปลายทางที่แตกต่างกันเพื่อเปลี่ยนเส้นทางไปยังการปรับใช้ Tableau Server เดียวกัน URL เดี่ยวภายนอกได้รับการกำหนดใน `gateway.public.host`เมื่อคุณกำหนดค่า Tableau Server ตามที่อธิบายไว้ใน[การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm)
- **การตั้งค่าโฮสต์ที่เชื่อถือได้**: ต้องระบุคอมพิวเตอร์ที่ใช้ตัวจัดสรรภาระงานใน Tableau Server ว่าเป็นโฮสต์ที่เชื่อถือได้ ตามที่อธิบายไว้ใน[การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm)

## กำหนดค่า Tableau Server เพื่อทำงานกับตัวจัดสรรภาระงาน

การตั้งค่าที่ใช้ระบุตัวจัดสรรภาระงานไปยัง Tableau Server เป็นการตั้งค่าเดียวกับที่ใช้ในการระบุพร็อกซีเซิร์ฟเวอร์ย้อนกลับ หากคลัสเตอร์ Tableau Server ของคุณต้องการทั้งเซิร์ฟเวอร์พร็อกซีและตัวจัดสรรภาระงาน ทั้งคู่ต้องใช้ URL เดี่ยวภายนอกที่กำหนดไว้ใน`gateway.public.host`และต้องระบุเซิร์ฟเวอร์พร็อกซีและตัวจัดสรรภาระงานทั้งหมดใน`gateway.trusted` และ`gateway.trusted_hosts` โปรดดู[การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm)