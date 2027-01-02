---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd63c304eaafe69e045c3a97421e8d80a9592e4bb8889d736fbc4b3873ab9629
title: การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 427ae5e6f62e7b80e63d8a399b8b9e92b65c4d89fc9c93d9ed307f4bdb2ff987
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม

หัวข้อนี้จะอธิบายประเภทเหตุการณ์สำหรับบันทึกกิจกรรมและแอตทริบิวต์

## รายละเอียดประเภทเหตุการณ์

เนื้อหาต่อไปนี้อธิบายเหตุการณ์ของไซต์แต่ละประเภทในบันทึกกิจกรรมใช้รายการประเภทเหตุการณ์ที่เรียงตามตัวอักษรทางด้านขวา หรือ **Ctrl/cmd-f** เพื่อไปยังคีย์เวิร์ดที่คุณมีอยู่ในใจ

**หมายเหตุ:** การประทับเวลาของเหตุการณ์จะได้รับการบันทึกไว้ใน ISO 8601 UTC

## แอตทริบิวต์ทั่วไป

ตารางนี้ประกอบด้วยแอตทริบิวต์ทั่วไปสำหรับเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรมทั้งหมดสำหรับแอตทริบิวต์เฉพาะเหตุการณ์ ให้ตรวจสอบตารางเหตุการณ์แต่ละรายการในหัวข้อนี้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>actorUserId</td><td>จำนวนเต็ม</td><td>ID ของผู้ใช้ที่ดำเนินการเริ่มต้นเหตุการณ์</td></tr><tr><td>actorUserLuid</td><td>สตริง</td><td>LUID ของผู้ใช้ที่ดำเนินการเริ่มต้นเหตุการณ์</td></tr><tr><td>eventOutcome</td><td>สตริง</td><td>แสดงถึงผลลัพธ์สุดท้ายของการดำเนินการค่าที่เป็นไปได้:<ul><li><b>success:</b> ความพยายามดำเนินการเสร็จสมบูรณ์แล้ว</li><li><b>unauthorized:</b> ผู้ใช้เริ่มต้นไม่ได้รับอนุญาตให้ดำเนินการดังกล่าว</li><li><b>client_error:</b> การดำเนินการล้มเหลวเนื่องจากสาเหตุที่มาจากไคลเอ็นต์/ผู้เรียกใช้ตัวอย่างเช่น พารามิเตอร์คำขอ API ที่ไม่ถูกต้อง การหมดเวลาการเชื่อมต่อไคลเอ็นต์ หรือการควบคุม</li><li><b>Internal_error:</b> การดำเนินการล้มเหลวเนื่องจากข้อผิดพลาดภายในที่ไม่คาดคิด</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>สตริง</td><td>ให้รายละเอียดเพิ่มเติมเกี่ยวกับผลลัพธ์ของเหตุการณ์</td></tr><tr><td>eventProcessedTime</td><td>สตริง</td><td>การประทับเวลาที่เหตุการณ์พร้อมใช้งานในบันทึกกิจกรรมแอตทริบิวต์นี้ใช้กับเหตุการณ์ที่เขียนขึ้นหลังจากการย้ายไปยัง Hyperforce ในเดือนมีนาคม 2026หากต้องการดูการประทับเวลาที่เหตุการณ์เกิดขึ้น ให้ใช้แอตทริบิวต์ <code>eventTime</code></td></tr><tr><td>eventTime</td><td>สตริง</td><td>การประทับเวลาที่เหตุการณ์เกิดขึ้น</td></tr><tr><td>initiatingUserId</td><td>จำนวนเต็ม</td><td>ID ของผู้ใช้ที่เริ่มต้นค่านี้มักจะเหมือนกับ <code>actorUserId</code> และจะแตกต่างกันไปสำหรับการตรวจสอบสิทธิ์ที่ได้รับมอบมายเท่านั้น เช่น ทิกเก็ตที่เชื่อถือได้หรือการเลียนแบบในระหว่างการเลียนแบบ จะเป็น ID ของผู้ใช้ที่เป็นผู้ดูแลที่เริ่มเซสชันเมื่อเซสชันไม่มีผู้ใช้ที่เริ่มต้น หรือไม่มีเซสชัน <code>initiatingUserId</code> จะใช้ค่าของ <code>actorUserId</code></td></tr><tr><td>initiatingUserLuid</td><td>สตริง</td><td>LUID ของผู้ใช้ที่เริ่มต้นสำหรับการแอบอ้างเป็นบุคคลอื่น จะเป็น LUID ของผู้ใช้ที่เป็นผู้ดูแลที่เริ่มการแอบอ้างเป็นบุคคลอื่นสำหรับการเข้าสู่ระบบแบบมาตรฐาน ค่าจะเหมือนกับ <code>actorUserLuid</code></td></tr><tr><td>licensingRoleName</td><td>สตริง</td><td>ชื่อของบทบาทการให้สิทธิ์อนุญาตของผู้ใช้เมื่อเหตุการณ์เกิดขึ้น</td></tr><tr><td>serviceName</td><td>สตริง</td><td>ชื่อของบริการที่เริ่มต้นเหตุการณ์ เช่น vizportal, vizqlserver หรือ sitesaml</td></tr><tr><td>siteLuid</td><td>สตริง</td><td>LUID ของไซต์ Tableau ที่เกิดเหตุการณ์</td></tr><tr><td>siteRoleId</td><td>จำนวนเต็ม</td><td>ID บทบาทในไซต์ของผู้ใช้ค่า 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = ผู้ใช้ที่มีสิทธิ์จำกัด, 8 = ไม่มีใบอนุญาต, 9 = Viewer, 10 = Creator และ 11 = SiteAdministratorCreator</td></tr><tr><td>systemAdminLevel</td><td>จำนวนเต็ม</td><td>ระบุว่าผู้ใช้เป็นผู้ดูแลระบบหรือไม่ค่า 10 = ผู้ดูแลระบบ และ 0 = ไม่ใช่ผู้ดูแลระบบ</td></tr></tbody></table>

