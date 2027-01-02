---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6654809375fbdc9e5c762afef8374c6fd8f3721318592040d8e510aca3eaa560
title: เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7411ca114a173130785e14dd5c6549d5ab175b0fb218148fb7256fc844779555
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL

ตั้งแต่เวอร์ชัน 2026.3.0 Tableau Server ติดตั้งบริการที่ต้องใช้ส่วนขยาย PostgreSQL แบบโอเพนซอร์สที่เรียกว่าส่วนขยาย pgvectorต้องติดตั้งส่วนขยายนี้ที่ระดับระบบปฏิบัติการของคอมพิวเตอร์ที่ใช้ PostgreSQL และหากมี Tableau Administration Service จะเปิดใช้งานใน PostgreSQ ระหว่างการติดตั้งหรือการอัปเกรดหัวข้อนี้สรุปขั้นตอนที่คุณต้องทำ (หากมี) เมื่อติดตั้งหรืออัปเกรด Tableau Server

## แนวทางทั่วไปสำหรับการติดตั้งหรือการอัปเกรด Tableau Server

ในสถานการณ์การติดตั้งหรืออัปเกรดส่วนใหญ่ ไม่จำเป็นต้องมีขั้นตอนหรือการดำเนินการเพิ่มเติมกรณีเดียวที่คุณจะต้องดำเนินการพิเศษมีดังนี้

- การติดตั้งใหม่หรือการอัปเกรดที่มีที่เก็บภายนอกซึ่งใช้ Azure หรือการติดตั้ง PostgreSQL แบบสแตนด์อโลนสำหรับที่เก็บภายนอก ดังนี้
    
    - การใช้ Azure สำหรับที่เก็บภายนอก
        
        หากใช้ Azure คุณต้องตรวจสอบให้แน่ใจว่าส่วนขยาย pgvector พร้อมใช้งานในระดับระบบปฏิบัติการและเข้าถึงได้ในรายการที่อนุญาตของเซิร์ฟเวอร์ PostgreSQL ก่อนติดตั้ง Tableau Serverหากต้องการข้อมูลเพิ่มเติม โปรดดูเอกสารประกอบใน [ที่เก็บ GitHub โอเพนซอร์ส pgvector](https://github.com/pgvector/pgvector) และเอกสารประกอบของ Azure เพื่อดูรายละเอียดเพิ่มเติม
        
        หรือ
    - การใช้อินสแตนซ์ PostreSQL แบบสแตนด์อะโลนสำหรับที่เก็บภายนอก
        
        หากใช้ที่เก็บภายนอกแบบสแตนด์อโลน ขั้นตอนจะขึ้นอยู่กับประเภทและเวอร์ชันของ PostgreSQL ที่คุณมีดูเอกสารประกอบสำหรับ PostgreSQL รุ่นเฉพาะของคุณและเอกสารประกอบใน [ที่เก็บ GitHub โอเพนซอร์สของ pgvector](https://github.com/pgvector/pgvector)

สถานการณ์การติดตั้งและการอัปเกรดอื่นๆ ทั้งหมดไม่จำเป็นต้องมีขั้นตอนเพิ่มเติมทำตามขั้นตอนปกติสำหรับองค์กรของคุณดังนี้

- [ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm)
- [ติดตั้ง Tableau Server กับที่เก็บ PostgreSQL ภายนอก](https://help.tableau.com/current/server-linux/th-th/server_external_repo_new_install.htm)
- [อัปเกรดภาพรวม Tableau Server](https://help.tableau.com/current/server-linux/th-th/upgrade.htm)
- [อัปเกรด Tableau Server ที่ใช้ที่เก็บภายนอกให้เป็น PostgreSQL เวอร์ชันหลักตัวใหม่](https://help.tableau.com/current/server-linux/th-th/server_external_repo_upgrade_postgres.htm)

## ความเข้ากันได้กับผลิตภัณฑ์

ตารางด้านล่างจะแสดงรายการเวอร์ชันของ PostgreSQL ที่รองรับ Tableau Serverใช้ตารางนี้เพื่อกำหนดเวอร์ชันของ PostgreSQL ที่จะติดตั้งให้กับที่เก็บภายนอกของคุณ

**หมายเหตุ:** เวอร์ชันสูงสุดที่เข้ากันได้สำหรับเวอร์ชัน Tableau Server ใดๆ คือเวอร์ชันหลักขั้นต่ำหรือการอัปเดตเพียงเล็กน้อยสำหรับเวอร์ชันนั้นตัวอย่างเช่น หากเวอร์ชันขั้นต่ำที่เข้ากันได้กับ PostgreSQL คือ 17.7 เวอร์ชันสูงสุดที่เข้ากันได้คือ 17.x โดยที่ <x> เท่ากับหรือสูงกว่า 7

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>เวอร์ชันของ Tableau Server</th><th>เวอร์ชันที่เข้ากันขั้นต่ำได้กับ PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Tableau Server สามารถอัปเกรดและกำหนดค่า Tableau Server ได้