---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e859cdebfa0ca86630c80195eb8169b9ab8bd236801b6a1e328ca16f5d551549
title: บริการบำรุงรักษา TSM ของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server/th-th/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 209cd738db00875f33f18c81de72776776b81ff471b45688a6451c941a0c2172
description: Understand the Tableau Server TSM Maintenance Services.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการบำรุงรักษา TSM ของ Tableau Server

มีบริการบำรุงรักษา TSM ที่ติดตั้งบนทุกโหนดของคลัสเตอร์อยู่สามบริการ ได้แก่ การบำรุงรักษาฐานข้อมูล การสำรองข้อมูล/การคืนค่า และการนำเข้า/ส่งออกไซต์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore, และ Site Import/Export</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของบริการบำรุงรักษา TSM จะไม่ปรากฏในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ไฟล์บันทึกที่กระบวนการเหล่านี้สร้างขึ้นจะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code> ภายในไดเรกทอรี <code>databasemaintenance</code>, <code>backuprestore</code> และ <code>siteimportexport </code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

บริการเหล่านี้ยังคงหยุดทำงาน เว้นแต่ผู้ดูแลระบบจะเริ่มงานบำรุงรักษาเฉพาะที่ต้องการ ไม่จำเป็นต้องกำหนดค่าความพร้อมใช้งานสูงเพิ่มเติมให้กับบริการเหล่านี้ บริการเหล่านี้จะใช้เฉพาะสำหรับงานบำรุงรักษา เช่น สำรองและคืนค่า และจะไม่ส่งผลต่อการทำงานของผู้ใช้ปลายทางใน Tableau Server