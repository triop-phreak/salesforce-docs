---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1feb32a92653e5b6d07029cf1d1079678d386b57b181c06b78806b509f8ca6f
title: ใช้ภาพรวมเอนทิตี
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/th-th/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cffb7a55ecf847940d86f4c84bb9f117a5c2b964c90bda5712382d7305e3422
description: ภาพรวมเอนทิตีช่วยให้ผู้ดูแลระบบคลาวด์มีบันทึกแบบตารางของเนื้อหา ผู้ใช้ และความสัมพันธ์ที่ประกอบเป็นไซต์ของคุณ แม้ว่าบันทึกเหตุการณ์มาตรฐานจะบันทึกสิ่งที่เกิดขึ้นในช่วงเวลาที่กำหนด แต่ภาพรวมเอนทิตีจะบันทึกสถานะทั้งหมดของทุกรายการที่มีอยู่ในขณะนั้น ภาพรวมเอนทิตีพร้อมใช้งานผ่าน Tableau Cloud Manager (TCM) REST API เท่านั้น ไม่สามารถใช้งานผ่านการผสานรวม S3 ของบันทึกกิจกรรมได้
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ภาพรวมเอนทิตี

ภาพรวมเอนทิตีช่วยให้ผู้ดูแลระบบคลาวด์มีบันทึกแบบตารางของเนื้อหา ผู้ใช้ และความสัมพันธ์ที่ประกอบเป็นไซต์ของคุณ แม้ว่าบันทึกเหตุการณ์มาตรฐานจะบันทึกสิ่งที่เกิดขึ้นในช่วงเวลาที่กำหนด แต่ภาพรวมเอนทิตีจะบันทึกสถานะทั้งหมดของทุกรายการที่มีอยู่ในขณะนั้น ภาพรวมเอนทิตีพร้อมใช้งานผ่าน Tableau Cloud Manager (TCM) REST API เท่านั้น ไม่สามารถใช้งานผ่านการผสานรวม S3 ของบันทึกกิจกรรมได้

ด้วยภาพรวมเอนทิตี คุณสามารถตรวจสอบและเพิ่มประสิทธิภาพการปรับใช้ของคุณ ทำให้การจัดการเนื้อหาเป็นแบบอัตโนมัติ และรับรองว่าไซต์ของคุณเป็นไปตามข้อกำหนดด้านความปลอดภัยและการปฏิบัติตามข้อกำหนด

## ก่อนที่คุณจะเริ่มต้น

- คุณต้องมีใบอนุญาต Tableau Enterprise หรือ Tableau+
- คุณต้องมีบทบาทผู้ดูแลระบบคลาวด์ใน TCM
- คุณต้องกำหนดค่าโทเค็นการเข้าถึงส่วนบุคคล (PAT) หรือโทเค็นการเข้าถึงแบบรวม (UAT) เพื่อตรวจสอบสิทธิ์เซสชัน TCM REST API ของคุณ

## ภาพรวมเอนทิตีเทียบกับบันทึกเหตุการณ์

ภาพรวมเอนทิตีและบันทึกเหตุการณ์เป็นเครื่องมือการดูแลระบบที่มีประโยชน์ทั้งคู่ แต่มีไว้เพื่อวัตถุประสงค์ที่แตกต่างกัน หากต้องการกำหนดประเภทข้อมูลที่เหมาะกับกรณีการใช้งานของคุณ ให้พิจารณาสิ่งต่อไปนี้

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">ภาพรวมเอนทิตี</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">บันทึกเหตุการณ์</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>เป้าหมาย</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">บันทึกสถานะทั้งหมดของเนื้อหาไซต์ ผู้ใช้ และความสัมพันธ์ในช่วงเวลาที่กำหนด</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บันทึกการดำเนินการและกิจกรรมในกลุ่มผู้ใช้และไซต์ต่างๆ เมื่อเกิดขึ้น</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ความถี่ในการอัปเดต</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ทุก 60 นาที</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (ค่าเริ่มต้น): 1 วัน</p><p>Advanced Management, Tableau Enterprise และ Tableau+: น้อยกว่า 15 นาที</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>การเก็บรักษาข้อมูล</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 วัน</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (ค่าเริ่มต้น): 14 วัน</p><p>Advanced Management Tableau Enterprise และ Tableau+: สูงสุด 365 วัน</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>รูปแบบ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ชุดข้อมูลแบบตารางที่ส่งมอบเป็นไฟล์ Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บันทึกเหตุการณ์แบบกึ่งโครงสร้างที่ส่งเป็นไฟล์ข้อความ JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Access</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager REST API หรือ Amazon S3</td></tr></tbody></table>

