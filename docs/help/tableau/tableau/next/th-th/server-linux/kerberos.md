---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d27ea3daf4899bb3c0ff9499292f9c3a33f8baf64bc251c1d0f42acdfbc9e1b
title: Kerberos
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2effa85adcef3573bf343cb314e0a148dbf701ab3a8a5c6aa80264293349833e
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Kerberos

Kerberos คือโปรโตคอลการตรวจสอบสิทธิ์แบบสามทางที่อาศัยการใช้บริการเครือข่ายของบุคคลที่สามที่เชื่อถือได้ซึ่งเรียกว่า Key Distribution Center (KDC) เพื่อยืนยันตัวตนของคอมพิวเตอร์และมอบการเชื่อมต่อที่ปลอดภัยระหว่างคอมพิวเตอร์ผ่านการแลกเปลี่ยน _ตั๋ว_ ตั๋วเหล่านี้จะมอบการตรวจสอบสิทธิ์แบบซึ่งกันและกันระหว่างคอมพิวเตอร์หรือบริการ ซึ่งเป็นการยืนยันว่าเครื่องหนึ่งมีสิทธิ์เข้าถึงอีกเครื่องหนึ่งได้

Tableau Server รองรับการตรวจสอบสิทธิ์ Kerberos ในสภาพแวดล้อมของ Active Directory Kerberos โดยมีการตรวจสอบสิทธิ์กับ Tableau Server ที่จัดการโดย Kerberos

**หมายเหตุ**: 

- การรองรับ Kerberos ใน Tableau Server มีไว้สำหรับการตรวจสอบสิทธิ์ผู้ใช้ การรองรับ Kerberos จะไม่จัดการสิทธิ์ภายในและการให้สิทธิ์ที่เกี่ยวข้องกับเนื้อหาของ Tableau Server เช่น เวิร์กบุ๊ก
- พูลข้อมูลประจำตัวซึ่งเป็นเครื่องมือที่ออกแบบมาเพื่อเสริมสร้างและสนับสนุนตัวเลือกการจัดเตรียมผู้ใช้และการตรวจสอบสิทธิ์เพิ่มเติมที่คุณอาจต้องการในองค์กรของคุณ รองรับการตรวจสอบสิทธิ์ OpenID Connect (OIDC) เท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดู[จัดสรรและตรวจสอบสิทธิ์ผู้ใช้โดยใช้พูลข้อมูลประจำตัว](https://help.tableau.com/v0.0/server-linux/th-th/identity_pools.htm)

## วิธีการทำงานของ Kerberos

เมื่อคุณกำหนดค่า Tableau Server สำหรับ Kerberos ในสภาพแวดล้อม Active Directory (AD) ตัวควบคุมโดเมน AD จะทำหน้าที่เป็น Kerberos Key Distribution Center (KDC) และออก Ticket Granting Tickets (ตัวยืนยันผู้ที่ขอล็อกอิน) ไปยังโหนดอื่นในโดเมน ผู้ใช้ที่ได้รับสิทธิ์จาก KDC ไม่จำเป็นต้องตรวจสอบสิทธิ์เพิ่มเติมเมื่อดำเนินการเชื่อมต่อกับ Tableau Server

ต่อไปนี้คือแผนผังเวิร์กโฟลว์ของการตรวจสอบสิทธิ์

![แผนภาพแสดงกระบวนการตรวจสอบสิทธิ์สำหรับผู้ใช้ Tableau Server](/tableau/next/th-th/server-linux/th-th/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/th-th/Img/1ball.png" alt="วงกลมสีน้ำเงินที่มีหมายเลข 1 สีขาวอยู่ตรงกลาง"></td><td>ผู้ใช้เข้าสู่ระบบโดเมน Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/th-th/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="วงกลมสีน้ำเงินที่มีหมายเลข 2 สีขาวอยู่ตรงกลาง"></td><td>Kerberos KDC จะตรวจสอบสิทธิ์ผู้ใช้และส่ง Ticket Granting Ticket (ตัวยืนยันผู้ที่ขอล็อกอิน) (TGT) ไปยังคอมพิวเตอร์ของผู้ใช้</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/th-th/Img/3ball.png" alt="วงกลมสีน้ำเงินที่มีหมายเลข 3 สีขาวอยู่ตรงกลาง"></td><td>ผู้ใช้เชื่อมต่อกับ Tableau Server ใน <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> หรือในเว็บเบราว์เซอร์</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/th-th/Img/4ball.png" alt="วงกลมสีน้ำเงินที่มีหมายเลข 4 สีขาวอยู่ตรงกลาง"></td><td><p>Tableau Server ดำเนินการตรวจสอบสิทธิ์ผู้ใช้</p></td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้