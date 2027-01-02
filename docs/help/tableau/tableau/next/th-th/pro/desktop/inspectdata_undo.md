---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8ce796479186799a9f878150b6d8471b723e0d0c8c4ae40f28ad9359be17b99
title: เลิกทำและทำซ้ำ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 491762fc8901615149cb554d9328f9dc331200d809b96d0a701ff8bdcb91d238
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เลิกทำและทำซ้ำ

คุณสามารถเลิกทำและทำซ้ำกับการดำเนินการเกือบทั้งหมดของ Tableau Desktop รวมไปถึงโหมดการดูและการเขียนเนื้อหาของ Tableau Cloud และ Tableau Server ได้แบบไม่จำกัด ตัวอย่างเช่น คุณสามารถกลับไปที่ชีตที่คุณเพิ่งดูได้อย่างรวดเร็ว หรือคุณสามารถเลิกทำหรือทำซ้ำการเปลี่ยนแปลงในแหล่งข้อมูลที่คุณกำลังแก้ไขได้

Tableau จะบันทึกประวัติการเลิกทำและการทำซ้ำของคุณในทุกเวิร์กชีตจนกว่าคุณจะออก โดยระบบจะไม่บันทึกประวัติระหว่างเซสชัน

## แป้นพิมพ์ลัด

หากต้องการเลิกทำหรือทำซ้ำการเปลี่ยนแปลงอย่างรวดเร็ว ให้ใช้แป้นพิมพ์ลัดดังต่อไปนี้

- บน Windows ให้กด Ctrl+Z เพื่อเลิกทำ และ Ctrl+Y เพื่อทำซ้ำ
- บน macOS ให้กด Command+Z เพื่อเลิกทำ และ Command+Shift+Z เพื่อทำซ้ำ

## ปุ่มเลิกทำและทำซ้ำ

คุณสามารถคลิกปุ่ม “เลิกทำ” และ “ทำซ้ำ” ได้ที่มุมซ้ายบนของ Tableau Desktop, Tableau Cloud และ Tableau Server

นี่คือลักษณะที่ปุ่มเหล่านั้นจะปรากฏใน Tableau Desktop:

![ปุ่มเลิกทำและทำซ้ำจะไฮไลต์ในแถบเครื่องมือการแก้ไข](/tableau/next/th-th/pro/desktop/th-th/Img/undo_desktop.png)

และนี่คือลักษณะที่จะปรากฏใน Tableau Cloud และ Tableau Server:

![แผนภูมิแท่งแนวนอน ปุ่มเลิกทำและทำซ้ำจะไฮไลต์](/tableau/next/th-th/pro/desktop/th-th/Img/undo_browser.png)

หากหน้าต่างเบราว์เซอร์ของคุณแคบกว่าปกติ ปุ่มต่างๆ จะปรากฏดังนี้:

![แผนภูมิแท่งแนวนอน ปุ่มเลิกทำและทำซ้ำซึ่งแสดงด้วยลูกศรจะไฮไลต์](/tableau/next/th-th/pro/desktop/th-th/Img/undo_browser_collapsed.png)

## ฉันไม่เห็นแถบเครื่องมือสำหรับปุ่มเหล่านี้เลย

คุณมีทางเลือกไม่กี่ทาง คุณอาจเลือกใช้[แป้นพิมพ์ลัด](#Keyboard)ด้านบนหรือดำเนินการดังต่อไปนี้

- สำหรับ Tableau Desktop ให้เลือก หน้าต่าง > แสดงแถบเครื่องมือ
- สำหรับมุมมองแบบฝังจาก Tableau Cloud หรือ Tableau Server ให้ดำเนินการขอให้เจ้าของเนื้อหายกเลิกการซ่อนแถบเครื่องมือโดยใช้[พารามิเตอร์ URL](https://help.tableau.com/v0.0/pro/desktop/th-th/embed_list.htm) “แถบเครื่องมือ”

เพียงเท่านี้คุณก็จะสามารถเริ่มทำการเปลี่ยนแปลงต่างๆ ใน Tableau และสามารถเลิกทำและทำซ้ำได้อย่างเต็มที่ตามที่คุณต้องการได้แล้ว!