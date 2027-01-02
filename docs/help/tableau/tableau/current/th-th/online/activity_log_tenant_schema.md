---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3d8df994f4854ab24770d9109945eed223fdf51ef3c3899b1b7998337713238
title: การอ้างอิงประเภทเหตุการณ์ของกลุ่มผู้ใช้สำหรับบันทึกกิจกรรม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/th-th/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 444917267fb13fc6c30cbbd4a86e7e226f1729805436ad5a068becd95f742cd9
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอ้างอิงประเภทเหตุการณ์ของกลุ่มผู้ใช้สำหรับบันทึกกิจกรรม

หัวข้อนี้จะอธิบายประเภทเหตุการณ์ของกลุ่มผู้ใช้สำหรับบันทึกกิจกรรมและแอตทริบิวต์ หากต้องการข้อมูลเกี่ยวกับเหตุการณ์ของไซต์ โปรดดู[การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_schema.htm)

## รายละเอียดประเภทเหตุการณ์

เนื้อหาต่อไปนี้อธิบายเหตุการณ์ของกลุ่มผู้ใช้และแอตทริบิวต์ในบันทึกกิจกรรม ใช้รายการประเภทเหตุการณ์ที่เรียงตามตัวอักษรทางด้านขวา หรือ **Ctrl/cmd-f** เพื่อไปยังคีย์เวิร์ดที่คุณมีอยู่ในใจ

**หมายเหตุ:** การประทับเวลาของเหตุการณ์จะได้รับการบันทึกไว้ใน ISO 8601 UTC

## แอตทริบิวต์ทั่วไป

ตารางนี้ประกอบด้วยแอตทริบิวต์ทั่วไปสำหรับเหตุการณ์ของกลุ่มผู้ใช้สำหรับบันทึกกิจกรรมทั้งหมด สำหรับแอตทริบิวต์เฉพาะเหตุการณ์ ให้ตรวจสอบตารางเหตุการณ์แต่ละรายการในหัวข้อนี้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>eventId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำสำหรับเหตุการณ์</td></tr><tr><td>eventOutcome</td><td>สตริง</td><td>แสดงถึงผลลัพธ์สุดท้ายของการดำเนินการ ค่าที่เป็นไปได้:<ul><li><b>success:</b> ความพยายามดำเนินการเสร็จสมบูรณ์แล้ว</li><li><b>unauthorized:</b> ผู้ใช้เริ่มต้นไม่ได้รับอนุญาตให้ดำเนินการดังกล่าว</li><li><b>client_error:</b> การดำเนินการล้มเหลวเนื่องจากสาเหตุที่มาจากไคลเอ็นต์/ผู้เรียกใช้ ตัวอย่างเช่น พารามิเตอร์คำขอ API ที่ไม่ถูกต้อง การหมดเวลาการเชื่อมต่อไคลเอ็นต์ หรือการควบคุม</li><li><b>Internal_error:</b> การดำเนินการล้มเหลวเนื่องจากข้อผิดพลาดภายในที่ไม่คาดคิด</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>สตริง</td><td>ให้รายละเอียดเพิ่มเติมเกี่ยวกับผลลัพธ์ของเหตุการณ์</td></tr><tr><td>eventProcessedTime</td><td>สตริง</td><td>การประทับเวลาที่เหตุการณ์พร้อมใช้งานในบันทึกกิจกรรม หากต้องการดูการประทับเวลาที่เหตุการณ์เกิดขึ้น ให้ใช้แอตทริบิวต์ <code>eventTime</code></td></tr><tr><td>eventTime</td><td>สตริง</td><td>การประทับเวลาที่เหตุการณ์เกิดขึ้น</td></tr><tr><td>eventType</td><td>สตริง</td><td>ประเภทของเหตุการณ์</td></tr><tr><td>eventVersion</td><td>สตริง</td><td>เวอร์ชันสคีมาของเหตุการณ์</td></tr><tr><td>initiatingSessionId</td><td>สตริง</td><td>ID เซสชันของผู้ใช้ที่เริ่มการดำเนินการ</td></tr><tr><td>initiatingUrl</td><td>สตริง</td><td>URL ที่เชื่อมโยงกับคำขอที่เริ่มต้นการดำเนินการ เช่น URL ของปลายทาง REST API ที่เรียกใช้</td></tr><tr><td>initiatingUserAgent</td><td>สตริง</td><td>ส่วนหัว HTTP ของเอเจนต์ผู้ใช้ที่เชื่อมโยงกับคำขอที่เริ่มการดำเนินการ</td></tr><tr><td>initiatingUserDisplayName</td><td>สตริง</td><td>ชื่อที่แสดงของผู้ใช้ที่เริ่มการดำเนินการ</td></tr><tr><td>initiatingUserEmail</td><td>สตริง</td><td>ที่อยู่อีเมลของผู้ใช้ที่เริ่มการดำเนินการ</td></tr><tr><td>initiatingUserId</td><td>สตริง</td><td>ID ผู้ใช้ของผู้ใช้ที่เริ่มการดำเนินการ</td></tr><tr><td>initiatingUserIpAddress</td><td>สตริง</td><td>ที่อยู่ IP ของไคลเอ็นต์ระยะไกลของคำขอที่เริ่มการดำเนินการ ที่อยู่ IPv4 หรือ IPv6 ที่ถูกต้อง</td></tr><tr><td>initiatingUserRole</td><td>สตริง</td><td>ระดับบทบาทหรือสิทธิพิเศษที่อนุญาตให้ผู้ใช้เริ่มต้นดำเนินการ</td></tr><tr><td>podUri</td><td>สตริง</td><td>ตัวระบุทรัพยากรแบบเหมือนกัน (URI) ของพ็อดที่การดำเนินการเกิดขึ้น</td></tr><tr><td>siteId</td><td>สตริง</td><td>ID ของไซต์ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>siteName</td><td>สตริง</td><td>ชื่อไซต์ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>siteUri</td><td>สตริง</td><td>ตัวระบุทรัพยากรแบบเหมือนกัน (URI) ของไซต์ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>tenantId</td><td>สตริง</td><td>ID ของกลุ่มผู้ใช้ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>tenantName</td><td>สตริง</td><td>ชื่อกลุ่มผู้ใช้ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>tenantUri</td><td>สตริง</td><td>ตัวระบุทรัพยากรแบบเหมือนกัน (URI) ของกลุ่มผู้ใช้ที่การดำเนินการเกิดขึ้น</td></tr><tr><td>traceUuid</td><td>สตริง</td><td>UUID ที่สร้างขึ้นโดยอัตโนมัติเหมือนกันในทุกเหตุการณ์ในแบตช์ เช่น สิทธิ์หลายรายการเปลี่ยนแปลงโดยการดำเนินการของผู้ใช้คนเดียว</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

