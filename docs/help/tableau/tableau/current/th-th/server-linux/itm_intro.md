---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3f126b4cced670c57e20f92a290b3fcbe1b7f55a40f26f785a266d71dc3cebc
title: เกี่ยวกับ Advanced Management
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/itm_intro.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59e9d5fc5bf968f7e38e84c5dd6eb6c62175058817fc63ae957b493dc11905a8
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Tableau Advanced Management ใน Tableau Server

**สำคัญ:** ตั้งแต่ 16 กันยายน 2024 เป็นต้นไป Advanced Management จะไม่พร้อมใช้งานเป็นตัวเลือกเสริมอิสระอีกต่อไป ความสามารถ Advanced Management จะใช้งานได้เฉพาะในกรณีที่คุณซื้อ Advanced Management ไว้ก่อนหน้านี้ หรือหากคุณซื้อใบอนุญาตบางรายการ ไม่ว่าจะเป็น Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle (มีให้สำหรับ Tableau Cloud) หรือ Tableau Enterprise หรือ Tableau Server+ (มีให้สำหรับ Tableau Server)

Tableau Advanced Management คือชุดรวมฟีเจอร์สำหรับ Tableau Server ซึ่งมีความสามารถด้านการรักษาความปลอดภัย การบริหารจัดการ และการขยายขนาดที่ปรับปรุง ความสามารถ Advanced Management จะพร้อมให้คุณใช้งานหากคุณมี Tableau Enterprise

