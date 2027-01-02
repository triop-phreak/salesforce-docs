---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 949f2d3157fa7ecc31875935af0096cf10b78cb272b7578f07d9fa75ab686435
title: บริการข้อมูลเชิงลึก
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e72f291c0b51dadcf6d9bce92640f8e9b528bd4d2f5be19d11546f688d612a6
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการข้อมูลเชิงลึก

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2026.3.0

บริการข้อมูลเชิงลึกรองรับ Tableau ข้อมูลเชิงลึกเกี่ยวกับ Tableau Server.สร้างข้อมูลเชิงลึกโดยการค้นหาข้อมูลผ่าน VizQL Data Service (Headless BI)บน Tableau Server ความสามารถข้อมูลเชิงลึกของ Tableau Agent ในแดชบอร์ดจะใช้งานสิ่งนี้ทำงานร่วมกับ บริการอนุกรมเวลา ซึ่งต้องทำงานบนโหนดเดียวกัน

คุณสามารถใช้บริการข้อมูลเชิงลึกได้หากคุณมีใบอนุญาต Server+.ต้องปรับใช้ VizQL Data Service ด้วย

## การกำหนดค่าเซิร์ฟเวอร์

บริการข้อมูลเชิงลึกจะติดตั้งโดยอัตโนมัติบนโหนดแรก

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ   Insights Service จะแสดงให้เห็นบนหน้าสถานะ และสามารถเข้าถึงได้โดยใช้ TSM&nbsp;CLI เพื่อดูหากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดย  Insights Service จะอยู่ใน <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a>ไฟล์บันทึกชื่อ Insightsservice_&lt;nodeid&gt;.log และหมุนเวียนที่ 100 MB โดยสำรองข้อมูลไว้ 5 รายการ</td></tr></tbody></table>

## ผลกระทบหากบริการข้อมูลเชิงลึกหยุดทำงาน

หากบริการหยุดทำงานโดยไม่คาดคิด Tableau Server จะรีสตาร์ทบริการดังกล่าวโดยอัตโนมัติหากล้มเหลวมากกว่า 3 ครั้งภายใน 60 วินาที ระบบจะปิดใช้งานและจะไม่รีสตาร์ทโดยอัตโนมัติอีกครั้งระบบจะไม่รีสตาร์ทกระบวนการที่ยังคงทำงานอยู่แต่หยุดตอบสนองโดยอัตโนมัติในขณะที่บริการหยุดทำงาน จะมีเพียงข้อมูลเชิงลึกเท่านั้นที่ไม่พร้อมใช้งาน ส่วนที่เหลือของ Tableau Server ยังคงทำงานต่อไป แม้ว่า `tsm status` จะแสดงบริการข้อมูลเชิงลึกว่าไม่ทำงานก็ตามคำขอที่อยู่ระหว่างดำเนินการเมื่อเกิดความล้มเหลวจะส่งคืนข้อผิดพลาดและระบบจะไม่ลองอีกครั้ง

## โทโพโลยีและการกำหนดค่า

บริการข้อมูลเชิงลึกมีข้อกำหนดโทโพโลยีดังต่อไปนี้

- จำเป็นต้องอยู่ในโหนดเดียวกัน: ทุกโหนดที่เรียกใช้ บริการข้อมูลเชิงลึก จะต้องเรียกใช้ บริการอนุกรมเวลา (`timeseriesservice`) และ VizQL Data Service (`vizqldataservice`) ด้วยVizQL Data Service ก็ต้องใช้บริการ VizData (`vizdataservice`) บนโหนดนั้นเช่นกันTSM จะบังคับใช้สิ่งนี้เมื่อคุณเปลี่ยนโทโพโลยี และจะเพิ่มบริการที่จำเป็นที่ขาดหายไปโดยอัตโนมัติ

- Colocation ที่แนะนำ: ไม่มีบริการเพิ่มเติมนอกเหนือจากที่จำเป็นข้างต้น
- ไม่ควรใช้โหนดร่วมกับ: ไม่มีข้อจำกัด
- จำนวนอินสแตนซ์: ตามค่าเริ่มต้นแล้ว 1 อินสแตนซ์จะทำงานบนโหนดแรก (เมื่ออัปเกรด ระบบจะเพิ่มไปยังโหนดแรกที่เรียกใช้ VizQL Data Service)บริการนี้ไม่บังคับและรองรับหลายอินสแตนซ์ โดยจะใช้ขีดจำกัดมาตรฐานที่ 8 อินสแตนซ์ของกระบวนการต่อโหนด

## ความพร้อมใช้งานสูง

บริการข้อมูลเชิงลึก ค่าเริ่มต้นเป็นอินสแตนซ์เดียวที่ทำงานบนโหนดแรกหากต้องการให้บริการข้อมูลเชิงลึกมีความพร้อมใช้งานสูง ให้กำหนดค่า 1 อินสแตนซ์บนแต่ละโหนดอย่างน้อยสองโหนดแต่ละโหนดเหล่านั้นต้องเรียกใช้ บริการอนุกรมเวลา, VizQL Data Service และบริการ VizData ด้วย

เราแนะนำให้เพิ่มอินสแตนซ์บนโหนดเพิ่มเติมแทนที่จะเรียกใช้หลายอินสแตนซ์บนโหนดเดียว

หากมีกระบวนการ บริการข้อมูลเชิงลึก ทำงานอยู่หลายกระบวนการ ความล้มเหลวของกระบวนการเดียวจะไม่ส่งผลต่ออินสแตนซ์อื่นๆ และระบบสามารถส่งคำขอใหม่ไปยังอินสแตนซ์ที่ทำงานที่เหลืออยู่คำขอที่กำลังดำเนินการบนอินสแตนซ์ที่ล้มเหลวจะส่งคืนข้อผิดพลาดและระบบจะไม่ลองอีกครั้ง

## คำแนะนำด้านประสิทธิภาพและการวัดขนาด

บริการข้อมูลเชิงลึก มีขนาดเบาและไม่มีการตั้งค่าการปรับแต่งสำหรับผู้ดูแลระบบ ปัจจัยจำกัดคือ CPU VizQL Server ไม่ใช่ บริการข้อมูลเชิงลึกหากข้อมูลเชิงลึกทำงานช้า ให้ตรวจสอบและปรับขนาดความจุของ VizQL Server และ VizQL Data Service ก่อนเพิ่มอินสแตนซ์บริการข้อมูลเชิงลึก