เหตุการณ์ `batch_revoke_personal_access_token` จะเกิดขึ้นเมื่อกลุ่มผู้ใช้ถูกระงับหรือลบ หรือผู้ใช้ถูกลบออก

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>patUserId</td><td>สตริง</td><td>ID ของผู้ใช้ที่ถูกเพิกถอน PAT ไม่รวมกรณีที่ PAT ถูกเพิกถอนสำหรับกลุ่มผู้ใช้ทั้งหมด</td></tr></tbody></table>

## batch\_revoke\_session

เหตุการณ์ `batch_revoke_sessions` จะเกิดขึ้นเมื่อมีการเพิกถอนเซสชันทั้งหมดที่เกี่ยวข้องกับกลุ่มผู้ใช้หรือผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>sessionUserId</td><td>สตริง</td><td>ID ของผู้ใช้ที่ถูกเพิกถอนเซสชัน ไม่รวมในกรณีที่มีการเพิกถอนเซสชันสำหรับกลุ่มผู้ใช้ทั้งหมด</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

เหตุการณ์ `create_or_update_oidc_config` จะเกิดขึ้นเมื่อมีการเปลี่ยนแปลงการกำหนดค่า OIDC

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>isSecretUpdated</td><td>bool</td><td>ระบุว่าข้อมูลลับได้รับการอัปเดตหรือไม่ ค่าข้อมูลลับที่แท้จริงไม่ได้รับการบันทึก แอตทริบิวต์นี้ช่วยให้ผู้ดูแลติดตามการเปลี่ยนแปลงในองค์กรของตนได้ เช่น การเปลี่ยนแปลงที่ส่งผลกระทบต่อฟังก์ชันการทำงานของระบบ หรือการเปลี่ยนแปลงที่รับประกันว่าการหมุนเวียนข้อมูลลับตามกำหนดการจะดำเนินไปอย่างถูกต้อง</td></tr><tr><td>newSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า OIDC ใหม่</td></tr><tr><td>oldSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า OIDC ก่อนหน้า</td></tr><tr><td>resourceId</td><td>สตริง</td><td>ID ทรัพยากรของการกำหนดค่า OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

เหตุการณ์ `create_or_update_saml_config` จะเกิดขึ้นเมื่อมีการเปลี่ยนแปลงการกำหนดค่า SAML

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า SAML ใหม่</td></tr><tr><td>oldSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า SAML ก่อนหน้า</td></tr><tr><td>resourceId</td><td>สตริง</td><td>ID ทรัพยากรของการกำหนดค่า SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