**หมายเหตุ:** Tableau Advanced Management ประกอบด้วยฟีเจอร์ Tableau Server หลายฟีเจอร์ และเครื่องมือที่ติดตั้งแยกสองอัน: Content Migration Tool ของ Tableau และ Resource Monitoring Tool ของ Tableau หากต้องการข้อมูลเพิ่มเติม โปรดดู [ตารางฟีเจอร์](#feature_table) ที่อยู่ท้ายหัวข้อนี้

## ข้อกำหนดการให้สิทธิ์อนุญาต Advanced Management

Advanced Management มีการให้สิทธิ์อนุญาตตามการปรับใช้บน Tableau Server ซึ่งเป็นได้ทั้งแบบตามผู้ใช้หรือแบบตามคอร์ การปรับใช้มาพร้อมการติดตั้ง Tableau Server โปรดักชันที่ได้ใบอนุญาตหนึ่งรายการ และการติดตั้ง Tableau Server แบบไม่ใช่โปรดักชันแต่รองรับการติดตั้งแบบโปรดักชันที่ได้รับใบอนุญาตสองรายการ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ โปรดดู[เอกสาร EULA](https://mkt.tableau.com/files/Documentation.pdf?_ga=2.77356117.133433043.1563398594-1734029830.1510592172)

- Advanced Management สามารถเปิดใช้งานได้เฉพาะในการปรับใช้ Tableau Server แบบมีใบอนุญาต หมายความว่า Tableau Server ของคุณจะต้องเปิดใช้งานด้วยคีย์ที่ถูกต้องซึ่งเป็นแบบ User-Based หรือ Core-Based ก่อนที่จะใช้งานคีย์ผลิตภัณฑ์ Advanced Management หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้ความสามารถ Advanced Management และรับคีย์ผลิตภัณฑ์ โปรดติดต่อผู้จัดการบัญชีของคุณ
- เมื่อคีย์ผลิตภัณฑ์เปิดใช้งานอยู่ คุณสามารถใช้ฟีเจอร์ทั้งหมดที่รวมอยู่ใน Advanced Management
- เมื่อคีย์ผลิตภัณฑ์ Advanced Management ถูกลบหรือปิดใช้งาน คุณจะไม่สามารถใช้งานฟีเจอร์ที่จำเป็นต้องมีใบอนุญาต Advanced Management ที่ถูกต้องได้ ข้อมูลใดๆ ที่เกี่ยวข้องจะไม่ถูกลบออก สิ่งที่เกิดขึ้นเมื่อใบอนุญาตหมดอายุสำหรับแต่ละฟีเจอร์อาจแตกต่างกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์แต่ละรายการ โปรดใช้ลิงก์ในตารางด้านล่าง

ตารางต่อไปนี้แสดงรายการฟีเจอร์ที่มีอยู่และจำเป็นต้องมีใบอนุญาต Advanced Management ที่ถูกต้อง:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>ฟีเจอร์</th><th>คำอธิบาย</th><th>ข้อกำหนดในการใช้ฟีเจอร์</th><th>เวอร์ชัน</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/rmt-intro.htm" class="xref">เกี่ยวกับ Resource Monitoring Tool ของ Tableau</a></td><td>ให้ข้อมูลภาพรวมเกี่ยวกับสถานะของ <span class="mc-variable Variables.ProductName variable">Tableau Server</span> ที่สมบูรณ์  ด้วย <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> คุณสามารถระบุปัญหาที่ทำให้โหลดช้า แยกข้อมูลล้มเหลว และปัญหาสำคัญอื่นๆ คุณจะสามารถจัดการกับปัญหาที่ส่งผลกระทบต่อประสบการณ์ของผู้ใช้ได้แบบเชิงรุก</td><td>การติดตั้ง <span class="mc-variable Variables.ProductName variable">Tableau Server</span> ที่คุณกำลังตรวจสอบต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td><p>มีให้ใช้งานในเวอร์ชัน 2019.3 เป็นต้นไป</p><p>การสนับสนุน Linux เริ่มใช้ได้ในเวอร์ชัน 2020.4</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/cmt-intro.htm" class="xref">เกี่ยวกับ Content Migration Tool ของ Tableau</a></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> เป็นวิธีที่ง่ายในการคัดลอกหรือย้ายเนื้อหาระหว่างโปรเจค Tableau Server ไซต์ และการปรับใช้ คุณสามารถทำสิ่งนี้ระหว่างโปรเจคบนการติดตั้ง Tableau Server ที่แยกกัน (ตัวอย่างเช่น ระหว่างอินสแตนซ์การพัฒนาของ Tableau Server และอินสแตนซ์โปรดักชันของ Tableau Server) หรือระหว่างโปรเจคบนการติดตั้ง Tableau Server เดียว</td><td><ul><li>ทั้ง Tableau Server ต้นทาง (เซิร์ฟเวอร์ที่คุณย้ายเนื้อหาจาก) และ Tableau Server ปลายทาง (เซิร์ฟเวอร์ที่คุณย้ายเนื้อหาไปยัง) จะต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</li><li>Content Migration Tool ต้องติดตั้งบน Microsoft Windows เวอร์ชันที่รองรับ .NET 4.6.1 (Windows 7 ขึ้นไป, Windows Server 2008R2 หรือใหม่กว่า)</li></ul></td><td>พร้อมใช้งานในเวอร์ชัน 2019.3 และใหม่กว่า</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/activity_log_overview.htm" class="xref">บันทึกกิจกรรม</a></td><td>บันทึกกิจกรรมจะเขียนเหตุการณ์บันทึกไปยังโฟลเดอร์บันทึก vizportal บนฮาร์ดไดรฟ์ในเครื่องสำหรับการวิเคราะห์และการตรวจสอบเพิ่มเติม</td><td><p>Tableau Server จะต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</p></td><td>พร้อมใช้งานในเวอร์ชัน 2022.3 และใหม่กว่า</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/server_external_repo.htm" class="xref">ที่เก็บภายนอกของ Tableau Server</a></td><td>อนุญาตให้คุณปรับใช้ที่เก็บของ Tableau Server ที่อยู่นอก Tableau Server ได้  ที่เก็บของ Tableau Server เป็นฐานข้อมูล PostgreSQL ที่จัดเก็บข้อมูลเกี่ยวกับการโต้ตอบของผู้ใช้ทั้งหมด การรีเฟรชการแยกข้อมูล และอื่นๆ</td><td>Tableau Server ที่ใช้ที่เก็บภายนอกต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td><p>พร้อมใช้งานในเวอร์ชัน 2019.3 และใหม่กว่า</p><p>- AWS ที่รองรับใน Tableau Server เวอร์ชัน 2019.3 และใหม่กว่า</p><p>- Azure ที่รองรับใน Tableau Server เวอร์ชัน 2020.4 และใหม่กว่า</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/server_node_roles.htm" class="xref">การจัดปริมาณงานผ่านบทบาทโหนด</a></td><td>เมื่อใช้บทบาทโหนด คุณสามารถกำหนดค่าตำแหน่งที่จะประมวลผลเวิร์กโหลดบางประเภทในการติดตั้ง Tableau Server ของคุณ ฟีเจอร์บทบาทโหนดช่วยให้คุณสามารถทุ่มเททรัพยากรและเพิ่มทรัพยากรให้กับเวิร์กโหลดบางอย่างเป็นการเฉพาะได้ (เช่น การรีเฟรชการแยกข้อมูล การสมัครใช้งาน)</td><td>Tableau Server จะต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</td><td>พร้อมใช้งานในเวอร์ชัน 2019.3 และใหม่กว่า</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/security_kms.htm" class="xref">ระบบการจัดการคีย์ Tableau Server</a></td><td>มอบคุณสมบัติการทำงานเพิ่มเติมเพื่อกำหนดค่า Tableau Server ให้ใช้งาน AWS เป็น KMS สำหรับการเข้ารหัสข้อมูลแยก</td><td>Tableau Server ต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</td><td><p>พร้อมใช้งานในเวอร์ชัน 2019.3 และใหม่กว่า</p><p>- AWS ที่รองรับใน Tableau Server เวอร์ชัน 2019.3 และใหม่กว่า</p><p>- Azure ที่รองรับใน Tableau Server เวอร์ชัน 2021.1 และใหม่กว่า</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/server_external_filestore_storage.htm" class="xref">ที่จัดเก็บไฟล์ภายนอกของ Tableau Server</a></td><td>ช่วยให้คุณใช้ที่เก็บข้อมูลบนเครือข่าย (NAS) เป็นที่จัดเก็บไฟล์ของคุณ วิธีนี้ช่วยลดความจำเป็นที่จะต้องใช้งานที่จัดเก็บไฟล์ภายใน Tableau Server ของคุณ</td><td>Tableau Server ต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</td><td>พร้อมใช้งานในเวอร์ชัน 2020.1 และใหม่กว่า</td></tr><tr><td>ขีดจำกัดทรัพยากร Tableau Backgrounder</td><td>ตัวจัดการขีดจำกัดทรัพยากรของ Tableau Server จะติดตามการใช้ทรัพยากรของแบ็กกราวเดอร์ที่เกี่ยวข้องกับขีดจำกัดทรัพยากรที่ตั้งค่าไว้ เพื่อให้แน่ใจว่ามีการใช้ขีดจำกัดทรัพยากรอย่างถูกต้อง</td><td>Tableau Server ต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</td><td>พร้อมใช้งานในเวอร์ชัน 2022.1 และใหม่กว่า</td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/server_tsig_overview.htm" class="xref">เกตเวย์อิสระของ Tableau Server</a></td><td>เกตเวย์อิสระของ Tableau Server ช่วยให้คุณติดตั้งพร็อกซีแบบย้อนกลับที่จัดการโดย Tableau Server บนคอมพิวเตอร์แยกได้ ติดตั้งเกตเวย์อิสระใน DMZ ของคุณ เพื่อให้ความปลอดภัยกับการติดตั้ง Server และข้อมูลทั้งหมดของคุณ เกตเวย์อิสระสามารถใช้ในการกำหนดค่าหลายแบบ และสามารถขยายขนาดเพื่อให้ตรงกับความต้องการเชื่อมต่อของไคลเอนต์ของคุณได้</td><td>Tableau Server ต้องมีใบอนุญาต <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ที่ถูกต้อง</td><td>พร้อมใช้งานในเวอร์ชัน 2022.1 และใหม่กว่า</td></tr></tbody></table>

## เปิดใช้งานคีย์ผลิตภัณฑ์ Advanced Management

ใบอนุญาต Advanced Management นำมาใช้กับการติดตั้ง Tableau Server และสามารถใช้สำหรับทั้งการติดตั้งแบบ User-Based และ Core-Based

ต่อไปนี้คือวิธีเปิดใช้งาน Advanced Management สำหรับการติดตั้ง Tableau Server ของคุณแบบรวบรัด

ใช้เว็บอินเทอร์เฟซของ TSM

1. เปิด TSM ในเบราว์เซอร์:
    
    https://<tsm-computer-name>:8850
2. คลิก**การให้สิทธิ์อนุญาต**บนแท็บ**การกำหนดค่า** คลิก **เปิดใช้งานใบอนุญาต**
3. ป้อนหรือคัดลอกคีย์ผลิตภัณฑ์ Advanced Management ของคุณ และคลิก **เปิดใช้งาน**
4. ในหน้า **ลงทะเบียน** ให้ใส่ข้อมูลการลงทะเบียนของคุณ และคลิก **ลงทะเบียน**
5. ทำตามข้อความแจ้งและรีสตาร์ท Tableau Server หลังจากลงทะเบียนเสร็จสิ้น
    
    **หมายเหตุ:** หากเป็นการติดตั้ง Tableau Server ใหม่ และคุณได้เปิดใช้งานคีย์ Advanced Management ก่อนใช้งานคีย์ผลิตภัณฑ์ Tableau Server คุณจะเห็นข้อความข้อผิดพลาด อย่างไรก็ตาม คุณสามารถติดตั้งต่อและใช้คีย์ผลิตภัณฑ์ Tableau Server โดยใช้ขั้นตอนเดียวกับที่อธิบายข้างต้นได้

ใช้ TSM CLI

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหมดในคลัสเตอร์ Tableau Server
2. ใช้งานคำสั่งต่อไปนี้กับคีย์ผลิตภัณฑ์ Advanced Management ของคุณเพื่อเปิดใช้งานใบอนุญาต:
    
    `tsm licenses activate -k <server-management-add-on-product key>`
    
    **หมายเหตุ:** หากเป็นการติดตั้ง Tableau Server ใหม่ ให้ใช้งานคำสั่งสองครั้ง ครั้งแรกด้วยคีย์ผลิตภัณฑ์ Tableau Server จากนั้นด้วยคีย์ผลิตภัณฑ์ Advanced Management
3. เริ่มใช้การตั้งค่าและรีสตาร์ท Server:
    
    `tsm pending-changes apply`

### ใครสามารถดำเนินการนี้ได้บ้าง

เฉพาะผู้ดูแลระบบ Server สามารถเปิดใช้งานคีย์ใบอนุญาต Advanced Management ได้

## บทความอื่นๆ ในส่วนนี้