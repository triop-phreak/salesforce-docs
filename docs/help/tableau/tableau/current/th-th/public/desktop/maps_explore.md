---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0298ae67b3d8cc6e9a6f90273622ac4b9e1786ce5633f0c62c6b99dac80d5c6c
title: สำรวจข้อมูลในแผนที่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_explore.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5016804e4223f19fd3df937d3dbdb6f6650a8807c9f1736ad3323d4c433e18c8
description: Explore map data by selecting marks, panning, zooming, and searching locations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สำรวจข้อมูลในแผนที่

แผนที่ Tableau สามารถช่วยให้คุณค้นหาตำแหน่งที่ตั้งและวิเคราะห์ข้อมูลทั่วโลกได้อย่างรวดเร็ว คุณสามารถสำรวจและโต้ตอบกับมุมมองแผนที่ได้หลายวิธี คุณสามารถซูมเข้าและออก เลื่อนและเลือกเครื่องหมายด้วยแถบเครื่องมือของมุมมอง และแม้แต่ค้นหาตำแหน่งที่ตั้งทั่วโลกด้วยการค้นหาแผนที่ได้

![แถบเครื่องมือซูมบนแผนภูมิแผนที่](/tableau/current/th-th/public/desktop/th-th/Img/zoom_pan_maps_srvr.png)

หากคุณมองไม่เห็นแถบเครื่องมือของมุมมองหรือไอคอนค้นหาแผนที่ หรือคุณไม่สามารถเลื่อนหรือซูมได้ อาจเป็นเพราะผู้เขียนเวิร์กบุ๊กได้เลือกปรับแต่งว่าผู้อื่นสามารถมีปฏิสัมพันธ์กับมุมมองได้อย่างไรไว้

ผู้เขียนเวิร์กบุ๊กสามารถเลือกที่จะซ่อนแถบเครื่องมือของมุมมองและไอคอนค้นหาแผนที่ไม่ให้ปรากฏบนมุมมองได้ เช่นเดียวกัน ผู้เขียนเวิร์กบุ๊กสามารถเลือกที่จะปิดการเลื่อนและการซูมเพื่อควบคุมการมีปฏิสัมพันธ์ระหว่างคุณกับมุมมองได้

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ปรับแต่งวิธีที่ผู้คนโต้ตอบกับแผนที่ของคุณ](https://help.tableau.com/current/pro/desktop/th-th/maps_customize_interaction.htm)

## เลือกสัญลักษณ์ เลื่อน และซูม

คุณสามารถใช้แถบเครื่องมือของมุมมองที่มุมซ้ายบนของมุมมองในการเลือกสัญลักษณ์ เลื่อน และซูมเข้าและออกมุมมองแผนที่ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ซูมและเลื่อนมุมมอง และเลือกเครื่องหมาย](https://help.tableau.com/current/public/desktop/th-th/inspectdata_pan_zoom.htm)

## ค้นหาตำแหน่ง

คุณสามารถใช้ไอคอนค้นหาแผนที่ ![ไอคอนค้นหา](/tableau/current/th-th/public/desktop/th-th/Img/explore_maps5.png) ในการค้นหาตำแหน่งในมุมมองแผนที่ของคุณได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่าตัวเลือกการค้นหาในแผนที่](https://help.tableau.com/current/pro/desktop/th-th/maps_mapsearch.htm)

## ค้นหาตำแหน่งปัจจุบันของคุณ

หากคุณกำลังสำรวจมมุมองแผนที่บน Tableau Server หรือ Tableau Cloud คุณสามารถใช้ปุ่มค้นหาตำแหน่งของฉันเพื่อเลื่อนและซูมไปยังตำแหน่งปัจจุบันของคุณได้อย่างรวดเร็ว ในการทำเช่นนั้น ให้คลิกที่ไอคอนค้นหาแผนที่ที่มุมซ้ายบนของมุมมอง และจากนั้น ถัดจากกล่องค้นหาที่ปรากฏขึ้น ให้คลิกที่ปุ่มค้นหาตำแหน่งของฉัน

**หมายเหตุ**: การค้นหาตำแหน่งปัจจุบันของคุณนั้นไม่สามารถใช้ได้บน Tableau Desktop

![ปุ่มระบุตำแหน่งของฉัน](/tableau/current/th-th/public/desktop/th-th/Img/zoom_pan_maps_srvr2.png)

**หมายเหตุ:** เมื่อคุณคลิกที่ปุ่มค้นหาตำแหน่งของฉัน คุณอาจได้รับการแจ้งเตือนโดยเว็บเบราว์เซอร์เพื่อขออนุญาตให้ Tableau เข้าถึงเพื่อค้นหาตำแหน่งปัจจุบันของคุณ หากคุณบล็อกการเข้าถึง Tableau จะไม่สามารถซูมไปยังตำแหน่งปัจจุบันของคุณได้

## กลับไปยังมุมมองเริ่มต้น

หลังจากที่ซูมเข้าและออกที่มุมมอง หรือเลื่อนไปยังตำแหน่งใหม่แล้ว คุณสามารถกลับไปยังมุมมองเริ่มต้นของแผนที่ได้ ในการทำเช่นนั้น

บน Tableau Desktop ให้คลิกที่ปุ่มรีเซ็ตแกน ![ไอคอนหมุด](/tableau/current/th-th/public/desktop/th-th/Img/explore_maps4.png) ที่แถบเครื่องมือของมุมมอง

บน Tableau Desktop ให้คลิกที่ปุ่มซูมไปที่บ้าน ![ไอคอนบ้าน](/tableau/current/th-th/public/desktop/th-th/Img/explore_maps4_srv.png) ที่แถบเครื่องมือของมุมมอง

## บทความอื่นๆ ในส่วนนี้