เหตุการณ์ `create_or_update_uat_configuration` นี้จะเกิดขึ้นเมื่อมีการเปลี่ยนแปลงการกำหนดค่าโทเค็นเว็บ JSON (JWT) สำหรับโทเค็นการเข้าถึงแบบรวม (UAT) เหตุการณ์นี้ใช้เพื่อติดตามการเปลี่ยนแปลงสำหรับการปฏิบัติตามข้อกำหนดด้านความปลอดภัยและการแก้ไขปัญหา

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>configId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำกัน (UUID) ของการกำหนดค่า UAT JWT</td></tr><tr><td>isSecretUpdated</td><td>bool</td><td>ระบุว่าข้อมูลลับได้รับการอัปเดตหรือไม่ ค่าข้อมูลลับที่แท้จริงไม่ได้รับการบันทึก แอตทริบิวต์นี้ช่วยให้ผู้ดูแลติดตามการเปลี่ยนแปลงของค่าคีย์สาธารณะหรือค่า jwks_uri ได้</td></tr><tr><td>ผู้ออก</td><td>สตริง</td><td>ค่าการอ้างสิทธิ์ของผู้ออก JWT ใช้เพื่อระบุ IdP ที่ได้รับผลกระทบจากการเปลี่ยนแปลงการกำหนดค่า</td></tr><tr><td>newSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า UAT JWT ใหม่ ระบบจะแปลงค่าเป็นอนุกรม JSON และไม่รวมคีย์ที่ละเอียดอ่อน เช่น publicKey และ publicKeyActive</td></tr><tr><td>oldSettingsValue</td><td>สตริง</td><td>การตั้งค่าการกำหนดค่า UAT JWT ก่อนหน้า ระบบจะแปลงค่าเป็นอนุกรม JSON และไม่รวมคีย์ที่ละเอียดอ่อน เช่น publicKey และ publicKeyActive</td></tr></tbody></table>

## create\_personal\_access\_token

เหตุการณ์ `create_personal_access_token` จะเกิดขึ้นเมื่อสร้างโทเค็นการเข้าถึงส่วนบุคคล (PAT)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>expiresAt</td><td>สตริง</td><td>การประทับเวลาเมื่อ PAT หมดอายุ ไม่รวมกรณีที่ความพยายามสร้างล้มเหลว</td></tr><tr><td>tokenId</td><td>สตริง</td><td>ID ของ PAT ที่สร้างขึ้น ไม่รวมกรณีที่ความพยายามสร้างล้มเหลว</td></tr><tr><td>tokenName</td><td>สตริง</td><td>ชื่อของ PAT</td></tr></tbody></table>

## create\_private\_connection

เหตุการณ์ `create_private_connection` จะเกิดขึ้นเมื่อมีการสร้างการเชื่อมต่อส่วนตัว

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>คำอธิบาย</td><td>สตริง</td><td>คำอธิบายการเชื่อมต่อส่วนตัว</td></tr><tr><td>endpointServiceName</td><td>สตริง</td><td>ชื่อบริการปลายทาง AWS ของการเชื่อมต่อส่วนตัว</td></tr><tr><td>name</td><td>สตริง</td><td>ชื่อการเชื่อมต่อส่วนตัว</td></tr><tr><td>privateConnectionId</td><td>สตริง</td><td>ID ของการเชื่อมต่อส่วนตัวที่สร้างขึ้น</td></tr><tr><td>region</td><td>สตริง</td><td>ภูมิภาค AWS ที่สร้างการเชื่อมต่อส่วนตัว</td></tr></tbody></table>

## create\_site

เหตุการณ์ `create_site` จะเกิดขึ้นเมื่อมีการสร้างไซต์ในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## create\_tenant

เหตุการณ์ `create_tenant` จะเกิดขึ้นเมื่อมีการสร้างกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## create\_user

เหตุการณ์ `create_user` จะเกิดขึ้นเมื่อมีการสร้างผู้ใช้ใหม่ในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>อีเมล</td><td>สตริง</td><td>อีเมลของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>language</td><td>สตริง</td><td>รหัสภาษาของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>ตำแหน่งที่ตั้ง</td><td>สตริง</td><td>รหัสตำแหน่งที่ตั้งของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>userId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำกันของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>userName</td><td>สตริง</td><td>ชื่อผู้ใช้ของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr></tbody></table>

## create\_uat\_revocation

เหตุการณ์ `create_uat_revocation` จะเกิดขึ้นเมื่อมีการเพิ่ม โทเค็นเว็บ JSON (JWT) ลงในรายการที่บล็อก เหตุการณ์นี้ใช้เพื่อติดตามการเปลี่ยนแปลงสำหรับการปฏิบัติตามข้อกำหนดด้านความปลอดภัยและควบคุมการเข้าถึง

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>revokedJwtRecords</td><td>สตริง</td><td>เพิ่ม JSON อาร์เรย์ของระเบียน JWT ลงในรายการที่บล็อก แต่ละระเบียนประกอบด้วย ‘jti’ (JWT ID) และ ‘exp’ (การประทับเวลาการหมดอายุในหน่วยวินาทีแบบ Unix epoch)</td></tr></tbody></table>

## delete\_oidc\_config

เหตุการณ์ `delete_oidc_config` จะเกิดขึ้นเมื่อมีการลบการกำหนดค่า OIDC

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>idpConfigurationId</td><td>สตริง</td><td>ID ของการกำหนดค่า IdP</td></tr><tr><td>idpConfigurationName</td><td>สตริง</td><td>ชื่อของการกำหนดค่า IdP</td></tr><tr><td>resourceId</td><td>สตริง</td><td>ID ทรัพยากรของการกำหนดค่า OIDC</td></tr></tbody></table>

## delete\_private\_connection

เหตุการณ์ `delete_private_connection` จะเกิดขึ้นเมื่อมีการลบการเชื่อมต่อส่วนตัวในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>privateConnectionId</td><td>สตริง</td><td>ID ของการเชื่อมต่อส่วนตัวที่ลบ</td></tr></tbody></table>

