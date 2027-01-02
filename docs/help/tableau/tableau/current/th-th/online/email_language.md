---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f0e80c5809beaf761e3f632b8566dab5f8ae386eb3e6be35e3b94d9712738de
title: ตั้งค่าภาษาสำหรับอีเมลคำเชิญ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/email_language.md
canonical_url: https://help.tableau.com/current/online/th-th/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d2c788b42c0c0afdcf6b6624280194ecb200a0abd3f67fb193f9657523542c4
description: Set the default language for invitation emails.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตั้งค่าภาษาสำหรับอีเมลคำเชิญ

คุณสามารถตั้งค่าภาษาเริ่มต้นสำหรับอีเมลคำเชิญของไซต์ หรือที่เรียกว่าการแจ้งเตือนต้อนรับ ซึ่งส่งถึงผู้ใช้ใหม่เมื่อคุณเพิ่มผู้ใช้ลงในไซต์ Tableau Cloud หรือกลุ่มผู้ใช้ Tableau Cloud Manager (TCM) ตั้งค่าภาษาเดียวสำหรับการแจ้งเตือนอีเมลคำเชิญ หรือตั้งค่าภาษาตามผู้ใช้แต่ละรายผ่าน Tableau REST API หรือ TCM REST API

## วิธีที่ 1: กำหนดค่าภาษาเริ่มต้นระดับไซต์ (Tableau Cloud เท่านั้น)

การตั้งค่าภาษาของอีเมลระดับไซต์ทำให้การแจ้งเตือนอีเมลคำเชิญไปยังไซต์ทั้งหมดเป็นภาษาที่กำหนดไว้ การแจ้งเตือนอีเมลคำเชิญใหม่จะใช้ภาษาเริ่มต้นสำหรับผู้ใช้ที่ไม่ได้กำหนดค่าภาษาใดภาษาหนึ่งไว้ (ผู้ใช้ใหม่ทั้งหมด) หากไม่มีการตั้งค่าภาษาเริ่มต้น ระบบจะส่งการแจ้งเตือนอีเมลคำเชิญของผู้ใช้เป็นภาษาอังกฤษ (สหรัฐอเมริกา)

1. ลงชื่อเข้าใช้ [Tableau Cloud](https://online.tableau.com/) ในฐานะผู้ดูแลไซต์
2. จากบานหน้าต่างนำทางด้านซ้าย ให้ไปที่การตั้งค่า แล้วเลื่อนไปที่ภาษาของอีเมล
3. ในเมนูดรอปดาวน์ภาษา ให้เลือกภาษาที่คุณต้องการใช้สำหรับการแจ้งเตือนอีเมลคำเชิญของไซต์
4. คลิกบันทึก

## วิธีที่ 2: กำหนดค่าภาษาสำหรับผู้ใช้

วิธีการกำหนดค่าตามผู้ใช้แต่ละรายนี้ช่วยให้คุณกำหนดค่าภาษาสำหรับผู้ใช้แต่ละรายได้ เช่น สมาชิกของทีมระดับภูมิภาค หากไม่ได้ตั้งค่าภาษาไว้สำหรับผู้ใช้ ระบบจะส่งการแจ้งเตือนอีเมลคำเชิญของผู้ใช้เป็นภาษาอังกฤษ (สหรัฐอเมริกา)

### Tableau Cloud

ในฐานะผู้ดูแลไซต์ คุณสามารถใช้ Tableau REST API เพื่อตั้งค่าภาษาสำหรับผู้ใช้เฉพาะเจาะจงได้ ภาษาที่กำหนดค่าด้วยวิธีนี้จะแทนที่การตั้งค่าภาษาของอีเมลระดับไซต์สำหรับการแจ้งเตือนอีเมลคำเชิญของผู้ใช้รายนั้น

หากต้องการข้อมูลเพิ่มเติม โปรดดูวิธีการ[เพิ่มผู้ใช้ในไซต์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)หรือ[อัปเดตผู้ใช้](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_users_and_groups.htm#update_user)

### Tableau Cloud Manager (TCM)

ในฐานะผู้ดูแลระบบคลาวด์ คุณสามารถใช้ TCM REST API เพื่อตั้งค่าภาษาสำหรับผู้ใช้เฉพาะในกลุ่มผู้ใช้และไซต์ได้ การตั้งค่าภาษาสำหรับผู้ใช้ TCM (ผู้ดูแลระบบคลาวด์) จะกำหนดภาษาสำหรับการแจ้งเตือนอีเมลคำเชิญระดับกลุ่มผู้ใช้ การตั้งค่าภาษาสำหรับผู้ใช้ไซต์ยังกำหนดภาษาสำหรับการแจ้งเตือนอีเมลคำเชิญระดับไซต์และแทนที่ภาษาของอีเมลเริ่มต้นระดับไซต์ที่อาจตั้งค่าไว้ได้

หากต้องการข้อมูลเพิ่มเติม โปรดดูวิธี[เพิ่มผู้ใช้จากกลุ่มผู้ใช้](https://help.tableau.com/current/api/cloud-manager/th-th/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) และ[อัปเดตผู้ใช้จากกลุ่มผู้ใช้](https://help.tableau.com/current/api/cloud-manager/th-th/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole)