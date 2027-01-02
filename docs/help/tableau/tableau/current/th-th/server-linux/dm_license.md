---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f81fcd1b7fd77a0a0a6f432eb881704cd1af5a02a5f408bb2b904aaa04b6aa
title: สิทธิ์อนุญาต Data Management
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 561e8d613e28c47d17acad5ca764ef552d484a0e22f67320fa35566bb1f77a63
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สิทธิ์อนุญาต Data Management

**สำคัญ:** ตั้งแต่ 16 กันยายน 2024 เป็นต้นไป Data Management จะไม่พร้อมใช้งานเป็นตัวเลือกเสริมอิสระอีกต่อไป ความสามารถ Data Management จะใช้งานได้เฉพาะในกรณีที่คุณซื้อ Data Management ไว้ก่อนหน้านี้ หรือหากคุณซื้อใบอนุญาตบางรายการ ไม่ว่าจะเป็น Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle (มีให้สำหรับ Tableau Cloud) หรือ Tableau Enterprise หรือ Tableau Server+ (มีให้สำหรับ Tableau Server)

Data Management จะมี Tableau Catalog Tableau Prep Conductor, การเชื่อมต่อแบบเสมือน และนโยบายข้อมูลรวมไว้ด้วยโดยรวมอยู่ในรุ่นต่อไปนี้

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