## add\_delete\_user\_to\_group

เหตุการณ์ `add_delete_user_to_group` จะได้รับการบันทึกเมื่อเพิ่มหรือลบผู้ใช้ออกจากกลุ่ม

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>groupId</td><td>จำนวนเต็ม</td><td>ID ของกลุ่ม</td></tr><tr><td>groupLuid</td><td>สตริง</td><td>LUID ของกลุ่ม</td></tr><tr><td>groupOperation</td><td>สตริง</td><td>การทำงานของกลุ่ม เพิ่มหรือลบผู้ใช้ลงในกลุ่ม</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>userId</td><td>จำนวนเต็ม</td><td>ID ของผู้ใช้</td></tr><tr><td>userLuid</td><td>สตริง</td><td>LUID ของผู้ใช้</td></tr></tbody></table>

## content\_owner\_change

เหตุการณ์ `content_owner_change` จะได้รับการบันทึกเมื่อเปลี่ยนเจ้าของเนื้อหา

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentType</td><td>สตริง</td><td>ประเภทของเนื้อหา เช่น แหล่งข้อมูล เวิร์กบุ๊ก หรือมุมมอง</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>newOwnerId</td><td>จำนวนเต็ม</td><td>ID ของเจ้าของเนื้อหาใหม่</td></tr><tr><td>newOwnerLuid</td><td>สตริง</td><td>LUID ของเจ้าของเนื้อหาใหม่</td></tr><tr><td>oldOwnerId</td><td>จำนวนเต็ม</td><td>ID ของเจ้าของเนื้อหาเก่า</td></tr><tr><td>oldOwnerLuid</td><td>สตริง</td><td>LUID ของเจ้าของเนื้อหาเก่า</td></tr></tbody></table>

## create\_delete\_group

เหตุการณ์ `create_delete_group` จะได้รับการบันทึกเมื่อสร้างหรือลบกลุ่ม

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>groupDomain</td><td>สตริง</td><td>โดเมนของกลุ่ม เช่น ในเครื่อง</td></tr><tr><td>groupId</td><td>จำนวนเต็ม</td><td>ID ของกลุ่ม</td></tr><tr><td>groupLuid</td><td>สตริง</td><td>LUID ของกลุ่ม</td></tr><tr><td>groupName</td><td>สตริง</td><td>ชื่อของกลุ่มที่มีการเปลี่ยนแปลงสิทธิ์</td></tr><tr><td>groupOperation</td><td>สตริง</td><td>การทำงานของกลุ่ม สร้างหรือลบ</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr></tbody></table>

## create\_permissions

เหตุการณ์ `create_permissions` จะได้รับการบันทึกเมื่อสร้างกฎของสิทธิ์ที่ชัดเจนใหม่

