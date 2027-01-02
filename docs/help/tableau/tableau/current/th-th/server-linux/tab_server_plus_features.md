---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b19cb4607f6995876c6a56a178e6477c6a4d177b60fc67b6ecb42bb696815b4
title: เกี่ยวกับ Tableau Server+
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/tab_server_plus_features.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/tab_server_plus_features.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 978fe0f2f7187914c26a06beb241ce8193f60b8f1eb8a6c51f09ce1a98445a61
description: Tableau Server+ เป็นแพ็กเกจซอฟต์แวร์ขั้นสูงของเราที่จะช่วยให้คุณสำรวจและจัดการข้อมูลได้เร็วขึ้นด้วย Tableau ServerTableau Server+ มี Tableau Agent ในการเขียน, Premier Success และการปรับใช้แบบขยาย (สภาพแวดล้อมการใช้งานจริง 1 รายการและสภาพแวดล้อมที่ไม่ได้ใช้งานจริงเพิ่มเติมสูงสุด 6 รายการสำหรับการทดสอบ)นอกจากนี้ยังทำให้ง่ายต่อการซื้อความสามารถที่จำเป็นสำหรับองค์กรที่ต้องการข้อมูลขั้นสูงและตัวเลือกการจัดการการปรับใช้
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Tableau Server+

Tableau Server+ เป็นแพ็กเกจซอฟต์แวร์ขั้นสูงของเราที่จะช่วยให้คุณสำรวจและจัดการข้อมูลได้เร็วขึ้นด้วย Tableau ServerTableau Server+ มี Tableau Agent ในการเขียน, Premier Success และการปรับใช้แบบขยาย (สภาพแวดล้อมการใช้งานจริง 1 รายการและสภาพแวดล้อมที่ไม่ได้ใช้งานจริงเพิ่มเติมสูงสุด 6 รายการสำหรับการทดสอบ)นอกจากนี้ยังทำให้ง่ายต่อการซื้อความสามารถที่จำเป็นสำหรับองค์กรที่ต้องการข้อมูลขั้นสูงและตัวเลือกการจัดการการปรับใช้

## ใบอนุญาต Tableau Server+

ตั้งแต่เดือนกรกฎาคม 2026 เป็นต้นไป Tableau Server+ จําหน่ายในสองรุ่น ได้แก่

- Tableau Server รุ่นตามบทบาท
    
    รุ่นตามบทบาทนั้นจำหน่ายในรูปแบบการให้สิทธิ์อนุญาตตามบทบาทของผู้ใช้แต่ละราย ได้แก่ Creator, Explorers และ Viewerแบบจำลองนี้มีโครงสร้างตามบทบาทเฉพาะภายในองค์กร โดยแต่ละบทบาทต้องการระดับการทำงานที่แตกต่างกันเมื่อใช้ Tableau Server+ ใบอนุญาตตามบทบาทแต่ละรายการจะรวมถึง Data Management, Advanced Management และ eLearning สำหรับ Creator และ Explorer
- Tableau Server Core Edition
    
    รุ่น Core เป็นแบบตามความจุและวางขายแบบเพิ่มทีละ 8 คอร์ และรวม Advanced Management และ Data Management ไว้ในใบอนุญาต

## ตารางฟีเจอร์ Tableau Server+

