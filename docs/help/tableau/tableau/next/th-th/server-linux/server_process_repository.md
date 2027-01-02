---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51d929c11547221345b41c81f646f7f058a65ca23b99c16633898dd8b4383ad5
title: ที่เก็บของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3651b6c3af38b2117f7116070cdb428117a383cdd0a20650d5e0bdb61a16c899
description: Understand the Tableau Server Repository PostgreSQL database.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ที่เก็บของ Tableau Server

ที่เก็บของ Tableau Server คือฐานข้อมูลที่จัดเก็บข้อมูลของเซิร์ฟเวอร์ ข้อมูลนี้รวมข้อมูลเกี่ยวกับผู้ใช้ กลุ่มและการกำหนดกลุ่ม สิทธิ์ โปรเจ็กต์ แหล่งข้อมูล เวิร์กบุ๊ก รวมถึงข้อมูลเมตาการแยกข้อมูลและข้อมูลการรีเฟรชของ Tableau Server

ที่เก็บยังมีอีกชื่อคือที่เก็บหรือฐานข้อมูล _PostgreSQL_

**สําคัญ:** อย่าแก้ไขที่เก็บโดยตรง การทําเช่นนั้นอาจทําให้ Tableau Server เสียหายได้ การที่ลูกค้าปรับเปลี่ยนที่เก็บจะทําให้ Tableau ไม่รองรับการติดตั้งของคุณ

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ที่เก็บ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของที่เก็บจะปรากฏในหน้าสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยที่เก็บจะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ที่เก็บที่ใช้งานอยู่ที่ต้องการ

เมื่อกำหนดค่า Tableau Server คุณจะมีตัวเลือกในการระบุโหนดเป็นที่เก็บที่ใช้งานอยู่ที่ต้องการ เมื่อกำหนดค่า Tableau Server สำหรับการเปลี่ยนระบบที่เก็บเมื่อผิดพลาดของที่เก็บแล้ว โหนดที่เก็บที่ใช้งานอยู่ที่ต้องการจะเป็นโหนดที่ใช้สำหรับที่เก็บที่ใช้งานอยู่ ขั้นตอนนี้เป็นขั้นตอนที่ไม่บังคับ และหากคุณไม่ระบุโหนดที่เก็บที่ใช้งานอยู่ที่ต้องการ Tableau Server จะเลือกโหนดที่เก็บที่ใช้งานอยู่เมื่อเริ่มต้น

หากต้องการกำหนดค่าที่เก็บที่ใช้งานอยู่ที่ต้องการ ให้ใช้คำสั่ง `tsm configuration set` เพื่อกำหนดค่าตัวเลือก `pgsql.preferred_host`:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**หมายเหตุ:** `host_name` ต้องคำนึงถึงตัวอักษรพิมพ์ใหญ่และพิมพ์เล็กและต้องตรงกันกับชื่อโหนดที่แสดงในเอาต์พุตของ `tsm status -v`

กำหนดค่าโหนดที่เก็บที่ใช้งานอยู่ที่ต้องการหากคุณต้องการให้ Tableau Server เลือกโหนดเฉพาะเมื่อเริ่มต้น คุณอาจต้องดำเนินการเช่นนี้หากคุณมีเซิร์ฟเวอร์เฉพาะที่ต้องการใช้สำหรับที่เก็บที่ใช้งานอยู่ (เช่น คอมพิวเตอร์ที่มีพื้นที่ดิสก์หรือหน่วยความจำมากขึ้น) หรือหากคุณใช้มุมุมมองสำหรับการดูแลระบบแบบกำหนดเอง มุมมองสำหรับการดูแลระบบแบบกำหนดเองจะมีข้อมูลการเชื่อมต่อแบบฝังที่อ้างอิงถึงที่เก็บที่คุณสร้างมุมมอง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเชื่อมต่อกับที่เก็บ Tableau Server โปรดดูที่[รวบรวมข้อมูลด้วยที่เก็บของ Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/perf_collect_server_repo.htm)

## คำสั่งการเปลี่ยนระบบเมื่อเกิดข้อผิดพลาดสำหรับที่เก็บ

หากเกิดการเปลี่ยนระบบเมื่อผิดพลาดขึ้นและที่เก็บแบบรอคำสั่งจะกลายเป็นที่เก็บที่กำลังใช้งาน ที่เก็บดังกล่าวจะยังคงทำงานจนกว่า Tableau Server จะรีสตาร์ทหรือคุณใช้คำสั่ง `tsm topology failover-repository` เพื่อสลับกลับไป ระบุที่เก็บที่คุณต้องการให้เป็นที่เก็บที่กำลังทำงาน หรือระบุว่าที่เก็บที่กำลังทำงานที่ต้องการ (หากตั้งค่าการกำหนดค่าไว้) ควรทำให้พร้อมใช้งานอีกครั้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm topology failover-repository](https://help.tableau.com/v0.0/server-linux/th-th/cli_topology_tsm.htm#TSMFailoverRepository)

## บทความอื่นๆ ในส่วนนี้