## delete\_saml\_config

เหตุการณ์ `delete_saml_config` จะเกิดขึ้นเมื่อมีการลบการกำหนดค่า SAML

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>idpConfigurationId</td><td>สตริง</td><td>ID ของการกำหนดค่า IdP</td></tr><tr><td>idpConfigurationName</td><td>สตริง</td><td>ชื่อของการกำหนดค่า IdP</td></tr><tr><td>resourceId</td><td>สตริง</td><td>ID ทรัพยากรของการกำหนดค่า SAML</td></tr></tbody></table>

## delete\_site

เหตุการณ์ `delete_site` จะเกิดขึ้นเมื่อมีการลบไซต์ในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## delete\_tenant

เหตุการณ์ `delete_tenant` จะเกิดขึ้นเมื่อมีการลบกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## delete\_user

เหตุการณ์ `delete_user` จะเกิดขึ้นเมื่อมีการลบผู้ใช้ออกจากกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>อีเมล</td><td>สตริง</td><td>อีเมลของผู้ใช้ที่ถูกลบ</td></tr><tr><td>userId</td><td>สตริง</td><td>ID ของผู้ใช้ที่ถูกลบ</td></tr><tr><td>userName</td><td>สตริง</td><td>ชื่อผู้ใช้ของผู้ใช้ที่ถูกลบ</td></tr></tbody></table>

## delete\_uat\_configuration

เหตุการณ์ `delete_uat_configuration` จะเกิดขึ้นเมื่อมีการลบการกำหนดค่าโทเค็นเว็บ JSON (JWT) สำหรับผู้ให้บริการข้อมูลประจำตัว (IdP) เหตุการณ์นี้ใช้เพื่อติดตามการเปลี่ยนแปลงสำหรับการปฏิบัติตามข้อกำหนดด้านความปลอดภัยและควบคุมการตรวจสอบ

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>configId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำกัน (UUID) ของการกำหนดค่า UAT JWT ที่ถูกลบ</td></tr><tr><td>ผู้ออก</td><td>สตริง</td><td>ค่าการเรียกร้องของผู้ออก JWT ของการกำหนดค่าที่ถูกลบ ใช้เพื่อระบุ IdP ที่ได้รับผลกระทบ</td></tr></tbody></table>

## delete\_uat\_revocation

เหตุการณ์ `delete_uat_revocation` จะเกิดขึ้นเมื่อมีการลบโทเค็นเว็บ JSON (JWT) ออกจากรายการที่บล็อก

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>jti</td><td>สตริง</td><td>ลบ ID JWT ออกจากรายการที่บล็อกแล้ว</td></tr></tbody></table>

## get\_sites

เหตุการณ์ `get_sites` จะเกิดขึ้นเมื่อมีการร้องขอรายชื่อไซต์ภายใต้กลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## get\_users

เหตุการณ์ `get_user` จะเกิดขึ้นเมื่อมีการร้องขอรายชื่อผู้ใช้ภายในกลุ่มผู้ใช้หรือไซต์

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## jwt\_login

เหตุการณ์ `jwt_login` เกิดขึ้นเมื่อเข้าสู่ระบบ Tableau Cloud Manager (TCM) โดยใช้โทเค็นเว็บ JSON (JWT)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>jti</td><td>สตริง</td><td>การอ้างสิทธิ์ JWT ID ใช้เพื่อติดตามโทเค็นเมื่อเข้าสู่ระบบ TCM</td></tr><tr><td>jwtType</td><td>สตริง</td><td>ประเภทของ JWT ที่ใช้สำหรับคำขอเข้าสู่ระบบ</td></tr><tr><td>newSessionId</td><td>สตริง</td><td>ID ของเซสชันที่สร้างโดยคำขอเข้าสู่ระบบ แอตทริบิวต์นี้ไม่รวมอยู่ในการดำเนินการเข้าสู่ระบบที่ล้มเหลว</td></tr></tbody></table>

## list\_personal\_access\_tokens

เหตุการณ์ `list_personal_access_tokens` จะเกิดขึ้นเมื่อมีการร้องขอโทเค็นการเข้าถึงส่วนบุคคล (PAT) ที่ถูกต้องทั้งหมดใน Tableau Cloud Manager (TCM)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## merge\_tenant

เหตุการณ์ `merge_tenant` จะเกิดขึ้นเมื่อกลุ่มผู้ใช้ Tableau Cloud Manager ผสานเข้ากับกลุ่มผู้ใช้อื่น การรวมนี้ช่วยให้ผู้ดูแลระบบคลาวด์สามารถจัดการไซต์ทั้งหมดภายใต้กลุ่มผู้ใช้เดียวและได้รับประโยชน์จากการกำกับดูแลแบบผสาน

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>sourceTenantId</td><td>สตริง</td><td>ID ของกลุ่มผู้ใช้ต้นทางในการดำเนินการผสาน</td></tr><tr><td>sourceTenantName</td><td>สตริง</td><td>ชื่อของกลุ่มผู้ใช้ต้นทางในการดำเนินการผสาน</td></tr><tr><td>sourceTenantUri</td><td>สตริง</td><td>ตัวระบุทรัพยากรแบบเหมือนกัน (URI) ของกลุ่มผู้ใช้ต้นทางในการดำเนินการผสาน</td></tr></tbody></table>

