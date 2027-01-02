---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9283f38ba95b5af51884413c414cfcde6f70f37086adff4e76b411c95f2fdec
title: มุมมองที่ช้า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a484efca7ef1613f4c68fbceda8c0dc694c7af7ddcc35e99fb66e4cafbc45230
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เหตุการณ์มุมมองที่ช้า

เหตุการณ์_มุมมองที่ช้า_จะถูกทริกเกอร์เมื่อคำขอมุมมองใช้เวลาโหลดนานเกินไป

ตามค่าเริ่มต้น เหตุการณ์มุมมองที่ช้าจะทริกเกอร์คำเตือนหากใช้เวลาในการโหลดคำขอมุมมองอย่างน้อย 1 นาที

## กำหนดค่าเกณฑ์เหตุการณ์มุมมองที่ช้า

วิธีการกำหนดเกณฑ์ของเหตุการณ์มุมมองที่ช้า ให้ไปที่เมนู**ผู้ดูแลระบบ** แล้วเลือก**การกำหนดค่า** และไปที่แท็บ**เหตุการณ์**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>คีย์</th><th>จำเป็นหรือไม่</th><th>คำอธิบาย</th></tr></thead><tbody><tr><td><b>ความรุนแรง</b></td><td>จำเป็น</td><td><p>ดูที่ <a href="https://help.tableau.com/current/server-linux/th-th/rmt-incidents-index-incidents.htm#incident-severity-levels">ระดับความรุนแรงของเหตุการณ์</a></p></td></tr><tr><td><b>ระยะเวลา</b></td><td>จำเป็น</td><td>ระยะเวลาขั้นต่ำของการค้นหาที่จะพิจารณาว่าช้า ค่าเป็นหน่วยวินาที</td></tr><tr><td><b>ผู้ใช้ Tableau</b></td><td>จำเป็น</td><td><p>เกณฑ์นี้สามารถใช้กับผู้ใช้ที่กำหนดเมื่อผู้ใช้ขอมุมมองหรือกับผู้ใช้ทั้งหมด ค่าเริ่มต้นคือ<b>ผู้ใช้ทั้งหมด</b></p></td></tr><tr><td><b>เนื้อหา</b></td><td>จำเป็น</td><td><p>เนื้อหาได้แก่เวิร์กบุ๊กและมุมมอง เกณฑ์นี้สามารถใช้ได้กับมุมมองเดียวหรือมุมมองทั้งหมด หากเวิร์กบุ๊กถูกกำหนด เกณฑ์จะใช้กับมุมมองทั้งหมดในเวิร์กบุ๊ก หากต้องการกำหนดมุมมอง ให้ใช้ URL ที่แชร์ หากต้องการข้อมูลเพิ่มเติม โปรดดูที่ <a href="https://help.tableau.com/current/pro/desktop/th-th/embed_structure.htm">URL มุมมองมีโครงสร้างอย่างไร</a><br>คุณสามารถยกเว้นมุมมองหรือเวิร์กบุ๊กบางรายการได้ด้วยการกำหนดข้อยกเว้น</p><p>ค่าเริ่มต้นคือ<b>มุมมองทั้งหมด</b></p></td></tr></tbody></table>

สร้างเหตุการณ์ได้หนึ่งรายการต่อหนึ่งคำขอมุมมองเท่านั้น Resource Monitoring Tool จะประเมินทริกเกอร์เหตุการณ์ทั้งหมด และหากมีทริกเกอร์หลายรายการที่ตรงกับคำขอมุมมองที่กำหนด ทริกเกอร์จะถูกจัดลำดับตามความสำคัญและความจำเพาะ ทริกเกอร์ที่อยู่ในลำดับสูงที่สุดจะใช้สร้างเหตุการณ์

ตัวอย่างเช่น ทริกเกอร์ที่มีความรุนแรงระดับวิกฤติจะถูกจัดลำดับสูงกว่าความรุนแรงระดับคำเตือน