ตารางต่อไปนี้แสดงรายการฟีเจอร์ที่มาพร้อมกับใบอนุญาตรุ่น Tableau Server+ความพร้อมใช้งานของฟีเจอร์ด้านล่างนี้มีไว้สำหรับ Creatorฟังก์ชันที่ใช้งานได้ระหว่าง Creator, Explorer และ Viewer มีความแตกต่างกัน

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 286px;"><col></colgroup><tbody><tr><td>ฟีเจอร์</td><td>คำอธิบาย</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/default.htm" target="_blank" title="ความช่วยเหลือของ Tableau">การเขียน Tableau</a></td><td>ใช้ <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> หรือการเขียนเว็บของ Tableau บน Tableau Server เพื่อสร้าง ทำงานร่วมกัน และแชร์ข้อมูลเชิงลึกเกี่ยวกับข้อมูลของคุณTableau ช่วยให้คุณระบุและแก้ไขปัญหา หรือเน้นการค้นพบที่สำคัญด้วยภาพและเข้าใจง่าย</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/dashboard_narratives_overview.htm" target="_blank" title="ความช่วยเหลือของ Tableau">Tableau Agent ในแดชบอร์ด</a></td><td>ใช้ Tableau Agent ในแดชบอร์ดเพื่อวิเคราะห์แดชบอร์ดของคุณและสร้างสรุปภาพรวมAgent สามารถสร้างสรุปข้อมูลเชิงลึกตามแผนภูมิในแดชบอร์ด ซึ่งช่วยให้คุณถามคำถามเกี่ยวกับข้อมูลของคุณโดยใช้ภาษาที่เป็นธรรมชาติ<p>หากต้องการข้อมูลเกี่ยวกับการกำหนดค่า Tableau Agent ในแดชบอร์ด โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/sites_gai_server.htm" class="xref">เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ</a></p></td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/tableau-studio.htm">Tableau Studio</a></td><td>ใช้ Tableau Studio เพื่อเขียนด้วย Tableau Agent ใน Tableau DesktopTableau Studio มีหน้าเริ่มต้นและเมนูเชื่อมต่อที่ออกแบบใหม่ และ Tableau Agent ช่วยให้คุณสร้างและปรับแต่งการแสดงเป็นภาพ แก้ปัญหาการคำนวณ และสร้างส่วนขยายโดยใช้ภาษาที่เป็นธรรมชาติ<br>Tableau Studio ต้องใช้ Tableau Desktop เวอร์ชัน 2026.3.1 และ Tableau Server เวอร์ชัน 2026.3 ขึ้นไปหากต้องการข้อมูลเกี่ยวกับการเริ่มต้นใช้งาน โปรดดูที่<a href="https://help.tableau.com/current/pro/desktop/th-th/tableau-studio.htm">เริ่มต้นใช้งาน Tableau Studio</a>หากต้องการข้อมูลเกี่ยวกับการเปิดใช้งาน Tableau Agent โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/sites_gai_server.htm" class="xref">เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ</a></td></tr><tr><td><a href="https://help.tableau.com/current/prep/th-th/prep_welcome.htm" target="_blank" title="ความช่วยเหลือของ Tableau Prep">Tableau Prep</a></td><td>Tableau Prep เป็นเครื่องมือเตรียมข้อมูลสำหรับการล้าง จัดรูปแบบ และรวมข้อมูลเพื่อการวิเคราะห์</td></tr><tr><td><a href="https://www.tableau.com/th-th/learn/training/elearning-courses" target="_blank" title="Tableau eLearning">eLearning</a></td><td>เส้นทางการเรียนรู้ของ Tableau ในการฝึกอบรมตามบทบาทช่วยให้ทราบถึงความเชี่ยวชาญด้วยเนื้อหาการฝึกอบรมล่าสุดของ Tableauการประเมินช่วยให้คุณประเมินจุดที่คุณอยู่ในเส้นทางการเรียนรู้ และทำให้คุณมั่นใจในทักษะใหม่ๆเร่งกระบวนการเตรียมความพร้อมสำหรับพนักงานใหม่และช่วยให้ผู้ใช้ที่มีประสบการณ์มากขึ้นได้รับประโยชน์สูงสุดจากความสามารถของ Tableau</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/dm_overview.htm" target="_blank" class="xref">เกี่ยวกับ Data Management</a></td><td>Data Management คือคอลเลกชันของฟีเจอร์และความสามารถที่ช่วยให้ลูกค้าจัดการเนื้อหาและแอสเซทข้อมูลของ Tableau ในสภาพแวดล้อม Tableau Server ได้</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/itm_intro.htm" class="xref">เกี่ยวกับ Tableau Advanced Management ใน Tableau Server</a></td><td>Advanced Management คือชุดฟีเจอร์และความสามารถที่ออกแบบมาเพื่อเพิ่มความสามารถด้านความปลอดภัย จัดการ และการปรับขนาดให้กับ Tableau Server</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/server-in-container_prebuilt-image.htm" class="xref">อิมเมจ Docker ที่สร้างไว้ล่วงหน้าของ Tableau Server</a></td><td>ใช้ประโยชน์จากอิมเมจ Docker ที่สร้างไว้ล่วงหน้าสำหรับ <span class="mc-variable Variables.ProductName variable">Tableau Server</span> ในคอนเทนเนอร์แทนที่จะสร้างอิมเมจด้วยตนเองโดยใช้เครื่องมือตั้งค่าและตัวติดตั้ง Tableau Server คุณสามารถดาวน์โหลดอิมเมจเหล่านี้ได้โดยตรง(พร้อมใช้งานสำหรับ Server บน Linux เท่านั้น)</td></tr><tr><td><a href="https://www.salesforce.com/services/success-plans/overview/premier-success-plans/" target="_blank" alt="Link to Salesforce  Premier Success Plans web page">Premier Success</a></td><td>แผน Premier Success ช่วยให้คุณเริ่มต้นได้อย่างมีประสิทธิภาพ ขยายธุรกิจ และรับประโยชน์มากขึ้นจาก Salesforce พร้อมคำแนะนำจากผู้เชี่ยวชาญและการสนับสนุนแบบด่วน</td></tr></tbody></table>