## migrate\_site

เหตุการณ์ `migrate_site` จะเกิดขึ้นเมื่อมีการย้ายไซต์ไปยังกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## personal\_access\_token\_login

เหตุการณ์ `personal_access_token_login` จะเกิดขึ้นเมื่อมีการใช้โทเค็นการเข้าถึงส่วนบุคคล (PAT) เพื่อเข้าสู่ระบบ Tableau Cloud Manager

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newSessionId</td><td>สตริง</td><td>ID ของเซสชันที่สร้างโดยคำขอเข้าสู่ระบบนี้ ไม่รวมกรณีที่การเข้าสู่ระบบล้มเหลว</td></tr><tr><td>tokenId</td><td>สตริง</td><td>ID ของ PAT ที่ใช้ในการเข้าระบบ</td></tr><tr><td>tokenName</td><td>สตริง</td><td>ชื่อของ PAT</td></tr></tbody></table>

## reactivate\_site

เหตุการณ์ `reactivate_site` จะเกิดขึ้นเมื่อมีการเปิดใช้งานไซต์ในกลุ่มผู้ใช้อีกครั้ง

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## revoke\_personal\_access\_token

เหตุการณ์ `revoke_personal_access_token` จะเกิดขึ้นเมื่อมีการเพิกถอนโทเค็นการเข้าถึงส่วนบุคคล (PAT) ใน Tableau Cloud Manager

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>tokenId</td><td>สตริง</td><td>ID ของ PAT ที่เพิกถอน</td></tr><tr><td>tokenName</td><td>สตริง</td><td>ชื่อของ PAT</td></tr></tbody></table>

## revoke\_session

เหตุการณ์ `revoke_session` จะเกิดขึ้นเมื่อผู้ใช้ออกจากระบบเนื่องจากเซสชันถูกเพิกถอน เช่น ผู้ใช้ออกจากระบบโดยชัดเจนหรือเซสชันหมดอายุ

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td colspan="3">เหตุการณ์นี้ใช้เฉพาะแอตทริบิวต์ทั่วไปเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน<a href="#common-attributes">แอตทริบิวต์ทั่วไป</a>ในหัวข้อนี้</td></tr></tbody></table>

## site\_capacity\_change

เหตุการณ์ `site_capacity_change` เกิดขึ้นเมื่อมีการเปลี่ยนแปลงการจัดสรรความจุสำหรับไซต์เฉพาะ แต่ละเหตุการณ์จะปรับใช้กับความจุประเภทเดียว การเปลี่ยนความจุหลายรายการจะสร้างเหตุการณ์แยกต่างหากสำหรับแต่ละรายการ

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>capacityName</td><td>สตริง</td><td>ชื่อ Canonical ของประเภทความจุที่มีการเปลี่ยนแปลง</td></tr><tr><td>newCapacityAmount</td><td>จำนวนเต็ม</td><td>จำนวนความจุใหม่ที่จัดสรรให้กับไซต์</td></tr><tr><td>oldCapacityAmount</td><td>จำนวนเต็ม</td><td>จำนวนความจุก่อนหน้าที่จัดสรรให้กับไซต์</td></tr></tbody></table>

## site\_capacity\_default\_change

เหตุการณ์ `site_capacity_default_change` จะเกิดขึ้นเมื่อมีการเปลี่ยนแปลงการจัดสรรความจุของไซต์เริ่มต้นที่ระดับกลุ่มผู้ใช้ ค่าเริ่มต้นจะนำไปใช้กับไซต์ใหม่ที่เพิ่มไปยังกลุ่มผู้ใช้และจะไม่เปลี่ยนแปลงไซต์ที่มีอยู่ เนื่องจากการเปลี่ยนแปลงจะตั้งค่าเริ่มต้นของกลุ่มผู้ใช้แทนที่จะแก้ไขไซต์เฉพาะ `siteId`, `siteName` และ `siteUri` แอตทริบิวต์เป็นค่า null

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>capacityName</td><td>สตริง</td><td>ชื่อ Canonical ของประเภทความจุที่มีการเปลี่ยนแปลง</td></tr><tr><td>newCapacityAmount</td><td>จำนวนเต็ม</td><td>จำนวนความจุเริ่มต้นใหม่</td></tr><tr><td>oldCapacityAmount</td><td>จำนวนเต็ม</td><td>จำนวนความจุเริ่มต้นก่อนหน้า</td></tr></tbody></table>

## site\_limits\_change

