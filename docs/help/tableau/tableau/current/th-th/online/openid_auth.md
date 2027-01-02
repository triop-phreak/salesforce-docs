---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8111aa769c757456479787cc20f40f1af3c189508fb12a8a9867a1e163d0a5c
title: OpenID Connect
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/openid_auth.md
canonical_url: https://help.tableau.com/current/online/th-th/openid_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f3467b399e18775c1c3dae5b1e37ecaf1cfecc0215ad24588bcc4cb29e4ccb8
description: Understand how Tableau Cloud supports OpenID Connect (OIDC) for single sign-on (SSO).
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# OpenID Connect

คุณสามารถกำหนดค่า Tableau Cloud หรือ Tableau Cloud Manager (TCM) ให้รองรับ OpenID Connect (OIDC) สำหรับการลงชื่อเพียงครั้งเดียว (SSO) ได้ OIDC เป็นโปรโตคอลการตรวจสอบสิทธิ์มาตรฐานที่ช่วยให้ผู้ใช้เข้าสู่ระบบผู้ให้บริการข้อมูลประจำตัว (IdP) เช่น Google หรือ Salesforce หลังจากที่ผู้ใช้เข้าสู่ระบบ IdP ของตนเรียบร้อยแล้ว ผู้ใช้จะเข้าสู่ระบบ Tableau Cloud หรือ TCM โดยอัตโนมัติ

การกำหนดค่า OIDC ต้องดำเนินการหลายขั้นตอน หัวข้อในส่วนนี้จะให้ข้อมูลทั่วไปเกี่ยวกับการใช้ Tableau Cloud หรือ TCM ร่วมกับ OIDC และให้ข้อมูลลำดับการกำหนดค่า IdP และ Tableau Cloud หรือ TCM

**หมายเหตุ:** จําเป็นต้องมีการตั้งค่าแยกต่างหากและการผสานรวมแอปเพื่อเปิดใช้งานการตรวจสอบสิทธิ์ OIDC สําหรับ Tableau Cloud และ TCM

หากต้องการกำหนดค่า OIDC โดยใช้ REST API ของ Tableau โปรดดู[วิธีการตรวจสอบสิทธิ์ OpenID Connect](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_openid_connect.htm) ในความช่วยเหลือของ REST API ของ Tableau **หมายเหตุ:** ใช้กับ Tableau Cloud เท่านั้น

## ภาพรวมของการตรวจสอบสิทธิ์

ส่วนนี้จะอธิบายกระบวนการตรวจสอบสิทธิ์ของ OpenID Connect (OIDC) ร่วมกับ Tableau Cloud หรือ TCM

![](/tableau/current/th-th/online/th-th/Img/openid_auth_overview_cloud.png)

1\. ผู้ใช้พยายามเข้าสู่ระบบ Tableau Cloud หรือ TCM จากคอมพิวเตอร์ไคลเอ็นต์

2\. Tableau Cloud จะเปลี่ยนเส้นทางคำขอสำหรับการตรวจสอบสิทธิ์ไปยังเกตเวย์ IdP

3\. ผู้ใช้จะได้รับแจ้งให้ป้อนข้อมูลเข้าสู่ระบบและตรวจสอบสิทธิ์กับ IdP สำเร็จ IdP จะตอบสนองด้วย URL เปลี่ยนเส้นทางกลับไปที่ Tableau Cloud หรือ TCM URL เปลี่ยนเส้นทางมีรหัสการให้สิทธิ์แก่ผู้ใช้

4\. ระบบจะเปลี่ยนเส้นทางไคลเอ็นต์ไปที่ Tableau Cloud หรือ TCM และแสดงรหัสการให้สิทธิ์

5\. Tableau Cloud หรือ TCM จะแสดงรหัสการให้สิทธิ์ของไคลเอ็นต์แก่ IdP พร้อมกับข้อมูลเข้าสู่ระบบไคลเอ็นต์ Tableau Cloud หรือ TCM ยังเป็นไคลเอ็นต์ของ IdP อีกด้วย ขั้นตอนนี้มีวัตถุประสงค์เพื่อป้องกันการปลอมแปลงหรือการโจมตีโดยคนกลาง

6\. IdP จะส่งคืนโทเค็นการเข้าถึงและโทเค็น ID ไปที่ Tableau Cloud หรือ TCM