## ดึงข้อมูลภาพรวมเอนทิตี

หากต้องการดึงข้อมูลภาพรวมเอนทิตี ให้ใช้วิธีทางข้อมูลแพลตฟอร์ม `List entity snapshots for site` และ `Get entity snapshots for site` ใน Tableau Cloud Manager REST API หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อมูลแพลตฟอร์ม](https://help.tableau.com/current/api/cloud-manager/th-th/docs/platform_data.html)

กระบวนการดึงข้อมูลมีขั้นตอนดังนี้

1. ตรวจสอบสิทธิ์เซสชันของคุณโดยใช้ PAT หรือ UAT
2. ระบุ LUID (ตัวระบุที่ไม่ซ้ำกันในเครื่อง) ของไซต์คุณ
3. สร้าง URL ดาวน์โหลดสำหรับไฟล์ภาพรวมของคุณ

## ทำความเข้าใจสคีมาภาพรวม

การดาวน์โหลดภาพรวมแต่ละครั้งจะมีชุดตาราง โดยแต่ละตารางจะแสดงถึงประเภทเอนทิตีเฉพาะบนไซต์ของคุณ เช่น เวิร์กบุ๊ก ผู้ใช้ หรือโปรเจกต์ หากต้องการทำความเข้าใจแอตทริบิวต์ที่มีอยู่ในแต่ละตาราง ให้ตรวจสอบคำจำกัดความสคีก่อนสร้างการผสานรวมหรือแดชบอร์ด หากต้องการดูตารางภาพรวมเอนทิตีทั้งหมด โปรดดู[ข้อมูลอ้างอิงเกี่ยวกับภาพรวมเอนทิตี](https://help.tableau.com/current/online/th-th/activity_log_entity_snapshots_reference.htm)

## ผสานรวมข้อมูลภาพรวม

หลังจากที่คุณดาวน์โหลดไฟล์ภาพรวมแล้ว ให้ทำตามขั้นตอนเหล่านี้เพื่อจัดเก็บและผสานรวมข้อมูลเข้ากับเวิร์กโฟลว์ของคุณ คุณยังสามารถทำให้กระบวนการนี้เป็นแบบอัตโนมัติได้โดยใช้ [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader) ซึ่งเป็นเครื่องมือโอเพนซอร์สที่มีอยู่ใน GitHub

1. **คัดลอกไปยังพื้นที่เก็บข้อมูลแบบรวมศูนย์**: อัปโหลดไฟล์ของคุณไปยังที่เก็บบนระบบคลาวด์ เช่น Amazon S3, Azure หรือ Google Cloud Storage คุณยังสามารถใช้พื้นที่เก็บข้อมูลไฟล์ในเครื่องได้หากต้องการ
2. **นำเข้าไปยังคลังข้อมูล**: นำเข้าข้อมูลไปยังคลังข้อมูล เช่น Snowflake, Amazon Redshift หรือ Google BigQuery
3. **สร้างแดชบอร์ดการตรวจสอบ**: รวมข้อมูลประวัติภาพรวมของคุณเข้ากับเหตุการณ์บันทึกกิจกรรมใน Tableau หรือเครื่องมือวิเคราะห์อื่นๆ เพื่อสร้างแดชบอร์ดการปฏิบัติตามข้อกำหนดและประสิทธิภาพของไซต์ แดชบอร์ดเหล่านี้ยังสามารถแชร์กับผู้ที่ไม่ใช่ผู้ดูแลผ่านการรักษาความปลอดภัยระดับแถวได้อีกด้วย

ภาพรวมเอนทิตีจะรีเฟรชทุกๆ 60 นาทีและจะเก็บรักษาไว้เป็นเวลา 14 วัน ดูความถี่ในการอัปเดตและการเก็บรักษาข้อมูลสำหรับเหตุการณ์ในบันทึกกิจกรรมได้ที่[ความถี่ในการอัปเดตเหตุการณ์และการเก็บรักษาข้อมูล](https://help.tableau.com/current/online/th-th/activity_log_overview.htm#update-frequency-and-data-retention)