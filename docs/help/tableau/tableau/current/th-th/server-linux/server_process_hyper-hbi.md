---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92e060a91674c1eed291029d6e66a2def5662cf0a9d698e2b0494f95c7d21f98
title: บริการ Hyper HBI
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58663968b17596a86669698417fc180f0dd95742f1140af33413792c80d918a4
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการ Hyper HBI

บริการ Hyper HBI รองรับการค้นหาด้วยภาษาที่เป็นธรรมชาติของ WAIIระบบจะเรียกใช้กระบวนการ Hyper โดยเฉพาะที่ประมวลผล SQL ที่สร้างโดย AI จากบริการ Waii และเรียกใช้ HBI (บริการข้อมูล VizQL) ผ่าน Arrow Flight UDFส่วนนี้แยกต่างหากจากกระบวนการ Hyper มาตรฐานที่ให้บริการการสืบค้นการแยกข้อมูล

Hyper HBI Service จะพร้อมใช้งานหากคุณมีใบอนุญาต Server+ และเปิดใช้งานฟีเจอร์ WAIIไม่พร้อมใช้งานเมื่อเปิดใช้งานโหมด FIPS เนื่องจากบริการ Waii ไม่รองรับ FIPS

**สำคัญ:** บริการนี้ต้องใช้การกำหนดค่าเฉพาะของ PostgreSQL (ที่เก็บ) และไม่สามารถติดตั้งหรือเปิดใช้งานได้หากไม่มีการกำหนดค่านี้หากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL](https://help.tableau.com/current/server-linux/th-th/server_repository_pgvector.htm)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ  Hyper HBI Service จะปรากฏในหน้าสถานะของ TSM และจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Tableau Statistical Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>ไฟล์บันทึกมีคำนำหน้าเป็น hyperhbi_0หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการ Hyper HBI หยุดทำงาน

หากบริการ Hyper HBI ล้มเหลว ตัวจัดการบริการ TSM จะรีสตาร์ทบริการดังกล่าวโดยอัตโนมัติหลังจากผ่านไป 300 วินาทีในขณะที่ Hyper HBI ไม่ทำงาน จะไม่สามารถดำเนินการเคียวรี WAII ได้การค้นหา Hyper และการแยกข้อมูลมาตรฐานจะไม่ได้รับผลกระทบเนื่องจากใช้กระบวนการแยกต่างหาก

## โทโพโลยีและการกำหนดค่า

- ตามค่าเริ่มต้น ระบบจะติดตั้ง Hyper HBI บนโหนดแรก
- Hyper HBI ถูกจำกัดให้มีเพียงอินสแตนซ์เดียวในการติดตั้ง Tableau Server และไม่สามารถทำให้มีความพร้อมใช้งานสูงได้ในขณะนี้
- เราขอแนะนำให้คุณเรียกใช้บริการ WAII และ VizQL Data Service บนโหนดเดียวกันกับ Hyper HBI ซึ่งตรงกับโทโพโลยีแบบโหนดเดียวที่เป็นค่าเริ่มต้น
- ไม่มีข้อจำกัดด้านโทโพโลยีที่ป้องกันไม่ให้บริการใดๆ แชร์โหนดร่วมกับ Hyper HBI
- Hyper HBI จับคู่แบบหนึ่งต่อหนึ่งกับบริการ WAII และ TSM อนุญาตให้มีได้ไม่เกินหนึ่งอินสแตนซ์เมื่อเปิดใช้งานฟีเจอร์ WAII (ค่าเริ่มต้น) และเซิร์ฟเวอร์มีใบอนุญาต Server+ TSM กำหนดให้มีหนึ่งอินสแตนซ์ใบอนุญาตจะเพิ่มลงในโทโพโลยีโดยอัตโนมัติเมื่อเพิ่มอินสแตนซ์ของ Hyper HBI คุณต้องนำการเปลี่ยนแปลงการกำหนดค่าไปใช้ ซึ่งจะรีสตาร์ทเซิร์ฟเวอร์และเริ่มบริการ Hyper HBIเมื่อได้รับใบอนุญาต คุณสามารถย้าย Hyper HBI ไปยังโหนดอื่นได้ แต่คุณไม่สามารถลบออกจากการติดตั้งเซิร์ฟเวอร์ของคุณได้โดยสิ้นเชิง

## ความพร้อมใช้งานสูง

Hyper HBI ค่าเริ่มต้นคืออินสแตนซ์เดียวที่ทำงานบนโหนดแรกHyper HBI ถูกจำกัดให้มีเพียงอินสแตนซ์เดียว จึงไม่สามารถทำให้มีความพร้อมใช้งานสูงได้ในขณะนี้

ในคลัสเตอร์แบบหลายโหนด เราขอแนะนำให้คุณย้าย Hyper HBI, บริการ WAII และ HBI ออกจากโหนดแรกไปยังโหนดเฉพาะเพื่อแยกโหลด AI

มีกระบวนการ Hyper HBI ทำงานเพียงกระบวนการเดียว ดังนั้นความล้มเหลวของกระบวนการจะทำให้การดำเนินการค้นหา WAII หยุดลงจนกว่าจะรีสตาร์ทระบบจะไม่เปลี่ยนเส้นทางคำขอไปยังอินสแตนซ์อื่นฟังก์ชันอื่นๆ ของเซิร์ฟเวอร์ไม่ได้รับผลกระทบ

## คำแนะนำด้านประสิทธิภาพและการวัดขนาด

Hyper HBI อาจใช้ทรัพยากร CPU และ RAM สูงเราขอแนะนำให้คุณตรวจสอบ Tableau Server และปรับการปรับใช้ของคุณตามความจำเป็น โดยแยก Hyper HBI ไปยังโหนดแยกต่างหากหรือเพิ่มทรัพยากรเซิร์ฟเวอร์

เนื่องจากคุณถูกจำกัดให้ใช้งาน Hyper HBI ได้เพียงอินสแตนซ์เดียว คุณจึงไม่สามารถเพิ่มอินสแตนซ์เพิ่มเติมเพื่อปรับขนาดข้ามโหนดได้