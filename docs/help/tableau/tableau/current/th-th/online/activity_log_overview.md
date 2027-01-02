---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4d0d17d3a34248e2571f3fc6eebeca52e302908e331abc34756a485e497758f
title: บันทึกกิจกรรม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/th-th/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f96d181d1142a924a9c4695e735ec43fdc62891d9cf1d08bdd72fcee1aeb4265
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บันทึกกิจกรรม

> [!TIP]
> 
> **สำคัญ:** ตั้งแต่วันที่ 16 มีนาคม ถึง 31 มีนาคม 2026 ฟีเจอร์บันทึกกิจกรรมใน Tableau Cloud ได้ย้ายไปยัง Hyperforce หากต้องการรายละเอียดเกี่ยวกับการอัปเดตนโยบายที่จำเป็นและโครงสร้างโฟลเดอร์ใหม่ โปรดดู[เกี่ยวกับการย้ายไปยัง Hyperforce](https://help.tableau.com/current/online/th-th/activity_log_setup.htm#hyperforce-migration)

Tableau Cloud จะบันทึกเหตุการณ์สําหรับกิจกรรมของกลุ่มผู้ใช้และไซต์เป็นไฟล์ข้อความ JSON รุ่นใบอนุญาตของคุณจะกําหนดวิธีเข้าถึงบันทึก รวมถึงความถี่ในการอัปเดต และระยะเวลาในการเก็บรักษาข้อมูล หากต้องการข้อมูลเพิ่มเติม โปรดดู[ความถี่ในการอัปเดตเหตุการณ์และการเก็บรักษาข้อมูล](#update-frequency-and-data-retention)

ใช้บันทึกเหล่านี้เพื่อ:

- **ดูและวิเคราะห์ข้อมูลเหตุการณ์:** เข้าถึงข้อมูลเหตุการณ์โดยละเอียดสำหรับ Tableau Cloud โดยการรวบรวมข้อมูลการปฏิบัติตามข้อกำหนดและการติดตามกิจกรรมเกี่ยวกับกลุ่มผู้ใช้และไซต์ของคุณ เหตุการณ์ทั้งหมดรวมการประทับเวลาและ ID ของผู้ดำเนินการ และหากเกี่ยวข้อง ID ของเนื้อหาที่ได้รับผลกระทบ
- **การเปลี่ยนแปลงสิทธิ์การตรวจสอบ:** ติดตามและตรวจสอบการเปลี่ยนแปลงสิทธิ์ต่างๆ เช่น การเพิ่มหรือลบผู้ใช้จากกลุ่ม การย้ายเนื้อหาระหว่างโปรเจกต์ และการเปลี่ยนแปลงสิทธิ์เนื้อหาอย่างชัดเจน สิ่งนี้ถือเป็นสิ่งสำคัญสำหรับการนำการควบคุมที่มีประสิทธิภาพมาใช้เพื่อวัตถุประสงค์ในการปฏิบัติตามข้อกำหนด
- **เสริมข้อมูลเชิงลึกของผู้ดูแล:** ปรับปรุงข้อมูลที่ได้รับจากข้อมูลเชิงลึกของผู้ดูแลและมุมมองผู้ดูแลเพื่อติดตามกิจกรรมไซต์และเมตริกการใช้งาน คุณสามารถผสานรวมข้อมูลบันทึกกิจกรรมเข้ากับเครื่องมือการตรวจสอบ เช่น Splunk หรือ Amazon EventBridge เพื่อค้นหาฟิลด์บันทึกและตอบคำถาม เช่น การดำเนินการ 10 รายการล่าสุดโดยผู้ใช้ ใครเป็นผู้ดำเนินเหตุการณ์ล่าสุดกับเนื้อหา และการดำเนินการล่าสุดกับเนื้อหาคืออะไร นอกจากนี้ ยังสามารถนำข้อมูลบันทึกกิจกรรมเข้าสู่คลังข้อมูลบนระบบคลาวด์เพื่อวิเคราะห์ได้ เช่น Snowflake, Data Bridge, Google BigQuery

หากคุณมีใบอนุญาต Tableau Enterprise หรือ Tableau+ คุณยังสามารถเข้าถึงภาพรวมเอนทิตีผ่าน Tableau Cloud Manager REST API ได้อีกด้วย ซึ่งเป็นประเภทข้อมูลแยกต่างหากที่เก็บข้อมูลสถานะทั้งหมดของเนื้อหา ผู้ใช้ และความสัมพันธ์ของไซต์ของคุณ ณ เวลาใดเวลาหนึ่ง ภาพรวมเอนทิตีไม่พร้อมใช้งานผ่านการผสานรวม S3 ของบันทึกกิจกรรม หากต้องการข้อมูลเพิ่มเติม โปรดดู[ใช้ภาพรวมเอนทิตี](https://help.tableau.com/current/online/th-th/activity_log_entity_snapshots.htm)

## การเข้าถึงเหตุการณ์บันทึกกิจกรรม

ก่อนที่คุณจะเข้าสู่บันทึกกิจกรรม สิ่งสำคัญคือต้องเข้าใจประเภทเหตุการณ์ต่างๆ ใน Tableau Cloud และวิธีการเข้าถึงเหตุการณ์เหล่านั้น

### เหตุการณ์ของกลุ่มผู้ใช้

การเปลี่ยนแปลงบันทึกเหตุการณ์ของกลุ่มผู้ใช้ที่เกิดขึ้นภายใน Tableau Cloud Manager (TCM) เหตุการณ์ดังกล่าวรวมถึงกิจกรรมต่างๆ เช่น การกำหนดบทบาทในไซต์ให้กับผู้ใช้ การเปลี่ยนแปลงขีดจำกัดความสามารถของบทบาทในไซต์ และการตรวจสอบการใช้ใบอนุญาตในไซต์ต่างๆ ผู้ใช้ที่มีบทบาทผู้ดูแลระบบคลาวด์สามารถรับข้อมูลเหตุการณ์ของกลุ่มผู้ใช้ได้โดยใช้วิธีแสดงข้อมูลบนแพลตฟอร์มใน TCM REST API หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลอ้างอิงเกี่ยวกับ TCM REST API ใน[ข้อมูลบนแพลตฟอร์ม](https://help.tableau.com/current/api/cloud-manager/th-th/docs/platform_data.html)

หากต้องการรายการเหตุการณ์ของกลุ่มผู้ใช้ทั้งหมด โปรดดู[การอ้างอิงประเภทเหตุการณ์ของกลุ่มผู้ใช้สำหรับบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_tenant_schema.htm)

### เหตุการณ์ของไซต์

การเปลี่ยนแปลงระเบียนเหตุการณ์ของไซต์ที่เกิดขึ้นภายในไซต์ Tableau เหตุการณ์ดังกล่าวรวมถึงกิจกรรมต่างๆ เช่น การเข้าสู่ระบบสำเร็จหรือล้มเหลว การเปลี่ยนแปลงสิทธิ์ และการโต้ตอบของผู้ใช้กับเนื้อหา

คุณสามารถรับเหตุการณ์ของไซต์ได้สองวิธีดังนี้

- **TCM REST API:** ใช้วิธีแสดงข้อมูลบนแพลตฟอร์ม คุณต้องเป็นผู้ดูแลระบบคลาวด์เพื่อใช้ API นี้ หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลอ้างอิงเกี่ยวกับ TCM REST API ใน[ข้อมูลบนแพลตฟอร์ม](https://help.tableau.com/current/api/cloud-manager/th-th/docs/platform_data.html)
- **Amazon S3:** กำหนดค่าบันทึกกิจกรรมเพื่อส่งข้อมูลบันทึกไปยังบัคเก็ต Amazon Simple Storage Service (S3) สำหรับการวิเคราะห์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่าบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_setup.htm)

หากต้องการรายการเหตุการณ์ของไซต์ทั้งหมด โปรดดู[การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_schema.htm)

## ความถี่ในการอัปเดตเหตุการณ์และการเก็บรักษาข้อมูล

ความถี่ในการอัปเดตบันทึกและการเก็บรักษาข้อมูลจะมีค่าแตกต่างกัน โดยขึ้นอยู่กับรุ่นของใบอนุญาต

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (ค่าเริ่มต้น)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management Tableau Enterprise และ Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>วิธีการเข้าถึง</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager REST API</p><p>บัคเก็ต Amazon S3 ที่จัดการโดยลูกค้า</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ความถี่ในการอัปเดต</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 วัน*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">น้อยกว่า 15 นาที</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>การเก็บรักษาข้อมูล</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 วัน</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 วัน</p><ul><li><p>การเก็บรักษาข้อมูลสำหรับวิธีแสดงข้อมูลบนแพลตฟอร์ม TCM REST API เริ่มตั้งแต่วันที่ 2 ธันวาคม 2025 หากคุณอัปเกรดรุ่นใบอนุญาตของ Tableau เป็นใบอนุญาต Enterprise หรือ Tableau+ คุณจะเข้าถึงข้อมูลย้อนหลังได้สูงสุด 365 วัน</p></li><li><p>การเก็บรักษาข้อมูลสำหรับ Amazon S3 จะถูกกำหนดตามการกำหนดค่าวงจรชีวิต S3 ของบัคเก็ตของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">การตั้งค่าการกำหนดค่าวงจรชีวิต S3 บนบัคเก็ต</a>ในความช่วยเหลือ AWS</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*หมายเหตุ:** บันทึกจะถูกเก็บเป็นแบตช์ทุกวันและโดยทั่วไปจะมาถึงภายในไม่กี่ชั่วโมงหลังเที่ยงคืนสําหรับกิจกรรมของวันก่อนหน้า เวลาที่พร้อมใช้งานจะขึ้นอยู่กับเขตเวลาท้องถิ่นของพ็อดของไซต์คุณ ตัวอย่างเช่น ไซต์ที่โฮสต์บน prod-useast-a จะเห็นว่าบันทึกพร้อมใช้งานโดยอิงตามเวลาฝั่งตะวันออก

## บทความอื่นๆ ในส่วนนี้