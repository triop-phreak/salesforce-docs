---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d8c0cd324de17b3f43541d266478c012968ba9c491c041fa15904304c60f630
title: ข้อจำกัดแหล่งข้อมูลสำหรับนิพจน์ระดับของรายละเอียด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/calculations_calculatedfields_lod_constraints.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_lod_constraints.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47aaf0736bc3e79116e6d160fba9b738bc5c237f06d00071d08b8083991e2086
description: Understand data source constraints and version limits for Level of Detail expressions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อจำกัดแหล่งข้อมูลสำหรับนิพจน์ระดับของรายละเอียด

สำหรับแหล่งข้อมูลบางอย่าง เฉพาะเวอร์ชันที่ใหม่กว่าเท่านั้นที่รองรับนิพจน์ระดับของรายละเอียด แหล่งข้อมูลบางอย่างไม่รองรับนิพจน์ระดับของรายละเอียดเลย

นอกจากนี้ แหล่งข้อมูลบางอย่างยังมีข้อจำกัดด้านความซับซ้อนอีกด้วย Tableau จะไม่ปิดใช้งานการคำนวณสำหรับฐานข้อมูลเหล่านี้ แต่อาจเกิดข้อผิดพลาดในการค้นหาได้หากการคำนวณมีความซับซ้อนเกินไป

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>แหล่งข้อมูล</b></td><td class="BodyD-Column1-Body1"><b>การสนับสนุน</b></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">รองรับสำหรับ Hive 0.13 และใหม่กว่า</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ฐานข้อมูล Aster</td><td class="BodyD-Column1-Body1">รองรับสำหรับเวอร์ชัน 4.5 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">รองรับสำหรับ Hive 0.13 และใหม่กว่า</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">รองรับสำหรับ Impala 1.2.2 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cubes (แหล่งข้อมูลแบบหลายมิติข้อมูล)</td><td class="BodyD-Column1-Body2">ไม่รองรับ</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">ไม่รองรับ</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">รองรับสำหรับเวอร์ชัน 2.0 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">ODBC ทั่วไป</td><td class="BodyD-Column1-Body2">จำกัด ขึ้นอยู่กับแหล่งข้อมูลที่เฉพาะเจาะจง</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google Big Query</td><td class="BodyD-Column1-Body1">รองรับสำหรับ SQL มาตรฐาน ไม่รองรับ SQL รุ่นเก่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>รองรับสำหรับ Hive 0.13 และใหม่กว่า</p><p>ในเวอร์ชัน 1.1 HIVE นิพจน์ระดับของรายละเอียดที่สร้างการผนวกแบบข้ามนั้นไม่น่าเชื่อถือ</p><p>การผนวกแบบข้ามจะเกิดขึ้นเมื่อไม่มีฟิลด์ที่ชัดแจ้งในการผนวก ตัวอย่างเช่น สำหรับนิพจน์ระดับของรายละเอียด <code>{fixed [Product Type] : sum(sales)}</code> เมื่อมุมมองมีเพียงมิติข้อมูลเดียว [<span class="uicontrol">โหมดจัดส่ง</span>] Tableau จะสร้างการผนวกแบบข้าม การผนวกแบบข้ามจะสร้างแถวที่รวมแต่ละแถวจากตารางแรกกับแต่ละแถวจากตารางที่สอง</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">รองรับสำหรับเวอร์ชัน 8.1 และใหม่กว่า</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">รองรับสำหรับเวอร์ชัน 7.0 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">ไม่รองรับ</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">การเชื่อมต่อบน Microsoft Jet (ตัวเชื่อมต่อเดิมสำหรับ Microsoft Excel, Microsoft Access และข้อความ)</td><td class="BodyD-Column1-Body1">ไม่รองรับ</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL&nbsp;Server 2005 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Mongo DB</td><td class="BodyD-Column1-Body2">ไม่รองรับ</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">รองรับเวอร์ชัน 7.0 และใหม่กว่า</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">รองรับเวอร์ชัน 9i และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">รองรับเวอร์ชัน 3.1 และใหม่กว่า</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">รองรับสำหรับเวอร์ชัน 3.1 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">รองรับเวอร์ชัน 7 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">รองรับเวอร์ชัน 15.1 และใหม่กว่า</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">ไม่รองรับ</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">รองรับสำหรับเวอร์ชัน 6.1 และใหม่กว่า</td></tr></tbody></table>