เหตุการณ์ `site_limits_change` จะเกิดขึ้นเมื่อมีการเปลี่ยนแปลงขีดจำกัดความจุใบอนุญาตระดับไซต์สำหรับบทบาทในไซต์ (Creator, Explorer หรือ Viewer)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newCreatorCapacity</td><td>integer</td><td>ค่าใหม่สำหรับขีดจำกัดบทบาทในไซต์ของ Creator ไม่รวมกรณีที่ขีดจำกัดใหม่เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Creator ใหม่ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>newExplorerCapacity</td><td>integer</td><td>ค่าใหม่สำหรับขีดจำกัดบทบาทในไซต์ของ Explorer ไม่รวมกรณีที่ขีดจำกัดใหม่เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Explorer ใหม่ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>newViewerCapacity</td><td>integer</td><td>ค่าใหม่สำหรับขีดจำกัดบทบาทในไซต์ของ Viewer ไม่รวมกรณีที่ขีดจำกัดใหม่เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Viewer ใหม่ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldCreatorCapacity</td><td>integer</td><td>ค่าก่อนหน้าสำหรับขีดจำกัดบทบาทในไซต์ผู้สร้างของ Creator ไม่รวมในกรณีที่ขีดจำกัดก่อนหน้านี้เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Creator ก่อนหน้านี้ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldExplorerCapacity</td><td>integer</td><td>ค่าก่อนหน้าสำหรับขีดจำกัดบทบาทในไซต์ของ Explorer ไม่รวมในกรณีที่ขีดจำกัดก่อนหน้านี้เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Explorer ก่อนหน้านี้ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldViewerCapacity</td><td>integer</td><td>ค่าก่อนหน้าสำหรับการจำกัดขีดจำกัดบทบาทในไซต์ของ Viewer ไม่รวมในกรณีที่ขีดจำกัดก่อนหน้านี้เป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>ขีดจำกัดของ Viewer ก่อนหน้านี้ได้รับการตั้งค่าเป็นขีดจำกัดระบบคลาวด์เริ่มต้น</td></tr></tbody></table>

## suspend\_site

เหตุการณ์ `suspend_site` จะเกิดขึ้นเมื่อมีการระงับไซต์ในกลุ่มผู้ใช้อีกครั้ง

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>suspensionSource</td><td>สตริง</td><td>แหล่งที่มาของการระงับไซต์</td></tr></tbody></table>

## tcm\_activity\_log\_access

เหตุการณ์ `tcm_activity_log_access` จะเกิดขึ้นเมื่อมีการเข้าถึงข้อมูลบันทึกกิจกรรม Tableau Cloud Manager (TCM)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>eventProcessedTimeEnd</td><td>สตริง</td><td>เวลาสิ้นสุด (ตามวันที่ประมวลผลเหตุการณ์) ของข้อมูลที่เข้าถึง หากไม่ได้รวมไว้ ให้ถือว่ามีการเข้าถึงข้อมูลที่มีอยู่ทั้งหมดแล้ว</td></tr><tr><td>eventProcessedTimeStart</td><td>สตริง</td><td>เวลาเริ่มต้น (ตามวันที่ประมวลผลเหตุการณ์) ของข้อมูลที่เข้าถึง หากไม่ได้รวมไว้ ให้ถือว่ามีการเข้าถึงข้อมูลที่มีอยู่ทั้งหมดแล้ว</td></tr><tr><td>eventTypeAccessed</td><td>สตริง</td><td>ประเภทของเหตุการณ์ที่เข้าถึง หากไม่ได้รวมไว้ ให้ถือว่ามีการเข้าถึงข้อมูลที่มีอยู่ทั้งหมดแล้ว</td></tr></tbody></table>

## track\_private\_connection\_usage

เหตุการณ์ `track_private_connection_usage` จะตรวจสอบการใช้การเชื่อมต่อส่วนตัวในกลุ่มผู้ใช้ โดยจะบันทึกข้อมูลทุกชั่วโมง

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>endpointId</td><td>สตริง</td><td>ID ปลายทางระบบคลาวด์ส่วนตัวแบบเสมือน (VPC) ของการเชื่อมต่อส่วนตัว</td></tr><tr><td>endpointServiceName</td><td>สตริง</td><td>ชื่อบริการปลายทาง AWS ของการเชื่อมต่อส่วนตัว</td></tr><tr><td>endpointServiceRegion</td><td>สตริง</td><td>ภูมิภาคของบริการปลายทาง AWS ของการเชื่อมต่อส่วนตัว</td></tr><tr><td>usageQuantity</td><td>long</td><td>ปริมาณข้อมูลที่ถ่ายโอนผ่านการเชื่อมต่อส่วนตัวในหน่วยไบต์ ค่านี้เป็นปริมาณการใช้งานในระยะเวลาหนึ่งชั่วโมงก่อนรายการบันทึก</td></tr></tbody></table>

## update\_personal\_access\_token

เหตุการณ์ `update_personal_access_token` จะเกิดขึ้นเมื่อมีการอัปเดตโทเค็นการเข้าถึงส่วนบุคคล (PAT)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>expiresAt</td><td>สตริง</td><td>การประทับเวลาเมื่อ PAT หมดอายุ</td></tr><tr><td>tokenId</td><td>สตริง</td><td>ID ของ PAT ที่สร้างขึ้น ไม่รวมกรณีที่ความพยายามสร้างล้มเหลว</td></tr><tr><td>tokenName</td><td>สตริง</td><td>ชื่อของ PAT</td></tr></tbody></table>

