---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ae259eee398c52202d2882292a0144a91ee8553a16e3022e93017b998712798
title: กำหนดค่าผู้ให้บริการข้อมูลประจำตัวสำหรับ OpenID Connect
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99a260f167f6a3d1eea1ac139253d0919e5a401899fc2d4647209df107b09fa5
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าผู้ให้บริการข้อมูลประจำตัวสำหรับ OpenID Connect

หัวข้อนี้จะให้ข้อมูลเกี่ยวกับการกำหนดค่าผู้ให้บริการข้อมูลประจำตัว (IdP) เพื่อใช้ OpenID Connect (OIDC) ร่วมกับ Tableau Cloud หรือ Tableau Cloud Manager (TCM) ซึ่งเป็นขั้นตอนหนึ่งในกระบวนการที่มีหลายขั้นตอน หัวข้อต่อไปนี้จะให้ข้อมูลเกี่ยวกับการกำหนดค่าและการใช้ OIDC ร่วมกับ Tableau

1. ภาพรวม [OpenID Connect](https://help.tableau.com/v0.0/online/th-th/openid_auth.htm)
2. กำหนดค่าผู้ให้บริการข้อมูลประจำตัวสำหรับ OpenID Connect (คุณอยู่ที่นี่)
3. [กำหนดค่า Tableau Cloud หรือ TCM สำหรับ OpenID Connect](https://help.tableau.com/v0.0/online/th-th/openid_auth_server_config.htm)

ก่อนที่คุณจะใช้ OpenID Connect ร่วมกับ Tableau Cloud และ TCM ได้ คุณต้องมีบัญชีกับผู้ให้บริการข้อมูลประจำตัว (IdP) และโปรเจกต์หรือแอปพลิเคชันที่มี IdP เมื่อคุณกำหนดค่า Tableau Cloud และ TCM คุณจะต้องสามารถให้ข้อมูลต่อไปนี้

- **ID ไคลเอ็นต์:** นี่คือตัวระบุที่ IdP กำหนดให้กับแอปพลิเคชันของคุณ
- **ข้อมูลลับไคลเอ็นต์:** นี่คือโทเค็นที่ Tableau ใช้เพื่อตรวจสอบความถูกต้องของการตอบกลับจาก IdP ค่านี้เป็นข้อมูลลับและควรเก็บไว้อย่างปลอดภัย
- **URL การกำหนดค่า:** นี่คือ URL ของเอกสารการสำรวจการกำหนดค่าผู้ให้บริการที่มีเมตาดาต้าของผู้ให้บริการ OpenID

**หมายเหตุ:** การเปิดใช้งานการตรวจสอบสิทธิ์ OIDC สำหรับ TCM ต้องมีการตั้งค่าและการผสานรวมแอปแยกต่างหากจาก Tableau Cloud

#### URL เปลี่ยนเส้นทาง

IdP บางรายจะต้องมี URL เปลี่ยนเส้นทางสำหรับTableau Cloud หรือกลุ่มผู้ใช้ TCM

#### อัลกอริทึมการลงนาม

Tableau Cloud รองรับ RS256 (RSA ที่ใช้ SHA-256)