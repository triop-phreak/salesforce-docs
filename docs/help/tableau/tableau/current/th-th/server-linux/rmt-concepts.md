---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea0cc70f2b03abb10ccaec6bb2d9fa3688bd645ba39441c79a266a8a516558fb
title: แนวคิด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a339f1254a382207e61f9894c9ce55eb7a2a2754b7619540473df180552f3d22
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวคิด

เอกสารนี้จะอธิบายสั้นๆ เกี่ยวกับแนวคิดหลักของ Resource Monitoring Tool ของ Tableau และจะให้คำนิยามคำศัพท์บางคำที่อาจเห็นบ่อยๆ

เพื่อความสอดคล้องกับค่านิยมความเท่าเทียมของบริษัทของเรา เราได้เปลี่ยนการใช้คำศัพท์ที่ไม่แบ่งแยกเท่าที่เป็นไปได้ อย่างไรก็ตาม คุณอาจเห็นคำศัพท์เหล่านั้นในคำสั่งและตัวเลือก CLI และอินสแตนซ์อื่นๆ ต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [เกี่ยวกับความช่วยเหลือของ Tableau](https://help.tableau.com/current/tableau/th-th/about-tableau-help.htm)

## เอเจนต์

เอเจนต์ Resource Monitoring Tool เรียกใช้บริการในพื้นหลังบน Tableau Server แต่ละตัวของคุณ โดยจะต้องติดตั้งบนโหนดทั้งหมดในการติดตั้ง Tableau Server ที่คุณต้องการตรวจสอบ

เอเจนต์เป็นกระบวนการขนาดเล็กที่ตรวจสอบกิจกรรมและประสิทธิภาพทั่วไปของ Tableau สำหรับเซิร์ฟเวอร์ที่ติดตั้งอยู่ ซึ่งจะรายงานรายละเอียดกลับไปที่เซิร์ฟเวอร์ Resource Monitoring Tool

## เซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT)

เซิร์ฟเวอร์ Resource Monitoring Tool โฮสต์เว็บแอปพลิเคชันที่ผู้ใช้โต้ตอบด้วย และยังทำขั้นตอนที่ดำเนินการในพื้นหลังโดยส่วนใหญ่ด้วย เพื่อตรวจเทียบและตรวจข้อมูลจากเอเจนต์ เราจะใช้คำว่า **เซิร์ฟเวอร์ RMT** เพื่อกล่าวถึงองค์ประกอบนี้

## สภาพแวดล้อม

_สภาพแวดล้อม_ คือคำที่ใช้เพื่อกล่าวถึงการติดตั้ง Tableau Server แบบโหนดเดี่ยว หรือคลัสเตอร์ Tableau Server ในอินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT แต่ละโหนดของ Tableau Server จะเรียกว่า **เซิร์ฟเวอร์**

Resource Monitoring Tool สามารถตรวจสอบการติดตั้ง Tableau Server หลายครั้งได้ ตัวอย่างเช่น คุณอาจมี Tableau Server ทั้งแบบการผลิตและแบบการทดสอบ ใน Resource Monitoring Tool คุณสามารถสร้างสองสภาพแวดล้อมได้ (_การผลิต_ และ _การทดสอบ_) และตรวจสอบคลัสเตอร์ Tableau Server ทั้งสองนั้น

## สถานะสภาพแวดล้อม

_สถานะสภาพแวดล้อม_ แสดงสถานะของสภาพแวดล้อม Tableau ปัจจุบัน สถานะจะกำหนดโดยจำนวนและประเภทของเหตุการณ์และสถานะของกระบวนการต่างๆ ของ Tableau รายละเอียดต่อไปนี้จะอธิบายความหมายของคำศัพท์เหล่านี้ของแต่ละสถานะ

#### ใช้ได้

![ไอคอนแสดงความสำเร็จ](/tableau/current/th-th/server-linux/th-th/Img/rmt-env-status-ok.png)

ไม่มีคำเตือนหรือเหตุการณ์วิกฤตเกิดขึ้นในวันนี้ และปัจจุบันไม่มีกระบวนการที่ล้มเหลว

#### คำเตือน

![ไอคอนคำเตือน](/tableau/current/th-th/server-linux/th-th/Img/rmt-env-status-warning.png)

สภาพแวดล้อมอยู่ในสถานะ **คำเตือน** เมื่อเกิดเหตุการณ์ใดๆ ต่อไปนี้

- มีเหตุการณ์คำเตือนอย่างน้อยหนึ่งเหตุการณ์เกิดขึ้นในวันนี้
- กระบวนการ **ขาดสิทธิ์อนุญาต**
- กระบวนการ **ออฟไลน์**

#### วิกฤต

![ไอคอนไม่มี](/tableau/current/th-th/server-linux/th-th/Img/rmt-env-status-critical.png)

สภาพแวดล้อมอยู่ในสถานะ **วิกฤต** เมื่อเกิดเหตุการณ์ใดๆ ต่อไปนี้

- มีเหตุการณ์วิกฤตอย่างน้อยหนึ่งเหตุการณ์เกิดขึ้นในวันนี้
- เกตเวย์หลัก **ออฟไลน์**+
- อินสแตนซ์ของกระบวนการ **ขาดสิทธิ์อนุญาต**
- อินสแตนซ์ของกระบวนการ **ออฟไลน์**

## เซิร์ฟเวอร์

_เซิร์ฟเวอร์_ คือคำที่ใช้เพื่อกล่าวถึงแต่ละโหนดในการติดตั้ง Tableau Server ทุกเครื่องที่คุณติดตั้งเอเจนต์ Resource Monitoring Tool จะถือว่าเป็น _เซิร์ฟเวอร์_.