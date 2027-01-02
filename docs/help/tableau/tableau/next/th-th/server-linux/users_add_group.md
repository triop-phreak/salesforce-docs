---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 223f2218e5f0ae6e42a1fed100742308336859be6a8651027f66a38181f9ce15
title: เพิ่มผู้ใช้ไปยังกลุ่ม
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8603f0f0caa5ea18f6261fb1ec8095019065c76143bca8f64d41f135ff23af6b
description: Add users to a group on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มผู้ใช้ไปยังกลุ่ม

คุณสามารถจัดระเบียบผู้ใช้ Tableau Server คนให้เป็นกลุ่ม เพื่อให้การจัดการผู้ใช้หลายคนง่ายขึ้น คุณสามารถสร้างกลุ่มบนเซิร์ฟเวอร์หรือนำเข้ากลุ่มจาก Active Directory

หากคุณกำลังจัดการผู้ใช้ด้วย[ที่เก็บข้อมูลประจำตัวภายนอก](https://help.tableau.com/v0.0/server-linux/th-th/plan_identity_store.htm#external) เช่น Active Directory ให้เพิ่มผู้ใช้ลงในกลุ่มผ่านที่เก็บข้อมูลประจำตัวภายนอก เมื่อเพิ่มผู้ใช้ลงในกลุ่มในที่เก็บข้อมูลประจำตัวภายนอกแล้ว Tableau Server จะสามารถอัปเดตผู้ใช้เหล่านั้นได้โดยการซิงโครไนซ์กลุ่มผู้ใช้ในที่เก็บข้อมูลประจำตัวภายนอกกับกลุ่มผู้ใช้บน Tableau Server

ตัวอย่างเช่น หากต้องการให้การเป็นสมาชิกกลุ่ม Active Directory เป็นปัจจุบัน เราขอแนะนำให้คุณตรวจสอบรายการต่อไปนี้:

- ผู้ดูแลไซต์สามารถซิงโครไนซ์กลุ่มที่เลือกบนไซต์ได้ตามความต้องการ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ซิงโครไนซ์กลุ่ม Active Directory บนไซต์](https://help.tableau.com/v0.0/server-linux/th-th/groups_create_adsync.htm)
- ผู้ดูแลระบบเซิร์ฟเวอร์สามารถซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดบนเซิร์ฟเวอร์ตามกำหนดการหรือตามความต้องการ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดบนเซิร์ฟเวอร์](https://help.tableau.com/v0.0/server-linux/th-th/groups_globalsync.htm)

**หมายเหตุ:**

- ในบริบทการซิงโครไนซ์ผู้ใช้หรือกลุ่ม Tableau Server ที่กำหนดค่าด้วยที่เก็บข้อมูลประจำตัว LDAP จะเทียบเท่ากับ Active Directory ฟีเจอร์การซิงโครไนซ์ Active Directory ใน Tableau Server ทำงานอย่างไร้รอยต่อร่วมกับโซลูชันไดเรกทอรี LDAP ที่กำหนดค่าไว้อย่างเหมาะสม เมื่อมีการกำหนดค่าพูลข้อมูลประจำตัว คุณไม่สามารถเพิ่มกลุ่มลงในพูลข้อมูลประจำตัวได้
- ไม่รองรับการเพิ่มกลุ่มลงใน[พูลข้อมูลประจำตัว](https://help.tableau.com/v0.0/server-linux/th-th/identity_pools.htm) เฉพาะผู้ใช้รายบุคคลเท่านั้นที่สามารถเพิ่มลงในพูลข้อมูลประจำตัวได้

หากคุณกำลังจัดการผู้ใช้ด้วย[ที่เก็บข้อมูลประจำตัวในเครื่อง](https://help.tableau.com/v0.0/server-linux/th-th/plan_identity_store.htm#local) ให้ดำเนินการตามขั้นตอนที่อธิบายไว้ด้านล่างเพื่อเพิ่มผู้ใช้ลงในกลุ่ม

หากต้องการเพิ่มผู้ใช้ลงในกลุ่ม จำเป็นต้องมีกลุ่มอยู่ก่อนแล้ว

## เพิ่มผู้ใช้ลงในกลุ่ม (หน้าผู้ใช้)

1. ในไซต์ ให้คลิก**ผู้ใช้**
2. เลือกผู้ใช้ที่คุณต้องการเพิ่มลงในกลุ่ม จากนั้นคลิก**การดำเนินการ** > การเป็นสมาชิกกลุ่ม
    
    ![รายชื่อผู้ใช้พร้อมชื่อที่แสดง โดยสองชื่อได้รับเลือกให้เป็นส่วนหนึ่งของการดำเนินการกลุ่ม](/tableau/next/th-th/server-linux/th-th/Img/users7.png)
3. ในกล่องโต้ตอบ "การเป็นสมาชิกกลุ่ม" ให้เลือกกลุ่ม จากนั้นคลิก**บันทึก**

## เพิ่มผู้ใช้ไปยังกลุ่ม (หน้าของกลุ่ม)

1. ในไซต์ ให้คลิก**กลุ่ม** จากนั้นคลิกชื่อกลุ่ม
    
    ![รายชื่อกลุ่มพร้อมช่องทำเครื่องหมายให้เลือก](/tableau/next/th-th/server-linux/th-th/Img/groups_addusers_group.png)
2. ในหน้ากลุ่ม ให้คลิก**เพิ่มผู้ใช้**
    
    ![หน้ากลุ่มที่แสดงปุ่มเพิ่มผู้ใช้](/tableau/next/th-th/server-linux/th-th/Img/groups_addusers.png)
3. ในกล่องโต้ตอบ "เพิ่มผู้ใช้" ให้เลือกผู้ใช้ที่จะเพิ่ม จากนั้นคลิก**เพิ่มผู้ใช้**