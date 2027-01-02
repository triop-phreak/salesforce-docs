---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f47013f01d061e94ca73f941929964a1defeb22aeb96e5889f569846eda17c3
title: การเปลี่ยน IdP ใน Tableau Server สำหรับ OpenID Connect
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4d9237e3f6c1eb07000181d99a4b9440817eeb113d1a5c83095fce749032962
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเปลี่ยน IdP ใน Tableau Server สำหรับ OpenID Connect

หัวข้อนี้ให้ข้อมูลเกี่ยวกับการเปลี่ยนผู้ให้บริการข้อมูลประจำตัว (IdP) หากคุณกำหนดค่า Tableau Server ให้ใช้ OpenID Connect

## เปลี่ยนผู้ให้บริการ

คุณอาจตัดสินใจเปลี่ยน IdP ที่ Tableau Server กำหนดค่าให้ใช้ หากต้องการเปลี่ยน คุณจะต้องทำตามขั้นตอนที่คุณใช้ในการกำหนดค่า IdP แรก นั่นคือ สร้างบัญชี, รับ ID ลูกค้าและข้อมูลลับ, กำหนดค่า Tableau Server ด้วยข้อมูลนั้น และระบุ URL การเปลี่ยนเส้นทางสำหรับ Tableau Server ให้กับ IdP หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่า Tableau Server สำหรับ OpenID Connect](https://help.tableau.com/current/server-linux/th-th/openid_auth_server_config.htm).

### รีเซ็ตตัวระบุผู้ใช้

แต่คุณยังต้องดำเนินการขั้นตอนเพิ่มเติมด้วย นั่นคือคุณต้องล้างตัวระบุผู้ใช้ (ค่าหรือการอ้างสิทธิ์ `sub`) ที่เชื่อมโยงกับผู้ใช้ Tableau Server แล้ว IdP ใหม่จะมีค่า `sub` ที่ต่างออกไปสำหรับผู้ใช้แต่ละราย และคุณต้องล้างข้อมูลที่มีอยู่เพื่อให้ Tableau Server สามารถจัดเก็บค่า `sub` ใหม่ เมื่อผู้ใช้เข้าสู่ระบบโดยใช้ IdP ใหม่

หากต้องการล้างค่าย่อยสำหรับผู้ใช้ ให้ใช้คำสั่ง `tabcmd reset_openid_sub` คุณสามารถรีเซ็ต (ซึ่งก็คือล้าง) ค่า `sub` ให้ผู้ใช้แต่ละรายได้ ตามที่แสดงในตัวอย่างต่อไปนี้

`tabcmd reset_openid_sub --target-username jsmith`

คุณสามารถล้างค่าย่อยสำหรับผู้ใช้ทั้งหมดได้เช่นกันโดยใช้คำสั่งนี้:

`tabcmd reset_openid_sub --all`

**บันทึก:** ไม่รองรับการล้างตัวระบุผู้ใช้สำหรับสมาชิกของ[พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_pools.htm)