- การตรวจสอบโทเค็นเว็บ JSON (JWT): ตามค่าเริ่มต้น Tableau จะทำการตรวจสอบ IdP JWT ระหว่างการสำรวจ Tableau จะเรียกคีย์สาธารณะที่ `jwks_uri` ระบุในเอกสารสำรวจการกำหนดค่า IdP Tableau จะตรวจสอบโทเค็น ID เพื่อดูวันหมดอายุแล้วจึงยืนยันลายเซ็นเว็บ JSON (JWS), ผู้ออกใบรับรอง (IdP) และ ID ของไคลเอ็นต์ คุณสามารถเรียนรู้เพิ่มเติมเกี่ยวกับกระบวนการ JWT ได้ในเอกสาร OIDC, [10 ลายเซ็นและการเข้ารหัส](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc) และมาตรฐานที่เสนอของ IETF, [โทเค็นเว็บ JSON](https://tools.ietf.org/html/rfc7519) เราขอแนะนำให้เปิดใช้งานการตรวจสอบ JWT เอาไว้ นอกจากว่า IdP ของคุณจะไม่รองรับ
- โทเค็น ID คือชุดของคู่คีย์แอตทริบิวต์สำหรับผู้ใช้ คู่คีย์จะเรียกว่า_การอ้างสิทธิ์_ นี่คือตัวอย่างของการอ้างสิทธิ์ IdP สำหรับผู้ใช้
    
    "sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5"
    "email"                   : "alice@example.com",
    "email\_verified"          : true,
    "name"                    : "Alice Adams",
    "given\_name"              : "Alice",
    "family\_name"             : "Adams"

7\. Tableau Cloud หรือ TCM จะระบุผู้ใช้จากการอ้างสิทธิ์ IdP และดำเนินการตามคำขอการตรวจสอบสิทธิ์จากขั้นตอนที่ 1 Tableau Cloud ให้ใช้การอ้างสิทธิ์ที่แตกต่างกันสำหรับกระบวนการนี้ได้ ดู[ข้อกำหนด](https://help.tableau.com/current/online/th-th/openid_auth_server_config.htm#requirements)

8\. Tableau Cloud หรือ TCMอนุญาตให้สิทธิ์ผู้ใช้

## วิธีที่ Tableau ทำงานกับ OpenID Connect

OpenID Connect (OIDC) คือโปรโตคอลที่ยืดหยุ่นซึ่งรองรับตัวเลือกมากมายสำหรับข้อมูลที่แลกเปลี่ยนระหว่างผู้ให้บริการ (ในที่นี้คือ Tableau Cloud หรือ TCM) และ IdP รายการต่อไปนี้ให้รายละเอียดเกี่ยวกับการใช้ Tableau Cloud และ TCM ของ OIDC รายละเอียดเหล่านี้สามารถช่วยให้คุณเข้าใจประเภทของข้อมูลที่ Tableau Cloud หรือ TCM ส่งและคาดหวัง รวมถึงวิธีกำหนดค่า IdP

- Tableau Cloud และ TCM รองรับเฉพาะโฟลว์รหัสการให้สิทธิ์ OpenID ตามที่อธิบายไว้ใน[ข้อมูลจำเพาะสุดท้ายของ OpenID Connect](http://openid.net/specs/openid-connect-core-1_0.html)
- Tableau Cloud และ TCM ใช้การสำรวจหรือ URL ของผู้ให้บริการเพื่อดึงเมตาดาต้าของผู้ให้บริการ IdP
- Tableau Cloud และ TCM รองรับการตรวจสอบสิทธิ์ไคลเอ็นต์ `client_secret_basic` (ค่าเริ่มต้น) และ `client_secret_post` และพารามิเตอร์อื่นๆ ที่ระบุในข้อกำหนด OpenID Connect ซึ่งสามารถกำหนดค่าได้โดยใช้ REST API ของ Tableau

## การเป็นสมาชิกกลุ่มแบบไดนามิกในการอ้างสิทธิ์ OIDC

**หมายเหตุ:** ใช้กับ Tableau Cloud เท่านั้น

ตั้งแต่เดือนมิถุนายน 2024 เป็นต้นไป หากมีการกำหนดค่าการตรวจสอบสิทธิ์ OIDC และเปิดใช้การตั้งค่าความสามารถ คุณจะควบคุมการเป็นสมาชิกกลุ่มแบบไดนามิกผ่านการอ้างสิทธิ์ที่กำหนดเอง ซึ่งรวมอยู่ในโทเค็นเว็บ JSON (JWT) ที่ส่งโดยผู้ให้บริการข้อมูลประจำตัว (IdP)

เมื่อกำหนดค่า ในระหว่างการตรวจสอบสิทธิ์ของผู้ใช้ IdP จะส่งการยืนยัน OIDC ที่มีการอ้างสิทธิ์การเป็นสมาชิกกลุ่มที่กำหนดเองสองรายการ ได้แก่ กลุ่ม (`https://tableau.com/groups`) และชื่อกลุ่ม (เช่น “Group1” และ “Group2”) ที่จะยืนยันข้อมูลผู้ใช้ Tableau ตรวจสอบการยืนยันแล้วเปิดใช้งานสิทธิ์เข้าถึงกลุ่มและเนื้อหาที่สิทธิ์ขึ้นอยู่กับกลุ่มเหล่านั้น

หากต้องการข้อมูลเพิ่มเติม โปรดดู[การเป็นสมาชิกกลุ่มแบบไดนามิกโดยใช้การยืนยัน](https://help.tableau.com/current/online/th-th/to_add_users_groups.htm#assertions)

**ตัวอย่าง JWT**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"https://tableau.com/groups": \["Group1", "Group2"\]

## แอตทริบิวต์ผู้ใช้ในการอ้างสิทธิ์ OIDC

**หมายเหตุ:** ใช้กับ Tableau Cloud เท่านั้น

ตั้งแต่เดือนตุลาคม 2025 (Tableau 2025.3) เมื่อกําหนดค่าและเปิดใช้งานการตั้งค่าความสามารถแล้ว คุณสามารถส่งการอ้างสิทธิ์แอตทริบิวต์ผู้ใช้ใน JSON Web Token (JWT) ที่ส่งโดยผู้ให้บริการข้อมูลประจําตัว (IdP) ไปยัง Tableau Cloud ในระหว่างการเข้าสู่ระบบ แอตทริบิวต์ผู้ใช้เหล่านี้สามารถใช้ร่วมกับฟังก์ชันแอตทริบิวต์ผู้ใช้ (`(USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) ของ Tableau เพื่อควบคุมและปรับแต่งเนื้อหาแบบไดนามิก Tableau จะตรวจสอบการอ้างสิทธิ์ จากนั้นจึงเปิดให้เข้าถึงเนื้อหา

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ปรับแต่งและควบคุมการเข้าถึงข้อมูลโดยใช้แอตทริบิวต์ผู้ใช้](https://help.tableau.com/current/online/th-th/openid_auth_server_config.htm#user_attributes)

**ตัวอย่าง JWT**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"region"                 : \["South", "South West"\]

## บทความอื่นๆ ในส่วนนี้