## update\_private\_connection

เหตุการณ์ `update_private_connection` จะเกิดขึ้นเมื่อมีการอัปเดตการเชื่อมต่อส่วนตัวในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newDescription</td><td>สตริง</td><td>คำอธิบายใหม่ของการเชื่อมต่อส่วนตัว</td></tr><tr><td>newSiteIds</td><td>สตริง</td><td>รายการที่คั่นด้วยจุลภาคของ ID ไซต์การเชื่อมต่อส่วนตัวใหม่</td></tr><tr><td>oldDescription</td><td>สตริง</td><td>คำอธิบายก่อนหน้าของการเชื่อมต่อส่วนตัว</td></tr><tr><td>oldSiteIds</td><td>สตริง</td><td>รายการที่คั่นด้วยจุลภาคของ ID ไซต์การเชื่อมต่อส่วนตัวก่อนหน้า</td></tr><tr><td>privateConnectionId</td><td>สตริง</td><td>ID ของการเชื่อมต่อส่วนตัวที่อัปเดต</td></tr></tbody></table>

## update\_session

เหตุการณ์ `update_session` จะเกิดขึ้นเมื่อมีการอัปเดตเวลาหมดอายุของเซสชัน

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>expiresAt</td><td>สตริง</td><td>เวลาหมดอายุใหม่ของเซสชัน</td></tr></tbody></table>

## update\_tenant

เหตุการณ์ `update_tenant` จะเกิดขึ้นเมื่อมีการอัปเดตชื่อหรือสถานะของกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newStatus</td><td>สตริง</td><td>สถานะกลุ่มผู้ใช้หลังการอัปเดต</td></tr><tr><td>newTenantName</td><td>สตริง</td><td>ชื่อกลุ่มผู้ใช้หลังการอัปเดต</td></tr><tr><td>newTenantOrg62Id</td><td>สตริง</td><td>ID กลุ่มผู้ใช้ Org62 หลังการอัปเดต</td></tr><tr><td>newTenantUri</td><td>สตริง</td><td>ตัวระบุทรัพยากรแบบเหมือนกัน (URI) ของกลุ่มผู้ใช้หลังการอัปเดต</td></tr><tr><td>oldStatus</td><td>สตริง</td><td>สถานะกลุ่มผู้ใช้ก่อนการอัปเดต</td></tr><tr><td>oldTenantOrg62Id</td><td>สตริง</td><td>ID กลุ่มผู้ใช้ Org62 ก่อนการอัปเดต</td></tr></tbody></table>

## update\_user

เหตุการณ์ `update_user` จะเกิดขึ้นเมื่อมีการอัปเดตผู้ใช้ที่มีอยู่ในกลุ่มผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>newEmail</td><td>สตริง</td><td>อีเมลใหม่ของผู้ใช้</td></tr><tr><td>newLanguage</td><td>สตริง</td><td>รหัสภาษาใหม่ของผู้ใช้</td></tr><tr><td>newLocale</td><td>สตริง</td><td>รหัสตำแหน่งที่ตั้งใหม่ของผู้ใช้</td></tr><tr><td>oldEmail</td><td>สตริง</td><td>อีเมลก่อนหน้าของผู้ใช้</td></tr><tr><td>oldLanguage</td><td>สตริง</td><td>รหัสภาษาก่อนหน้าของผู้ใช้</td></tr><tr><td>oldLocale</td><td>สตริง</td><td>รหัสตำแหน่งที่ตั้งก่อนหน้าของผู้ใช้</td></tr><tr><td>userId</td><td>สตริง</td><td>ID ที่ไม่ซ้ำกันของผู้ใช้ที่เพิ่ม</td></tr><tr><td>userName</td><td>สตริง</td><td>ชื่อผู้ใช้ของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr></tbody></table>

## update\_user\_site\_role

เหตุการณ์ `update_user_site_role` จะเกิดขึ้นเมื่อมีการอัปเดตการเข้าถึงไซต์ของผู้ใช้ ไม่ว่าจะเป็นการเพิ่ม เปลี่ยนแปลง หรือลบบทบาทในไซต์ของผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>อีเมล</td><td>สตริง</td><td>อีเมลของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>newIdp</td><td>สตริง</td><td>วิธีการตรวจสอบสิทธิ์ใหม่ได้รับมอบหมายให้กับผู้ใช้ไซต์ หรือเป็นค่า null หากผู้ใช้กำลังถูกลบออกจากไซต์</td></tr><tr><td>newRole</td><td>สตริง</td><td>บทบาทใหม่ของผู้ใช้ในไซต์หรือเป็นค่า null หากผู้ใช้กำลังถูกลบออกจากไซต์</td></tr><tr><td>oldIdp</td><td>สตริง</td><td>วิธีการตรวจสอบสิทธิ์ก่อนหน้าที่ได้รับมอบหมายให้กับผู้ใช้ไซต์หรือเป็นค่า null หากผู้ใช้ไม่เคยมีบทบาทในไซต์มาก่อน</td></tr><tr><td>oldRole</td><td>สตริง</td><td>บทบาทก่อนหน้าของผู้ใช้ในไซต์หรือเป็นค่า null หากผู้ใช้ไม่เคยมีบทบาทในไซต์มาก่อน</td></tr><tr><td>userId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำกันของผู้ใช้</td></tr><tr><td>userName</td><td>สตริง</td><td>ชื่อผู้ใช้ของผู้ใช้ที่เพิ่มลงในไซต์</td></tr></tbody></table>

