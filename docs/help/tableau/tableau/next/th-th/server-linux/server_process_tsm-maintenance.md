---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd139e9d4a4e5ffa5a0d29f06110a2fc1ca38af34cdcf0d1c230631ac73986fb
title: บริการบำรุงรักษา TSM ของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a587c79c17480c7a085eacb2b0ee20670bfea4ad4da0f0c2156b0ad108bf1647
description: Understand the Tableau Server TSM Maintenance Services.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการบำรุงรักษา TSM ของ Tableau Server

มีบริการบำรุงรักษา TSM ที่ติดตั้งบนทุกโหนดของคลัสเตอร์อยู่สามบริการ ได้แก่ การบำรุงรักษาฐานข้อมูล การสำรองข้อมูล/การคืนค่า และการนำเข้า/ส่งออกไซต์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore, และ Site Import/Export</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของบริการบำรุงรักษา TSM จะไม่ปรากฏในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ไฟล์บันทึกที่กระบวนการของ  Service Manager สร้างขึ้นจะอยู่ใน <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code> ในไดเรกทอรี <code>databasemaintenance</code>, <code>backuprestore</code> และ <code>siteimportexport </code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

บริการเหล่านี้ยังคงหยุดทำงาน เว้นแต่ผู้ดูแลระบบจะเริ่มงานบำรุงรักษาเฉพาะที่ต้องการ ไม่จำเป็นต้องกำหนดค่าความพร้อมใช้งานสูงเพิ่มเติมให้กับบริการเหล่านี้ บริการเหล่านี้จะใช้เฉพาะสำหรับงานบำรุงรักษา เช่น สำรองและคืนค่า และจะไม่ส่งผลต่อการทำงานของผู้ใช้ปลายทางใน Tableau Server