**หมายเหตุ:** เลิกใช้งานในเดือนตุลาคม 2024ใช้เหตุการณ์ [set\_permissions](#set-permissions) แทน

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</td></tr><tr><td>capabilityId</td><td>จำนวนเต็ม</td><td>ID ของความสามารถความสามารถคือความสามารถในการดำเนินการกับเนื้อหาร เช่น ดู กรอง ดาวน์โหลด หรือลบ</td></tr><tr><td>capabilityValue</td><td>สตริง</td><td>คำอธิบายความสามารถ</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของรายการเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>granteeValue</td><td>สตริง</td><td>ค่าสิทธิ์ที่อัปเดต เช่น ‘อนุญาตสำหรับผู้ใช้' หรือ ‘อนุญาตสำหรับกลุ่ม’</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr></tbody></table>

## delete\_all\_permissions

เหตุการณ์ `delete_all_permissions` จะได้รับการบันทึกเมื่อลบกฎของสิทธิ์ที่ชัดเจนทั้งหมดสำหรับเนื้อหา โดยทั่วไปเมื่อเนื้อหาถูกลบ

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr></tbody></table>

## delete\_permissions

เหตุการณ์ `delete_permissions` จะได้รับการบันทึกเมื่อลบกฎของสิทธิ์ที่ชัดเจนออกจากรายการเนื้อหาผ่าน REST APIหากต้องการข้อมูลเพิ่มเติม โปรดดู[เมธอดของสิทธิ์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_permissions.htm)ในส่วนความช่วยเหลือเกี่ยวกับ Tableau REST API

วิธีอื่นๆ ในการลบสิทธิ์จะถูกบันทึกเป็นเหตุการณ์ที่แตกต่างกันดังนี้

- การลบความสามารถในกล่องโต้ตอบสิทธิ์จะได้รับการบันทึกเป็นเหตุการณ์ `set_permissions` ที่มี `permissionType` เป็น `unspecified` เนื่องจากชุดสิทธิ์ทั้งหมดของผู้รับสิทธิ์ถูกแทนที่
- การลบเนื้อหาจะได้รับการบันทึกเป็น `delete_all_permissions`
- การลบผู้ใช้หรือกลุ่มจะได้รับการบันทึกเป็น `delete_permissions_grantee`

หากต้องการบันทึกการลบสิทธิ์ทั้งหมด ให้ตรวจสอบ `set_permissions`, `delete_all_permissions` และ `delete_permissions_grantee`

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</td></tr><tr><td>capabilityId</td><td>จำนวนเต็ม</td><td>ID ของความสามารถความสามารถคือความสามารถในการดำเนินการกับเนื้อหาร เช่น ดู กรอง ดาวน์โหลด หรือลบ</td></tr><tr><td>capabilityValue</td><td>สตริง</td><td>คำอธิบายความสามารถ</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์ค่านี้สามารถเป็นค่า null ได้หากผู้รับสิทธิ์ถูกลบไปเมื่อเร็วๆ นี้หรือบริการค้นหา LUID ไม่พร้อมใช้งานระบบจะแสดงแอตทริบิวต์ <code>granteeId</code> เสมอ</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>granteeValue</td><td>สตริง</td><td>ค่าสิทธิ์ที่อัปเดต เช่น ‘อนุญาตสำหรับผู้ใช้' หรือ ‘อนุญาตสำหรับกลุ่ม’</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr></tbody></table>

## delete\_permissions\_grantee

เหตุการณ์ `delete_permissions_grantee` จะได้รับการบันทึกเมื่อลบกฎของสิทธิ์ที่ชัดเจนทั้งหมดสำหรับผู้ใช้หรือกลุ่ม โดยทั่วไปคือเมื่อผู้ใช้หรือกลุ่มถูกลบ

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์ค่านี้สามารถเป็นค่า null ได้หากผู้รับสิทธิ์ถูกลบไปเมื่อเร็วๆ นี้หรือบริการค้นหา LUID ไม่พร้อมใช้งานระบบจะแสดงแอตทริบิวต์ <code>granteeId</code> เสมอ</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr></tbody></table>

## display\_sheet\_tab

เหตุการณ์ `display_sheet_tabs` จะได้รับการบันทึกเมื่ออัปเดตค่า "มุมมองแบบแท็บ" บนเวิร์กบุ๊ก

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>displayTabs</td><td>บูลีน</td><td>ระบุว่าชีตของเวิร์กบุ๊กแสดงเป็นแท็บหรือไม่</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>workbookId</td><td>จำนวนเต็ม</td><td>ID ของเวิร์กบุ๊ก</td></tr></tbody></table>

## move\_content

เหตุการณ์ `move_content` จะได้รับการบันทึกเมื่อมีย้ายเนื้อหา เช่น การย้ายเวิร์กบุ๊กระหว่างโปรเจกต์

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการเปลี่ยนแปลงเจ้าของ</td></tr><tr><td>contentType</td><td>สตริง</td><td>ประเภทของเนื้อหา เช่น แหล่งข้อมูล เวิร์กบุ๊ก หรือมุมมอง</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>newContainerLuid</td><td>สตริง</td><td>LUID ของคอนเทนเนอร์ใหม่</td></tr><tr><td>newContainerType</td><td>สตริง</td><td>ประเภทของคอนเทนเนอร์ใหม่ เช่น โปรเจกต์</td></tr><tr><td>oldContainerLuid</td><td>สตริง</td><td>LUID ของคอนเทนเนอร์ก่อนหน้า</td></tr><tr><td>oldContainerType</td><td>สตริง</td><td>ประเภทคอนเทนเนอร์ก่อนหน้า เช่น โปรเจกต์</td></tr></tbody></table>

## project\_lock\_unlock

เหตุการณ์ `project_lock_unlock` จะได้รับการบันทึกเมื่อล็อกหรือปลดล็อกสิทธิ์ของโปรเจกต์

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>controllingProjectLuid</td><td>สตริง</td><td>LUID ของโปรเจกต์ที่ควบคุมสิทธิ์สำหรับโปรเจกต์ที่ซ้อนกัน</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>projectLuid</td><td>สตริง</td><td>LUID ของโปรเจกต์</td></tr><tr><td>projectOperation</td><td>สตริง</td><td>การทำงานของโปรเจกต์ ไม่ว่าจะล็อกหรือปลดล็อก</td></tr></tbody></table>

## set\_permissions

เหตุการณ์ `set_permissions` จะได้รับการบันทึกเมื่อมีการสร้างหรืออัปเดตกฎของสิทธิ์สำหรับรายการเนื้อหา โดยทั่วไปคือเมื่อคุณบันทึกการเปลี่ยนแปลงในกล่องโต้ตอบสิทธิ์การลบกฎของสิทธิ์จะได้รับการบันทึกเป็นเหตุการณ์นี้ด้วย โดยมี `permissionType` เป็น `unspecified`

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td><p>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</p></td></tr><tr><td>capabilityId</td><td>จำนวนเต็ม</td><td>ID ของความสามารถความสามารถคือความสามารถในการดำเนินการบางอย่างกับเนื้อหาบางรายการ เช่น ดู กรอง ดาวน์โหลด หรือลบ</td></tr><tr><td>capabilityValue</td><td>สตริง</td><td>คำอธิบายความสามารถ</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการตั้งค่าสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของรายการเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการตั้งค่าสิทธิ์</td></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์ค่านี้สามารถเป็นค่า null ได้หากผู้รับสิทธิ์ถูกลบไปเมื่อเร็วๆ นี้หรือบริการค้นหา LUID ไม่พร้อมใช้งานระบบจะแสดงแอตทริบิวต์ <code>granteeId</code> เสมอ</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>granteeValue</td><td>สตริง</td><td>ค่าสิทธิ์ที่ตั้งค่า เช่น ‘อนุญาตสำหรับผู้ใช้' หรือ ‘อนุญาตสำหรับกลุ่ม’</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>permissionType</td><td>สตริง</td><td>ประเภทสิทธิ์ค่าของ <code>explicit</code> หมายความว่ามีการตั้งค่ากฎ “อนุญาต” หรือ “ปฏิเสธ”ค่าของ <code>unspecified</code> หมายความว่ากฎถูกลบออกหรือตั้งค่าเป็นการรับค่ามา</td></tr></tbody></table>

## update\_permissions

เหตุการณ์ `update_permissions` จะได้รับการบันทึกเมื่ออัปเดตกฎของสิทธิ์ที่ชัดเจนสำหรับรายการเนื้อหา

**หมายเหตุ:** เลิกใช้งานในเดือนตุลาคม 2024ใช้เหตุการณ์ [set\_permissions](#set-permissions) แทน

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</td></tr><tr><td>capabilityId</td><td>จำนวนเต็ม</td><td>ID ของความสามารถความสามารถคือความสามารถในการดำเนินการกับเนื้อหาร เช่น ดู กรอง ดาวน์โหลด หรือลบ</td></tr><tr><td>capabilityValue</td><td>สตริง</td><td>คำอธิบายความสามารถ</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>granteeValue</td><td>สตริง</td><td>ค่าสิทธิ์ที่อัปเดต เช่น ‘อนุญาตสำหรับผู้ใช้' หรือ ‘อนุญาตสำหรับกลุ่ม’</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>permissionType</td><td>สตริง</td><td>ประเภทสิทธิ์ ไม่ว่าจะเป็นแบบชัดเจนหรือไม่ระบุ</td></tr></tbody></table>

## update\_permissions\_template

เหตุการณ์ `update_permissions_template` จะได้รับการบันทึกเมื่ออัปเดตเทมเพลตสิทธิ์สำหรับโปรเจกต์

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>authorizableType</td><td>สตริง</td><td>ประเภทของเนื้อหาที่มีสิทธิ์เปลี่ยนแปลง เช่น โปรเจกต์หรือเวิร์กบุ๊ก</td></tr><tr><td>capabilityId</td><td>จำนวนเต็ม</td><td>ID ของความสามารถความสามารถคือความสามารถในการดำเนินการกับเนื้อหาร เช่น ดู กรอง ดาวน์โหลด หรือลบ</td></tr><tr><td>capabilityValue</td><td>สตริง</td><td>คำอธิบายความสามารถ</td></tr><tr><td>contentId</td><td>จำนวนเต็ม</td><td>ID ของเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>contentLuid</td><td>สตริง</td><td>LUID ของเนื้อหา</td></tr><tr><td>contentName</td><td>สตริง</td><td>ชื่อเนื้อหาที่มีการอัปเดตสิทธิ์</td></tr><tr><td>granteeId</td><td>จำนวนเต็ม</td><td>ID ของผู้รับสิทธิ์</td></tr><tr><td>granteeLuid</td><td>สตริง</td><td>LUID ของผู้รับสิทธิ์ค่านี้สามารถเป็นค่า null ได้หากผู้รับสิทธิ์ถูกลบไปเมื่อเร็วๆ นี้หรือบริการค้นหา LUID ไม่พร้อมใช้งานระบบจะแสดงแอตทริบิวต์ <code>granteeId</code> เสมอ</td></tr><tr><td>granteeType</td><td>สตริง</td><td>ประเภทของผู้รับสิทธิ์ ไม่ว่าจะเป็นผู้ใช้หรือกลุ่ม</td></tr><tr><td>granteeValue</td><td>สตริง</td><td>ค่าสิทธิ์ที่อัปเดต เช่น ‘อนุญาตสำหรับผู้ใช้' หรือ ‘อนุญาตสำหรับกลุ่ม’</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>permissionType</td><td>สตริง</td><td>ประเภทสิทธิ์ค่าของ <code>explicit</code> หมายความว่ามีการตั้งค่ากฎ “อนุญาต” หรือ “ปฏิเสธ”ค่าของ <code>unspecified</code> หมายความว่ากฎถูกลบออกหรือตั้งค่าเป็นการรับค่ามา</td></tr><tr><td>templateType</td><td>สตริง</td><td>ประเภทของเทมเพลตสิทธิ์ที่ใช้ในการเปลี่ยนสิทธิ์ เช่น เวิร์กบุ๊กหรือแหล่งข้อมูล</td></tr></tbody></table>

## user\_create\_delete

เหตุการณ์ `user_create_delete` จะได้รับการบันทึกเมื่อสร้างหรือลบผู้ใช้

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>ชื่อแอตทริบิวต์</th><th>ประเภท</th><th>คำอธิบาย</th></tr><tr><td>forUserName</td><td>สตริง</td><td>ชื่อของผู้ใช้ที่มีการสร้าง อัปเดต หรือลบบัญชี</td></tr><tr><td>isError</td><td>บูลีน</td><td>ระบุว่าสถานการณ์การตรวจสอบเสร็จสมบูรณ์หรือล้มเหลวโดยมีข้อผิดพลาด</td></tr><tr><td>siteRole</td><td>สตริง</td><td>บทบาทในไซต์ของผู้ใช้กำหนดระดับสูงสุดของการเข้าถึงที่ผู้ใช้มีในไซต์</td></tr><tr><td>targetUserId</td><td>จำนวนเต็ม</td><td>ID ของผู้ใช้ที่มีการสร้าง อัปเดต หรือลบบัญชี</td></tr><tr><td>targetUserLuid</td><td>สตริง</td><td>LUID ของผู้ใช้ที่มีการสร้าง อัปเดต หรือลบบัญชี</td></tr><tr><td>userOperation</td><td>สตริง</td><td>การดำเนินการกับผู้ใช้ ไม่ว่าจะเป็นการสร้าง ลบ หรือเปลี่ยนบทบาทในไซต์</td></tr></tbody></table>