## update\_user\_tenant\_role

เหตุการณ์ `update_user_tenant_role` จะเกิดขึ้นเมื่อมีการอัปเดตการเข้าถึงของกลุ่มผู้ใช้โดยการเพิ่ม เปลี่ยนแปลง หรือลบบทบาทผู้ดูแลระบบคลาวด์

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>อีเมล</td><td>สตริง</td><td>อีเมลของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr><tr><td>newIdp</td><td>สตริง</td><td>วิธีการตรวจสอบสิทธิ์ใหม่ที่กำหนดให้กับผู้ใช้กลุ่มผู้ใช้ หรือเป็นค่า null หากผู้ใช้กำลังถูกลบออกจากกลุ่มผู้ใช้</td></tr><tr><td>newRole</td><td>สตริง</td><td>บทบาทใหม่ของผู้ใช้ในกลุ่มผู้ใช้หรือเป็นค่า null หากผู้ใช้กำลังถูกลบออกจากกลุ่มผู้ใช้</td></tr><tr><td>oldIdp</td><td>สตริง</td><td>วิธีการตรวจสอบสิทธิ์ก่อนหน้าที่ได้รับมอบหมายให้กับผู้ใช้กลุ่มผู้ใช้ หรือเป็นค่า null หากผู้ใช้ไม่เคยมีบทบาทในกลุ่มผู้ใช้มาก่อน</td></tr><tr><td>oldRole</td><td>สตริง</td><td>บทบาทก่อนหน้าของผู้ใช้ในกลุ่มผู้ใช้หรือเป็นค่า null หากผู้ใช้ไม่เคยมีบทบาทในกลุ่มผู้ใช้มาก่อน</td></tr><tr><td>userId</td><td>สตริง</td><td>ตัวระบุที่ไม่ซ้ำกันของผู้ใช้</td></tr><tr><td>userName</td><td>สตริง</td><td>ชื่อผู้ใช้ของผู้ใช้ที่เพิ่มลงในกลุ่มผู้ใช้</td></tr></tbody></table>

## user\_login\_create\_session

เหตุการณ์ `user_login_create_session` จะเกิดขึ้นเมื่อผู้ใช้เข้าสู่ระบบ Tableau Cloud Manager (TCM) ผ่านหน้าเข้าสู่ระบบหรือการเข้าสู่ระบบแบบโต้ตอบอื่น

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>expiresAt</td><td>สตริง</td><td>การประทับเวลาเมื่อเซสชันหมดอายุ ไม่รวมกรณีที่ความพยายามสร้างล้มเหลว</td></tr><tr><td>idpId</td><td>สตริง</td><td>ID ของ IdP ที่ระบุวิธีการตรวจสอบสิทธิ์ผู้ใช้</td></tr><tr><td>idpName</td><td>สตริง</td><td>ชื่อของ IdP ที่ระบุวิธีการตรวจสอบสิทธิ์ผู้ใช้</td></tr><tr><td>newSessionId</td><td>สตริง</td><td>ID ใหม่ของคีย์เซสชัน ไม่รวมกรณีที่ความพยายามสร้างล้มเหลว</td></tr></tbody></table>

## validate\_uat\_jwt

เหตุการณ์ `validate_uat_jwt` นี้จะเกิดขึ้นเมื่อตรวจสอบความถูกต้องของโทเค็นเว็บ JSON (JWT)

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>configId</td><td>สตริง</td><td>ID การกำหนดค่า JWT ที่ใช้สำหรับการตรวจสอบความถูกต้อง</td></tr><tr><td>jti</td><td>สตริง</td><td>การอ้างสิทธิ์ JWT ID ใช้เพื่อติดตามโทเค็นเมื่อเข้าสู่ระบบ</td></tr><tr><td>jwtIssuer</td><td>สตริง</td><td>การอ้างสิทธิ์ของผู้ออก (iss) JWT</td></tr><tr><td>resourceId</td><td>สตริง</td><td>ID ของทรัพยากรที่ส่งไปยังปลายทางการตรวจสอบความถูกต้อง tenantId หรือ siteId</td></tr><tr><td>การกำหนดขอบเขต</td><td>สตริง</td><td>การอ้างสิทธิ์ขอบเขตของ JWT ที่ใช้สำหรับการให้สิทธิ์</td></tr><tr><td>tokenExpirationTime</td><td>สตริง</td><td>ค่าการอ้างสิทธิ์เวลาหมดอายุ (exp) ของ JWT</td></tr><tr><td>ชื่อผู้ใช้</td><td>สตริง</td><td>ชื่อผู้ใช้รวมอยู่ใน JWT</td></tr></tbody></table>