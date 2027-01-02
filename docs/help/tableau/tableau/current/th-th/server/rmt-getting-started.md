---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7804a96d35d0ee4df3e046a0692696b7d27a7496fb16d690247e763e3b2dbb10
title: เริ่มใช้งาน Resource Monitoring Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eae55eb36a2908a6d88156d5b13b06949c2391f29339f6d74c999f23a49e7363
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เริ่มใช้งาน Resource Monitoring Tool ของ Tableau

บทความนี้จะช่วยให้คุณเริ่มใช้งาน Resource Monitoring Tool ของ Tableau โดยมีลิงก์ไปยังบทความอื่นๆ เกี่ยวกับข้อมูลที่จำเป็นต่อการเตรียมตัวก่อนการติดตั้ง Resource Monitoring Tool รวมถึงลิงก์เพื่ออัปเกรดและแหล่งข้อมูลที่เป็นประโยชน์อื่นๆ

เพื่อความสอดคล้องกับค่านิยมความเท่าเทียมของบริษัทของเรา เราได้เปลี่ยนการใช้คำศัพท์ที่ไม่แบ่งแยกเท่าที่เป็นไปได้ เนื่องจากการเปลี่ยนแปลงคำศัพท์บางคำในตำแหน่งต่าง ๆ อาจก่อให้เกิดการเปลี่ยนแปลงอย่างชัดเจน เราจึงใช้คำศัพท์เดิม ดังนั้นคุณจึงอาจเห็นคำศัพท์เหล่านั้นในคำสั่งและตัวเลือก CLI, โฟลเดอร์การติดตั้ง, ไฟล์การกำหนดค่า และอินสแตนซ์อื่น ๆ ต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [เกี่ยวกับความช่วยเหลือของ Tableau](https://help.tableau.com/current/tableau/th-th/about-tableau-help.htm)

## ก่อนการติดตั้ง

### ความเข้ากันได้ของผลิตภัณฑ์ Tableau Server

Resource Monitoring Tool สามารถติดตั้งเพื่อตรวจสอบเวอร์ชัน Tableau Server ที่รองรับได้

ตารางด้านล่างแสดงเวอร์ชัน ที่ทำงานร่วมกันได้ระหว่าง Resource Monitoring Tool(RMT) และ Tableau Server

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>เวอร์ชัน RMT</th><th>การรองรับระบบปฏิบัติการ</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> เวอร์ชัน</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### ความเข้ากันได้ของเซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) และเอเจนต์

โดยทั่วไป เราจะแนะนำให้คุณติดตั้งเซิร์ฟเวอร์ RMT และเอเจนต์เวอร์ชันเดียวกัน เพื่อให้มั่นใจว่าจะสามารถทำงานร่วมกันได้ หากคุณมีเอเจนต์ที่เป็นเวอร์ชันที่ไม่สามารถทำงานได้กับเวอร์ชันของเซิร์ฟเวอร์ RMT จะมีการบันทึกเหตุการณ์วิกฤต หากต้องการข้อมูลเพิ่มเติม โปรดดู [เหตุการณ์ของเอเจนต์](https://help.tableau.com/current/server/th-th/rmt-incidents-agents-unlicensed.htm)

### แนวคิดและคำศัพท์

ทำความคุ้นเคยกับแนวคิดและคำศัพท์ที่ใช้ในหัวข้อ Resource Monitoring Tool หากต้องการข้อมูลเพิ่มเติม โปรดดู [แนวคิด](https://help.tableau.com/current/server/th-th/rmt-concepts.htm)

### สถาปัตยกรรมการติดตั้ง

Resource Monitoring Tool มีสององค์ประกอบหลัก ได้แก่ เซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) และเอเจนต์ เซิร์ฟเวอร์ RMT ควรจะติดตั้งอยู่บนเครื่องเอง และติดตั้งเอเจนต์บนแต่ละโหนดของคลัสเตอร์ Tableau Server ของคุณ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสถาปัตยกรรมการติดตั้ง โปรดดู [ติดตั้ง Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server/th-th/rmt-admin-installation.htm)

มุมมองระดับสูงของการตั้งค่า Resource Monitoring Tool แผนผังแสดงคลัสเตอร์ Tableau Server แบบสามโหนด

![แผนภาพแสดงความสัมพันธ์ระหว่างเซิร์ฟเวอร์หลักและคลัสเตอร์เซิร์ฟเวอร์ Tableau สำหรับทั้งการผลิตและการพัฒนา/การทดสอบ](/tableau/current/th-th/server/th-th/Img/rmt-setup-architecture.png)

### ข้อกำหนดฮาร์ดแวร์ขั้นต่ำและที่แนะนำสำหรับ Resource Monitoring Tool

Resource Monitoring Tool จัดการการประมวลผล การรวมข้อมูล การจัดเก็บ และอินเทอร์เฟซเว็บทั้งหมดในข้อมูลการตรวจที่รวบรวมมาจากการติดตั้ง Tableau Server ของคุณ ในการใช้งานการผลิต เครื่องที่คุณติดตั้ง Resource Monitoring Tool ควรจะตรงตามคำแนะนำฮาร์ดแวร์ขั้นต่ำ หรือสูงกว่า ดูข้อมูลเพิ่มเติมได้ที่ [ข้อกำหนดฮาร์ดแวร์ขั้นต่ำและที่แนะนำสำหรับ Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server/th-th/rmt-min-hardware-req.htm)

### รายการตรวจสอบก่อนการติดตั้ง Resource Monitoring Tool

ก่อนที่คุณจะติดตั้ง Resource Monitoring Tool ให้ตรวจสอบรายการการดำเนินการเหล่านี้และดำเนินการตามขั้นตอนที่จำเป็น: [รายการตรวจสอบก่อนการติดตั้ง - Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server/th-th/rmt-install-checklist.htm)

## การอัปเกรด Resource Monitoring Tool

โปรดดู คำแนะนำเกี่ยวกับวิธีอัปเกรด Resource Monitoring Tool ที่ [การอัปเกรด Resource Monitoring Tool](https://help.tableau.com/current/server/th-th/rmt-admin-upgrade.htm)

## แก้ปัญหา

โปรดตรวจสอบ [การแก้ปัญหา Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server/th-th/rmt-faq.htm) เพื่อดูคำตอบของคำถามที่พบบ่อยก่อนติดต่อฝ่ายสนับสนุน

## บทความอื่นๆ ในส่วนนี้