ติดต่อผู้จัดการบัญชีของคุณ (หรือไปที่หน้า[การกำหนดราคา](https://www.tableau.com/th-th/pricing/teams-orgs)ของ Tableau) สำหรับข้อมูลเพิ่มเติม

Data Management สามารถเปิดใช้งานบนการปรับใช้ Tableau Server ที่ได้รับใบอนุญาตเท่านั้นการปรับใช้จะรวมการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและใช้งานจริงและการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและไม่ได้ใช้งานจริงซึ่งรองรับการติดตั้งใช้งานจริงหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ โปรดดู[เอกสาร EULA](http://www.tableau.com/th-th/legal/Documentation)

## Tableau Prep Conductor

เมื่อคุณซื้อใบอนุญาต Enterprise หรือ Server+ คุณต้องเปิดใช้งาน Prep Conductor บน Tableau Serverหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งานและกำหนดค่า Tableau Prep Conductor บน Tableau Server](https://help.tableau.com/current/server-linux/th-th/prep_conductor_config_server_overview.htm)

- เมื่อ Data Management ทำงานและเปิดใช้งาน คุณสามารถจัดกำหนดการโฟลว์ใน Tableau Server หรือ Tableau Cloud และติดตามโฟลว์ได้
- เมื่อ Data Management ถูกลบออกหรือปิดใช้งาน หรือหากใบอนุญาตของ Data Management หมดอายุ จะส่งผลให้ความสามารถในการจัดกำหนดการโฟลว์ถูกปิดใช้งานไปด้วย
- หากใบอนุญาต Tableau Server หรือ Tableau Cloud ยังคงทำงานอยู่อย่างถูกต้อง คุณจะสามารถดาวน์โหลดโฟลว์ด้วย REST API ของ Tableau Server ได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[วิธีการของโฟลว์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_flow.htm)

## Tableau Catalog

หลังจากซื้อใบอนุญาต Enterprise หรือ Server+ คุณต้องเปิดใช้งาน Catalog บน Tableau Serverหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน Tableau Catalog](https://help.tableau.com/current/server-linux/th-th/dm_catalog_enable.htm)

เมื่อ Data Management เปิดใช้งานและทำงานอยู่ คุณสามารถใช้ Tableau Catalog เพื่อสำรวจข้อมูล คัดเลือกเนื้อหาข้อมูล สื่อสารเกี่ยวกับคุณภาพของข้อมูล ดำเนินการประเมินผลกระทบ และติดตามความเกี่ยวพันของข้อมูลที่ใช้ได้ในเนื้อหาของ Tableau

เมื่อ Data Management ถูกลบออก ถูกปิดใช้งาน หรือใบอนุญาตหมดอายุ ข้อมูลจะยังคงอยู่ในเซิร์ฟเวอร์ข้อมูลเฉพาะของ Tableau Catalog จะสามารถเข้าถึงได้ด้วย API เมตาดาต้าของ Tableau เท่านั้น โดยจะไม่ปรากฏในผลิตภัณฑ์อีกAPI การเขียนสำหรับข้อมูล Tableau Catalog ใหม่ทั้งหมด (ตัวอย่างเช่น คำอธิบายตาราง คำเตือนเกี่ยวกับคุณภาพของข้อมูล คำอธิบายคอลัมน์) จะถูกปิดใช้งานโดยคุณยังสามารถอ่านข้อมูลด้วย Metadata API ได้ แต่จะไม่สามารถจัดการสิทธิ์ของตารางและฐานข้อมูลในผลิตภัณฑ์อย่างชัดเจนได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[Metadata API](https://help.tableau.com/current/api/metadata_api/th-th/index.html)

## การเชื่อมต่อแบบเสมือนและนโยบายข้อมูล

เมื่อคุณซื้อใบอนุญาต Enterprise หรือ Server+ การเชื่อมต่อแบบเสมือนและนโยบายข้อมูลจะเปิดใช้งานบน Tableau Server โดยอัตโนมัติ

- เมื่อ Data Management เปิดใช้งานและทำงานอยู่ คุณสามารถใช้การเชื่อมต่อแบบเสมือนเพื่อสร้างทรัพยากรที่แชร์ได้ซึ่งทำให้มีจุดเข้าถึงข้อมูลศูนย์กลางเกิดขึ้นนอกจากนี้คุณสามารถสร้างนโยบายข้อมูลที่ช่วยให้คุณกรองข้อมูลสำหรับผู้ใช้ด้วยการรักษาความปลอดภัยระดับแถวแบบรวมศูนย์
- เมื่อ Data Management ถูกลบออก ถูกปิดใช้งาน หรือใบอนุญาตหมดอายุ ข้อมูลจะยังคงอยู่ในเซิร์ฟเวอร์แต่ไม่สามารถเข้าถึงได้
- เมื่อ Data Management เปิดใช้งานอีกครั้ง ข้อมูลบนเซิร์ฟเวอร์จะได้รับการกู้คืนและสามารถเข้าถึงได้

## การให้สิทธิ์อนุญาตแก่ Data Management ทำงานอย่างไร

การปรับใช้ Tableau Server อาจเป็นแบบตามผู้ใช้หรือตามคอร์ ขึ้นอยู่กับว่าคุณซื้อใบอนุญาตแบบใด

### ตามผู้ใช้

เมตริกใบอนุญาตแบบตามผู้ใช้ช่วยให้คุณปรับใช้ Tableau Server ได้บนคอมพิวเตอร์เครื่องเดียวหรือคอมพิวเตอร์หลายเครื่องในคลัสเตอร์ผู้ใช้แต่ละรายที่เข้าถึง Tableau Server ต้องได้รับใบอนุญาตผู้ดูแลระบบจะเพิ่มผู้ใช้และให้ใบอนุญาตคีย์ผลิตภัณฑ์แบบ Creator หรือ Explorer รายการแรกที่คุณเพิ่มไปยัง Tableau Server จะเปิดใช้งาน Tableau Server และใช้งานโดยผู้ดูแลระบบเซิร์ฟเวอร์

คีย์ผลิตภัณฑ์ Data Management จะเปิดใช้งานฟีเจอร์ที่รวมอยู่ในระดับการปรับใช้ และฟีเจอร์ดังกล่าวจะได้รับใบอนุญาตสำหรับผู้ใช้ทุกรายที่มีใบอนุญาตของ Tableau Server อยู่แล้ว

### ตามคอร์

เมตริกใบอนุญาตตามคอร์จะไม่กำหนดข้อจำกัดจำนวนบัญชีผู้ใช้ใน Tableau Serverใบอนุญาตจึงระบุจำนวนคอร์สูงสุดของคอมพิวเตอร์ที่คุณสามารถเรียกใช้ Tableau Server ได้แทน

**หมายเหตุ:** เมื่อคุณซื้อการให้สิทธิ์อนุญาตตามคอร์ คุณต้องปรับใช้ทั้งคีย์ผลิตภัณฑ์ Data Management และคีย์ผลิตภัณฑ์ Resource Core กับการปรับใช้ Tableau ของคุณคีย์แรกอนุญาตให้โฟลว์ทำงานบน Tableau Server ผ่าน Tableau Prep Conductor ส่วนคีย์ที่สองเพิ่มแกนเพิ่มเติมสำหรับโหนด Tableau Prep Conductorคีย์ผลิตภัณฑ์ทั้งหมดพร้อมใช้งานผ่าน[พอร์ทัลลูกค้า](http://customer.tableau.com/)

โดยปกติแล้วจำนวนคอร์ทั้งหมดในคอมพิวเตอร์ทุกเครื่องต้องไม่ควรเกินจำนวนทั้งหมดที่ใบอนุญาตของ Tableau Server กำหนดเมื่อคุณเปิดใช้งานคีย์ผลิตภัณฑ์ Data Management สำหรับการปรับใช้ Tableau Server ผลิตภัณฑ์จะรวมจำนวนคอร์เฉพาะของ Tableau Prep Conductor มาให้ในสถานการณ์นี้จำนวนคอร์ทั้งหมดในคอมพิวเตอร์ทุกเครื่องต้องไม่ควรเกินจำนวนทั้งหมดที่ใบอนุญาตของ Tableau Server และใบอนุญาตของ Data Management กำหนดไว้ด้วยกัน

ในหัวข้อนี้เราจะอ้างอิงการให้ใบอนุญาตสำหรับคอร์ผ่านใบอนุญาต Tableau Server เป็นคอร์ Tableau Server และการให้ใบอนุญาตสำหรับผ่าน Data Management เป็นคอร์ Tableau Prep Conductor

ต่อไปนี้คือแนวคิดที่ปรับใช้กับวิธีการให้สิทธิ์อนุญาตที่ปรับใช้ในเมตริกตามคอร์

- โหนดที่จะได้รับใบอนุญาตมีได้เพียงหนึ่งประเภท ได้แก่ Tableau Server Cores หรือคอร์ Tableau Prep Conductor
- คอร์ Tableau Prep Conductor จะปรับใช้กับโหนดใดๆ ก็ตามที่ใช้เพื่อการเรียกใช้ Tableau Prep Conductor และเมื่อแบ็กกราวเดอร์ในโหนดดังกล่าวถูกตั้งค่าให้เรียกใช้เฉพาะโฟลว์พื้นหลังเท่านั้นในกรณีนี้จำนวนคอร์ทั้งหมดในโหนดนี้จะต้องไม่เกินจำนวนคอร์ที่ใบอนุญาต Data Management กำหนดหากโหนดนี้มีกระบวนการให้ใบอนุญาตอื่นนอกเหนือจาก Tableau Prep Conductor แบ็กกราวเดอร์และเครื่องมือสำหรับข้อมูลจะเปิดใช้งาน แล้วโหนดนี้จะต้องการและใช้ใบอนุญาตของคอร์ Tableau Server
- ทั้งนี้บทบาทโหนดของแบ็กกราวเดอร์จะส่งผลต่อใบอนุญาตใดที่โหนดใช้งานตามที่กล่าวไว้ข้างต้นด้วยตัวอย่างเช่น หากบทบาทโหนดของแบ็กกราวเดอร์ถูกตั้งค่าไว้เป็นเรียกใช้งานทุกประเภท (ซึ่งเป็นค่าเริ่มต้น) จะทำให้โหนดนี้ได้รับใบอนุญาตผ่าน Tableau Server Coresหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับบทบาทโหนด โปรดดู[บทบาทโหนดใน Tableau Server](https://help.tableau.com/current/server/th-th/server_node_roles.htm)
    
    ดูโฟลว์ตารางและการตัดสินใจเหล่านี้เพื่อเข้าใจถึงวิธีการที่โหนดได้รับใบอนุญาต
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>หากโหนดมี...</b></td><td><b>คอร์บนโหนดจะนับเป็น...</b></td><td><b>โหนดจะได้รับใบอนุญาตด้วย...</b></td></tr><tr><td><p>การประมวลผลรายการใดรายการหนึ่งต่อไปนี้จะเปิดใช้งาน</p><ul><li>เซิร์ฟเวอร์แอปพลิเคชัน</li><li>แบ็กกราวเดอร์ (บทบาทโหนดถูกตั้งค่าไว้เป็นเรียกใช้งานทุกประเภท)</li><li>ที่เก็บไฟล์</li><li>เซิร์ฟเวอร์ข้อมูล</li><li>VizQL Server</li></ul></td><td>จำนวนทั้งหมดของ Tableau Server Cores</td><td>Tableau Server Cores</td></tr><tr><td><p>มีเพียงการประมวลผลต่อไปนี้เท่านั้นที่จะเปิดใช้งาน</p><ul><li>Tableau Prep Conductor</li><li>แบ็กกราวเดอร์ (บทบาทโหนดถูกตั้งค่าไว้เป็นเรียกใช้เฉพาะโฟลว์เท่านั้น)</li><li>เครื่องมือสำหรับข้อมูล</li></ul></td><td><p>จำนวนทั้งหมดของ Tableau Prep Cores ที่ซื้อผ่าน <span class="mc-variable Variables.DM_sku variable">Data Management</span></p><p class="note"><b>หมายเหตุ:</b> หากไม่มีคอร์ Tableau Prep Conductor แต่คอร์ Tableau Server พร้อมใช้งาน ระบบก็จะใช้ Tableau Server Cores</p></td><td><p>Tableau Prep Cores จะรวมอยู่ใน <span class="mc-variable Variables.DM_sku variable">Data Management</span> ด้วย</p><p class="note"><b>หมายเหตุ:</b> หากไม่มีคอร์ Tableau Prep Conductor แต่คอร์ Tableau Server พร้อมใช้งาน ระบบก็จะใช้ Tableau Server Cores</p></td></tr></tbody></table>

![โฟลว์การตัดสินใจให้สิทธิ์อนุญาต](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_licensing_flow_chart.png)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกระบวนการที่ได้รับอนุญาต โปรดดู[การประมวลผล Tableau Server](https://help.tableau.com/current/server/th-th/processes.htm)

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับการให้สิทธิ์อนุญาตของ Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาตของ Tableau Server](https://help.tableau.com/current/server/th-th/license_server_overview.htm)