---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efb667b94546eec8bdf1ddb573151748b52c70c37cbbb65d6335f4e6db915a23
title: บริการอนุกรมเวลา
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb5465151fb8640712ef0dc913c4c86342ba36133eb9c02edf48d5969411052a
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการอนุกรมเวลา

**เวอร์ชัน:** เพิ่มในเวอร์ชัน 2026.3.0

บริการอนุกรมเวลารองรับ Tableau ข้อมูลเชิงลึกเกี่ยวกับ Tableau Server.สร้างข้อมูลเชิงลึกโดยการค้นหาข้อมูลผ่าน VizQL Data Service (Headless BI)บน Tableau Server ความสามารถข้อมูลเชิงลึกของ Tableau Agent ในแดชบอร์ดจะใช้งานสิ่งนี้ทำงานร่วมกับบริการข้อมูลเชิงลึก ซึ่งต้องทำงานบนโหนดเดียวกัน

คุณสามารถใช้บริการอนุกรมเวลาได้หากคุณมีใบอนุญาต Server+.ต้องปรับใช้ VizQL Data Service ด้วย

## การกำหนดค่าเซิร์ฟเวอร์

ระบบจะติดตั้งบริการอนุกรมเวลาโดยอัตโนมัติบนโหนดแรก

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ  Time Series Service จะแสดงให้เห็นบนหน้าสถานะ และสามารถเข้าถึงได้โดยใช้ TSM&nbsp;CLI เพื่อดูหากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดย  Time Series Service จะอยู่ใน <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a>ไฟล์บันทึกชื่อ timeseriesservice_&lt;nodeid&gt;.log และหมุนเวียนที่ 100 MB โดยสำรองข้อมูลไว้ 5 รายการ</td></tr></tbody></table>

## จะเกิดอะไรขึ้นหากบริการอนุกรมเวลาดำเนินการไม่สำเร็จ

หากบริการหยุดทำงานโดยไม่คาดคิด Tableau Server จะรีสตาร์ทบริการดังกล่าวโดยอัตโนมัติหากล้มเหลวมากกว่า 3 ครั้งภายใน 60 วินาที ระบบจะปิดใช้งานและจะไม่รีสตาร์ทโดยอัตโนมัติอีกครั้งระบบจะไม่รีสตาร์ทกระบวนการที่ยังคงทำงานอยู่แต่หยุดตอบสนองโดยอัตโนมัติในขณะที่บริการหยุดทำงาน จะมีเพียงข้อมูลเชิงลึกเท่านั้นที่ไม่พร้อมใช้งาน ส่วนที่เหลือของ Tableau Server ยังคงทำงานต่อไป แม้ว่า `tsm status` จะแสดงว่าบริการอนุกรมเวลาไม่ทำงานคำขอที่อยู่ระหว่างดำเนินการเมื่อเกิดความล้มเหลวจะส่งคืนข้อผิดพลาดและระบบจะไม่ลองอีกครั้ง

## โทโพโลยีและการกำหนดค่า

บริการอนุกรมเวลามีข้อกำหนดโทโพโลยีดังต่อไปนี้

- ต้องอยู่บนโหนดเดียวกัน: ทุกโหนดที่เรียกใช้ บริการข้อมูลเชิงลึก จะต้องเรียกใช้บริการข้อมูลเชิงลึก (insightsservice) และ VizQL Data Service (vizqldataservice) ด้วยVizQL Data Service ก็ต้องใช้บริการ VizData (vizdataservice) บนโหนดนั้นเช่นกันTSM จะบังคับใช้สิ่งนี้เมื่อคุณเปลี่ยนโทโพโลยี และจะเพิ่มบริการที่จำเป็นที่ขาดหายไปโดยอัตโนมัติ

- Colocation ที่แนะนำ: ไม่มีบริการเพิ่มเติมนอกเหนือจากที่จำเป็นข้างต้น
- ไม่ควรใช้โหนดร่วมกับ: ไม่มีข้อจำกัด
- จำนวนอินสแตนซ์: ตามค่าเริ่มต้นแล้ว 1 อินสแตนซ์จะทำงานบนโหนดแรก (เมื่ออัปเกรด ระบบจะเพิ่มไปยังโหนดแรกที่เรียกใช้ VizQL Data Service)บริการนี้ไม่บังคับและรองรับหลายอินสแตนซ์ โดยจะใช้ขีดจำกัดมาตรฐานที่ 8 อินสแตนซ์ของกระบวนการต่อโหนด

## ความพร้อมใช้งานสูง

บริการอนุกรมเวลาตามค่าเริ่มต้นคืออินสแตนซ์เดียวที่ทำงานบนโหนดแรกหากต้องการให้บริการอนุกรมเวลามีความพร้อมใช้งานสูง ให้กำหนดค่า 1 อินสแตนซ์บนแต่ละโหนดจากอย่างน้อยสองโหนดแต่ละโหนดเหล่านั้นต้องเรียกใช้บริการข้อมูลเชิงลึก, VizQL Data Service และบริการ VizData ด้วย

เราแนะนำให้เพิ่มอินสแตนซ์บนโหนดเพิ่มเติมแทนที่จะเรียกใช้หลายอินสแตนซ์บนโหนดเดียว

หากมีกระบวนการบริการอนุกรมเวลาทำงานอยู่หลายกระบวนการ ความล้มเหลวของกระบวนการเดียวจะไม่ส่งผลต่ออินสแตนซ์อื่นๆ และระบบสามารถส่งคำขอใหม่ไปยังอินสแตนซ์ที่ทำงานที่เหลืออยู่ได้คำขอที่กำลังดำเนินการบนอินสแตนซ์ที่ล้มเหลวจะส่งคืนข้อผิดพลาดและระบบจะไม่ลองอีกครั้ง

## คำแนะนำด้านประสิทธิภาพและการวัดขนาด

บริการอนุกรมเวลามีขนาดเล็กและไม่มีการตั้งค่าการปรับแต่งสำหรับผู้ดูแลระบบ ปัจจัยจำกัดคือ CPU VizQL Server ไม่ใช่บริการอนุกรมเวลาหากข้อมูลเชิงลึกทำงานช้า ให้ตรวจสอบและปรับขนาดความจุของ VizQL Server และ VizQL Data Service ก่อนเพิ่มอินสแตนซ์ของบริการอนุกรมเวลา