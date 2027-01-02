---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cc364d1b770372dc71a865843dbf56a5fc545c72c2958d09c016a90588ef7ee
title: ไฮไลต์การดำเนินการ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91c04776c3059dfbdef311c13a1bfcf27ce96d44d4ba6907c896947520e7de0d
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไฮไลต์การดำเนินการ

ไฮไลต์การดำเนินการช่วยให้คุณสามารถเรียกความสนใจไปยังเครื่องหมายที่ต้องการได้ด้วยการให้สีกับเครื่องหมายแบบเฉพาะเจาะจง และทำให้จุดอื่นๆ ชัดเจนน้อยลง คุณสามารถไฮไลต์เครื่องหมายในมุมมองโดยใช้เครื่องมือต่างๆ ตัวอย่างเช่น คุณสามารถเลือกเครื่องหมายที่คุณต้องการไฮไลต์ด้วยตนเอง ใช้คำอธิบายเพื่อเลือกเครื่องหมายที่เกี่ยวข้อง ใช้เครื่องมือไฮไลต์เพื่อค้นหาเครื่องหมายในบริบท หรือสร้างไฮไลต์การดำเนินการขั้นสูง

ตารางต่อไปนี้จะอธิบายถึงวิธีการต่างๆ ที่คุณสามารถใช้เพื่อไฮไลต์เครื่องหมายในมุมมอง แดชบอร์ด หรือเรื่องราว

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">วิธีการไฮไลต์</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">ประโยชน์</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">เมื่อคุณอาจใช้</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/th-th/inspectdata_pan_zoom.htm#Select" class="xref">เลือกเครื่องหมาย</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>เลือกกลุ่มของเครื่องหมายด้วยตนเองที่จะไฮไลต์ในมุมมอง</li><li><p>ระบบจะบันทึกการเลือกของคุณไว้กับเวิร์กบุ๊ก</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>เมื่อคุณต้องการไฮไลต์เครื่องหมายที่เลือกไว้และทำให้จุดอื่นๆ ชัดเจนน้อยลงด้วยตนเอง</li><li><p>ทำงานได้ดีกับโดเมนขนาดเล็กหรือมุมมองที่มีข้อมูลจำนวนเล็กน้อย</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำอธิบาย</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>รองรับการไฮไลต์แบบทางเดียวและแบบสองทาง</li><li><p>ไฮไลต์สี ขนาด หรือรูปร่าง</p></li><li><p>คุณสามารถปิดใช้งานหรือเปิดใช้งานไฮไลต์การดำเนินการสำหรับเวิร์กบุ๊กหรือชีตได้จากแถบเครื่องมือ</p></li><li><p>ระบบจะบันทึกการเลือกของคุณไว้กับเวิร์กบุ๊ก และสามารถรวมไว้ในแดชบอร์ดและเรื่องราว และในขณะที่เผยแพร่</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>เมื่อคุณต้องการมุ่งเน้นไปที่ที่สมาชิกที่เลือกในมุมมองและทำให้คนอื่นๆ ทั้งหมดชัดเจนน้อยลง</li><li><p>เมื่อคุณต้องการไฮไลต์โดยใช้เพียงคำอธิบายเพียงอย่างเดียวหรือคำอธิบายและมุมมอง</p></li><li><p>ทำงานได้ดีกับโดเมนขนาดเล็กหรือมุมมองที่มีข้อมูลจำนวนเล็กน้อย</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เครื่องมือไฮไลต์</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>ค้นหาจุดข้อมูลในมุมมองโดยใช้คีย์เวิร์ดหรือเลือกจากรายการแบบดรอปดาวน์</li><li><p>ไฮไลต์เครื่องหมายในขณะที่ยังคงบริบทของจุดข้อมูลอื่นๆ เอาไว้</p></li><li><p>ระบบจะอัปเดตค่าโดยอัตโนมัติเมื่อมีการอัปเดตข้อมูลเบื้องหลัง</p></li><li><p>เครื่องมือไฮไลต์ที่เพิ่มลงในเวิร์กชีตจะปรากฏอยู่บนแดชบอร์ดและเรื่องราวอีกด้วย</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>เมื่อคุณต้องการไฮไลต์เครื่องหมายหรือกลุ่มของเครื่องหมายสำหรับฟิล์ดแบบแยกกันที่รวมอยู่ในมุมมอง</li><li><p>เมื่อคุณต้องการทำการเปรียบเทียบเฉพาะกิจด้วยการไฮไลต์</p></li><li><p>ทำงานได้ดีกับโดเมนขนาดใหญ่และข้อมูลจำนวนมาก</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">การดำเนินการ (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> เท่านั้น)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>ไฮไลต์ข้อมูลตามเกณฑ์ที่คุณกำหนด</li><li><p>ระบุชีตต้นทางและชีตเป้าหมายเพื่อใช้ไฮไลต์การดำเนินการ</p></li><li><p>ระบุฟิลด์ที่จะใช้สำหรับการไฮไลต์</p></li><li><p>คุณสามารถระบุการดำเนินการประเภทต่างๆ เพื่อเรียกใช้ภายในคลิกเดียวได้ (ตัวอย่างเช่น ตัวกรองและไฮไลต์)</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>เมื่อคุณต้องการสร้างการสำรวจแบบโต้ตอบลงในแดชบอร์ด</li><li><p>เมื่อคุณต้องการไฮไลต์จุดข้อมูลในแดชบอร์ดโดยใช้ฟิลด์แบบเฉพาะเจาะจง</p></li></ul></td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้