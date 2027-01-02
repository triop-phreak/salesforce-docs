---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 137a08c51e428a932e27176c54a6895973770ec54d71db0b9ddebd3caec562c2
title: ที่เก็บภายนอกของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_external_repo.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_external_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f385659b662f10faa376b8b46b624f092b6fd79c0deb580ec36cf66717d4d696
description: Overview of the Tableau Server External Repository on a PostgreSQL database.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ที่เก็บภายนอกของ Tableau Server

ที่เก็บของ Tableau Server เป็นฐานข้อมูล PostgreSQL ที่จัดเก็บข้อมูลเกี่ยวกับการโต้ตอบของผู้ใช้ทั้งหมด การรีเฟรชการแยกข้อมูล และอื่นๆ

ที่เก็บสามารถติดตั้งแบบในเครื่องบนโหนดเดียวกันกับ Tableau Server หรือติดตั้งภายนอกได้

- **ที่เก็บในเครื่อง:** ฐานข้อมูล PostgreSQL ได้รับการติดตั้งและปรับใช้ในเครื่อง หมายความว่าได้ถูกปรับใช้พร้อมกับ Tableau Server
- **ที่เก็บภายนอก:** ฐานข้อมูล PostgreSQL ถูกปรับใช้ภายนอก ที่เก็บภายนอกสามารถติดตั้งได้บน Amazon RDS, ฐานข้อมูล Azure, Google Cloud หรือเป็นการติดตั้งแบบสแตนด์อโลน

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับที่เก็บของ Tableau Server โดยทั่วไป โปรดดู :

- [เกี่ยวกับพจนานุกรมข้อมูล Tableau Server](https://help.tableau.com/current/server-linux/th-th/data_dictionary.htm)
- [รวบรวมข้อมูลด้วยที่เก็บของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm)

โฮสต์ที่รองรับสำหรับที่เก็บภายนอกคือ:

- Amazon RDS - เริ่มต้นในเวอร์ชัน 2019.3
- ฐานข้อมูล Azure - เริ่มต้นในเวอร์ชัน 2020.4
- อินสแตนซ์ PostgreSQL แบบสแตนด์อโลน - เริ่มต้นในเวอร์ชัน 2021.2
- Google Cloud SQL สำหรับอินสแตนซ์ PostgreSQL - เริ่มต้นในเวอร์ชัน 2021.4

หัวข้อนี้เป็นภาพรวมของที่เก็บภายนอกของ Tableau Server

## ข้อควรพิจารณาเกี่ยวกับที่เก็บข้อมูลภายนอก

ทั้งฐานข้อมูล Amazon RDS และ Azure ให้ความสามารถในการปรับขนาด ความน่าเชื่อถือ ความพร้อมใช้งานสูง และความปลอดภัยในตัวที่ดีกว่าสำหรับ PostgreSQL ด้วยการผสานรวมกับสิ่งที่ระบบคลาวด์เสนอให้เหล่านี้อย่างละเอียดยิ่งขึ้น คุณจะสามารถใช้ประโยชน์จากสิทธิประโยชน์เพิ่มเติมเหล่านี้ได้

หากคุณกำลังตั้งค่าอินสแตนซ์ PostgreSQL แบบสแตนด์อโลน คุณจะต้องตั้งค่าและจัดการความพร้อมใช้งานสูงและปรับขนาดได้ตามต้องการ

**สําคัญ:** อย่าแก้ไขที่เก็บโดยตรง การทําเช่นนั้นอาจทําให้ Tableau Server เสียหายได้ การที่ลูกค้าปรับเปลี่ยนที่เก็บจะทําให้ Tableau ไม่รองรับการติดตั้งของคุณ

### แพลตฟอร์มคลาวด์

เมื่อใช้แพลตฟอร์มระบบคลาวด์เพื่อโฮสต์ที่เก็บข้อมูลภายนอก คุณมีตัวเลือกในการเรียกใช้อินสแตนซ์ PostgreSQL บนโครงสร้างพื้นฐานที่โฮสต์ และจัดการด้วยตนเองหรือเลือกตัวเลือกบริการที่มีการจัดการเต็มรูปแบบ

- **จัดการด้วยตนเอง:** การตั้งค่าและจัดการอินสแตนซ์ PostgreSQL บนโครงสร้างพื้นฐานที่โฮสต์ด้วยตนเอง ตัวอย่างเช่น หากคุณใช้ AWS เป็นแพลตฟอร์มระบบคลาวด์ คุณสามารถใช้อินสแตนซ์ EC2 เพื่อเรียกใช้ จัดการ และบำรุงรักษาอินสแตนซ์ PostgreSQL ได้
- **จัดการเต็มรูปแบบ:** เลือกบริการที่มีการจัดการเต็มรูปแบบ ตัวอย่างเช่น หากคุณใช้ AWS เป็นแพลตฟอร์มระบบคลาวด์ คุณสามารถใช้ตัวเลือก RDS เพื่อโฮสต์ที่เก็บข้อมูลภายนอกของคุณได้

ข้อพิจารณาสำคัญประการหนึ่งเมื่อต้องเลือกระหว่างการจัดการด้วยตนเองและการจัดการเต็มรูปแบบคือในตัวเลือกที่จัดการด้วยตนเอง คุณมีการควบคุมมากที่สุด แต่ก็มาพร้อมาความรับผิดชอบในการบำรุงรักษา VM และงานการดูแลฐานข้อมูลจำนวนมาก ตัวเลือกที่มีการจัดการเต็มรูปแบบช่วยให้ตั้งค่า จัดการการกำหนดค่า และบำรุงรักษาได้ง่าย

ต่อไปนี้คือรายการสิ่งที่ควรพิจารณาเมื่อเลือกระหว่างสองตัวเลือกที่ครอบคลุมมากขึ้น

- ข้อกำหนดในการติดตั้งและบำรุงรักษา
- ความพร้อมใช้งานสูงและตัวเลือกการกู้คืนข้อมูลเมื่อเกิดภัยพิบัติ
- ประสิทธิภาพ ความสามารถในการปรับขนาด และความสามารถในการตรวจสอบ
- การบำรุงรักษาความปลอดภัย
- ต้นทุนการดำเนินงาน ต้นทุนค่าบริการ ต้นทุนบุคลากร

นี่คือตัวอย่างวิธีเปรียบเทียบสองตัวเลือกสำหรับ Azure บนไซต์ Microsoft: [เลือกตัวเลือกเซิร์ฟเวอร์ PostgreSQL ที่เหมาะสมใน Azure](https://docs.microsoft.com/en-us/azure/postgresql/overview-postgres-choose-server-options)

## ข้อกำหนด

- Tableau Server ของคุณต้องใช้เวอร์ชันต่อไปนี้
    
    - 2019.3 หรือใหม่กว่า เพื่อใช้กับ AWS
    - 2020.4 หรือใหม่กว่า เพื่อใช้กับ Azure
        
        หากต้องการใช้ PostgreSQL เวอร์ชันที่ถูกต้อง โปรดดู[ฐานข้อมูล Azure สำหรับเซิร์ฟเวอร์แบบยืดหยุ่น PostgreSQL](https://azure.microsoft.com/en-us/updates/azure-database-for-postgresql-flexible-server-now-in-preview/)
    - 2021.2 หรือใหม่กว่า เพื่อใช้กับอินสแตนซ์ PostgreSQL แบบสแตนด์อะโลน (สามารถใช้สำหรับการติดตั้ง ภายในองค์กร Azure VM หรือ AWS EC2)
    - 2021.4 หรือใหม่กว่า เพื่อใช้กับ Google Cloud สำหรับทั้งอินสแตนซ์ PosgreSQL หรือ PosgreSQL แบบสแตนด์อะโลน บน Google Cloud VM
- Tableau Server ของคุณต้องเปิดใช้งานคีย์ Advanced Management
- โดยขึ้นอยู่กับตำแหน่งที่คุณวางแผนจะโฮสต์ที่เก็บภายนอก คุณจะต้องทำความคุ้นเคยกับสิ่งใดสิ่งหนึ่งต่อไปนี้:
    
    - การตั้งค่าและการจัดการฐานข้อมูล Amazon RDS
    - การตั้งค่าและการจัดการฐานข้อมูล Azure
    - การตั้งค่าและการจัดการฐานข้อมูล PostgreSQL เป็นการติดตั้งแบบสแตนด์อะโลน
    - การตั้งค่าและการจัดการอินสแตนซ์ Google Cloud PostgreSQL

## เวอร์ชัน

คุณจะต้องใช้งาน PostgreSQL ในเวอร์ชันที่ถูกต้องสำหรับที่เก็บของ Tableau Server แบบสแตนด์อโลน ตารางต่อไปนี้จะถึงแสดงความเข้ากันได้ของเวอร์ชัน Tableau Server

**หมายเหตุ:** เวอร์ชันสูงสุดที่เข้ากันได้สำหรับเวอร์ชัน Tableau Server ใดๆ คือเวอร์ชันหลักขั้นต่ำหรือการอัปเดตเพียงเล็กน้อยสำหรับเวอร์ชันนั้นตัวอย่างเช่น หากเวอร์ชันขั้นต่ำที่เข้ากันได้กับ PostgreSQL คือ 17.7 เวอร์ชันสูงสุดที่เข้ากันได้คือ 17.x โดยที่ <x> เท่ากับหรือสูงกว่า 7

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>เวอร์ชันของ Tableau Server</th><th>เวอร์ชันที่เข้ากันขั้นต่ำได้กับ PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## โทโพโลยี

**ไดอะแกรมด้านล่างเป็นเวอร์ชันสรุปของโทโพโลยี Tableau Server พร้อมที่เก็บภายนอก**

![แผนภาพที่แสดงสถาปัตยกรรมการปรับใช้เซิร์ฟเวอร์ Tableau](/tableau/current/th-th/server-linux/th-th/Img/tableau-server-external-repository-topology-summary.png)

**ไดอะแกรมด้านล่างเป็นเวอร์ชันโดยละเอียดของโทโพโลยี Tableau Server พร้อมที่เก็บภายนอก และแสดงกระบวนการทั้งหมดที่ติดตั้งในแต่ละโหนด**

![แผนภาพที่แสดงสถาปัตยกรรมการปรับใช้เซิร์ฟเวอร์ Tableau](/tableau/current/th-th/server-linux/th-th/Img/tableau-server-external-repository-topology-detailed.png)

## การจัดการที่เก็บข้อมูลภายนอก

### การจัดการใบอนุญาต

หากต้องการเปิดใช้งานฟีเจอร์นี้ คุณต้องเปิดใช้งาน Advanced Management บน Tableau Server ก่อน หากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Tableau Advanced Management ใน Tableau Server](https://help.tableau.com/current/server-linux/th-th/itm_intro.htm) หากคุณไม่มี Advanced Management หรือหากใบอนุญาตหมดอายุ คุณจะเห็นลักษณะการทำงานต่อไปนี้

- หากคุณพยายามกำหนดค่า Tableau Server ให้ใช้ที่เก็บภายนอกในระหว่างการติดตั้ง คุณจะเห็นข้อความแสดงข้อผิดพลาด แต่คุณจะสามารถทำการติดตั้งต่อไปได้ และที่เก็บของ Tableau Server จะถูกติดตั้งในเครื่อง สำหรับการติดตั้งเซิร์ฟเวอร์เดียว ที่เก็บจะถูกติดตั้งบนเครื่องเดียวกับ Tableau Server สำหรับการติดตั้งแบบหลายโหนด ที่เก็บจะถูกติดตั้งบนหนึ่งในโหนดของคลัสเตอร์ Tableau Server ของคุณ
- หากคุณใช้ที่เก็บของ Tableau Server ภายนอก ในการติดตั้ง Tableau Server อยู่แล้ว และใบอนุญาต Advanced Management หมดอายุ เซิร์ฟเวอร์จะล้มเหลวเมื่อรีสตาร์ท หากคุณไม่มีความสามารถ Advanced Management อีกต่อไป แต่มีใบอนุญาต Tableau Server ที่ถูกต้อง คุณจะยังคงสามารถสร้างข้อมูลสำรองได้ คุณยังสามารถย้ายที่เก็บภายนอกไปยังที่เก็บในเครื่องซึ่งไม่ต้องใช้ Advanced Management เพื่อให้เซิร์ฟเวอร์ของคุณทำงานได้อีกครั้ง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการย้ายจากที่เก็บภายนอกไปยังที่เก็บในเครื่อง โปรดดู [กำหนดค่าที่เก็บของ Tableau Server อีกครั้ง](https://help.tableau.com/current/server-linux/th-th/server_external_repo_reconfigure.htm)

### สถานการณ์การย้ายข้อมูลที่รองรับ

- การย้ายที่เก็บของคุณจากในเครื่องไปยังภายนอก
- การย้ายที่เก็บของคุณจากภายนอกไปยังในเครื่อง

### สำรองข้อมูลและกู้คืน

หากคุณกำหนดค่าที่เก็บภายนอกไว้เท่านั้น

กระบวนการสำรองข้อมูลและกู้คืนยังคงเหมือนเดิมสำหรับที่เก็บในเครื่องและภายนอก และตามที่อธิบายไว้ในหัวข้อ [สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server-linux/th-th/db_backup.htm)

- คำสั่งสำรองข้อมูลและกู้คืนทำงานในลักษณะเดียวกันสำหรับทั้งที่เก็บในเครื่องและภายนอก การสำรองข้อมูลในกรณีที่ Tableau Server ใช้ที่เก็บข้อมูลภายนอกจะต้องการพื้นที่ดิสก์เพิ่มเติมสำหรับการสำรองข้อมูล ดังนั้นคุณควรจำสิ่งนี้ไว้เมื่อมีการกำหนดค่าพื้นที่ดิสก์ของคุณ
- ตำแหน่งค่าเริ่มต้นและตำแหน่งอื่นๆ ที่รองรับสำหรับการจัดเก็บไฟล์สำรองจะเหมือนกัน ไม่ว่าที่เก็บจะเป็นแบบในเครื่องหรือภายนอก

ข้อยกเว้นต่อไปนี้ใช้กับ Tableau Server ที่ใช้ที่เก็บภายนอก

- บัญชีผู้ใช้ที่กำหนดเองใดๆ ที่สร้างขึ้นในที่เก็บของ Tableau Server ภายนอกจะรวมอยู่ในการกู้คืน แต่รหัสผ่านสำหรับบัญชีผู้ใช้ที่กำหนดเองจะไม่ถูกรวมไว้ รหัสผ่านจะต้องได้รับการกำหนดค่าใหม่หลังจากการกู้คืนเสร็จสมบูรณ์ บัญชีผู้ใช้แบบกำหนดเองคือบัญชีผู้ใช้ฐานข้อมูล PostgreSQL ที่ใช้โดย SQL หรือซอฟต์แวร์ไคลเอ็นต์ฐานข้อมูลอื่นๆ ในการเชื่อมต่อกับฐานข้อมูล PostgreSQL
    
    **หมายเหตุ:** บัญชีที่กำหนดเองเหล่านี้จะถูกปิดใช้งานตามมาตรการรักษาความปลอดภัย แต่สามารถกำหนดค่าใหม่ได้
- ไม่ควรรวมการกำหนดค่าและโทโพโลยีไว้ในข้อมูลสำรอง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการส่งออกการกำหนดค่าและการตั้งค่าโทโพโลยี โปรดดู[ดำเนินการสำรองข้อมูลและกู้คืน Tableau Server อย่างเต็มรูปแบบ](https://help.tableau.com/current/server-linux/th-th/backup_restore.htm)

**หากคุณมีทั้ง “ที่เก็บภายนอก” และ “ที่จัดเก็บไฟล์ภายนอก” ที่กำหนดค่าไว้**

คุณมีสองตัวเลือกหากคุณมีทั้ง “ที่เก็บภายนอก” และ “ที่จัดเก็บไฟล์ภายนอก” ที่กำหนดค่าไว้สำหรับ Tableau Server ของคุณ ตัวเลือกเหล่านี้ช่วยให้คุณใช้ประโยชน์จากความสามารถในการสำรองข้อมูลสแนปช็อตของแพลตฟอร์มคลาวด์ที่คุณอาจใช้เพื่อโฮสต์ “ที่เก็บภายนอก” และ “ที่จัดเก็บไฟล์” หากต้องการข้อมูลเพิ่มเติม และคำแนะนำทีละขั้นตอนโดยละเอียด โปรดดู [การสำรองข้อมูลและกู้คืนด้วยที่เก็บไฟล์ภายนอก](https://help.tableau.com/current/server-linux/th-th/server_external_filestore_storage_backup_restore.htm)

### การเชื่อมต่อ SSL

คุณมีตัวเลือกที่ต้องใช้หรือไม่ต้องใช้การเชื่อมต่อ TLS/SSL จาก Tableau Server ไปยังที่เก็บภายนอก

หากคุณไม่จำเป็นต้องใช้การเชื่อมต่อที่เข้ารหัส คุณต้องกำหนดค่าที่เก็บภายนอกเพื่ออนุญาตการเชื่อมต่อที่ไม่ได้เข้ารหัส และใช้ตัวเลือก -`-no-ssl` เมื่อคุณกำหนดค่าที่เก็บภายนอกสำหรับ Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรด [tsm topology external-services repository enable](https://help.tableau.com/current/server-linux/th-th/cli_topology_tsm.htm#TSMExternalRepoEnable)

หากคุณต้องการเปิดใช้งานหรือปิดใช้งาน SSL ในภายหลัง ให้หลังการติดตั้ง ใช้ [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/th-th/cli_security_tsm.htm#postres-ssl-enable) หรือ [tsm security repository-ssl disable](https://help.tableau.com/current/server-linux/th-th/cli_security_tsm.htm#sm%20security%20repository-ssl%20disable) ตัวเลือกนี้จะพร้อมใช้งานตั้งแต่ใน 2021.4

#### การอัปเดตใบรับรอง SSL

หากเป็นส่วนหนึ่งของการหมดอายุตามแผนของใบรับรอง SSL ของฐานข้อมูล RDS หรือ Azure, อินสแตนซ์ Google Cloud PosgreSQL หรืออินสแตนซ์ PostgreSQL แบบสแตนด์อะโลน คุณต้องอัปเดตอินสแตนซ์ด้วยไฟล์ใบรับรองใหม่ คุณจะต้องอัปเดตการตั้งค่า Tableau Server เพื่อใช้ไฟล์ใบรับรองใหม่ด้วย คุณสามารถทำเช่นนี้ได้ด้วยการดาวน์โหลดไฟล์ล่าสุดแล้วเรียกใช้คำสั่ง _tsm topology external-services repository replace-host_ และให้ไฟล์ใบรับรองใหม่

## ข้อควรพิจารณาสำหรับความพร้อมใช้งานสูง

Tableau Server ไม่ได้จัดการหรือตั้งค่าความพร้อมใช้งานสูงสำหรับที่เก็บภายนอก

- **AWS:** Amazon RDS ให้ฟีเจอร์ที่สามารถใช้เพื่อให้มีความพร้อมใช้งานสูงและจัดการการเปลี่ยนระบบเมื่อผิดพลาด หากต้องการข้อมูลเพิ่มเติม โปรดดู [ความพร้อมใช้งานสูงของ Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)
- **Azure:** Azure ให้ฟีเจอร์ที่สามารถใช้เพื่อให้มีความพร้อมใช้งานสูงและจัดการการเปลี่ยนระบบเมื่อผิดพลาด หากต้องการข้อมูลเพิ่มเติม โปรดดู [ความพร้อมใช้งานสูงของฐานข้อมูล Azure](https://docs.microsoft.com/en-us/azure/postgresql/concepts-hyperscale-high-availability)
- **Google Cloud:** Google Cloud ให้ฟีเจอร์ที่สามารถใช้เพื่อให้มีความพร้อมใช้งานสูงและจัดการการเปลี่ยนระบบเมื่อผิดพลาด หากต้องการข้อมูลเพิ่มเติม โปรดดู [ความพร้อมใช้งานสูงของ Google Cloud](https://cloud.google.com/sql/docs/postgres/high-availability)
- **อินสแตนซ์ PostgreSQL แบบสแตนด์อโลน:** PostgreSQL ให้ฟีเจอร์หลายอย่างที่สามารถใช้เพื่อให้มีความพร้อมใช้งานสูงและจัดการการเปลี่ยนระบบเมื่อผิดพลาด หากต้องการข้อมูลเพิ่มเติม โปรดดู[ความพร้อมใช้งานสูงของ PostgreSQL](https://www.postgresql.org/docs/current/high-availability.html)

## ข้อควรพิจารณาในการอัปเกรด

ต้องดำเนินการขั้นตอนนี้หากคุณใช้การกำหนดค่าที่เก็บภายนอกกับ Tableau Server เท่านั้น

หากคุณใช้ที่เก็บภายนอก คุณอาจต้องดำเนินขั้นตอนเพิ่มเติมเมื่ออัปเกรด ดังนี้

- **ไม่มีการเปลี่ยนแปลงเวอร์ชัน** — หากไม่มีการเปลี่ยนแปลงเวอร์ชันใน PostgreSQL ก็ไม่จำเป็นต้องดำเนินการพิเศษใดๆ
- **มีการเปลี่ยนแปลงเวอร์ชันเล็กน้อย** — หากมีการเปลี่ยนแปลงเวอร์ชันเล็กน้อยใน PostgreSQL คุณต้องอัปเกรดที่เก็บภายนอกของคุณก่อนที่จะอัปเกรด Tableau Server ในกรณีส่วนใหญ่ จะมีวิธีสำหรับดำเนินการดังกล่าวอยู่แล้ว วิธีที่คุณใช้จะขึ้นอยู่กับตำแหน่งที่เก็บของคุณและอยู่นอกเหนือขอบเขตของเอกสารนี้
- **มีการเปลี่ยนแปลงเวอร์ชันหลัก** — หากมีการเปลี่ยนแปลงเวอร์ชันหลักใน PostgreSQL คุณต้องทำตามขั้นตอนที่อธิบายไว้ในหัวข้อ[อัปเกรด Tableau Server ที่ใช้ที่เก็บภายนอกให้เป็น PostgreSQL เวอร์ชันหลักตัวใหม่](https://help.tableau.com/current/server-linux/th-th/server_external_repo_upgrade_postgres.htm)
    
    ขั้นตอนจะประกอบด้วยดังนี้
    
    1. การสร้างอินสแตนซ์ใหม่ของ PostgreSQL DB หากต้องการข้อมูลเพิ่มเติม โปรดดู:
        - [สร้างอินสแตนซ์ PostgreSQL DB บน AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_RDS.htm)
        - [สร้างอินสแตนซ์ PostgreSQL ของฐานข้อมูล Azure ใน Azure](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_Azure.htm)
        - [สร้าง Cloud SQL สำหรับอินสแตนซ์ PostgreSQL บน Google Cloud](https://cloud.google.com/sql/docs/postgres/create-instance)
        - [สร้างฐานข้อมูล PostgreSQL เป็นการติดตั้งแบบสแตนด์อะโลน](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_standalone.htm)
    2. การสร้างไฟล์การกำหนดค่าและดาวน์โหลดไฟล์ใบรับรอง SSl สำหรับอินสแตนซ์ใหม่ที่คุณสร้างขึ้นในขั้นตอนที่ 1
    
    ในระหว่างการอัปเกรด คุณจะต้องชี้ Tableau Server ไปที่อินสแตนซ์ใหม่โดยใช้ไฟล์การกำหนดค่า กระบวนการอัปเกรดจะย้ายเนื้อหาจากที่เก็บข้อมูลภายนอกในปัจจุบันไปยังอินสแตนซ์ใหม่ของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[อัปเกรด Tableau Server ที่ใช้ที่เก็บภายนอกให้เป็น PostgreSQL เวอร์ชันหลักตัวใหม่](https://help.tableau.com/current/server-linux/th-th/server_external_repo_upgrade_postgres.htm)

## การตรวจสอบสถานะของที่เก็บ

หน้าสถานะ TSM จะแสดงบริการภายนอกของ Tableau Server เป็นโหนดเพิ่มเติมสำหรับการติดตั้ง Tableau Server ของคุณ

![กระบวนการ Tableau Server และสถานะของกระบวนการเหล่านั้น](/tableau/current/th-th/server-linux/th-th/Img/server_external_repo_tsm_status.png)

แท็บโทโพโลยีระบุว่ามีการกำหนดการบริการภายนอกของ Tableau Server หรือไม่

![หน้าการกำหนดค่าใน Tableau Server พร้อมรายการบริการภายนอก](/tableau/current/th-th/server-linux/th-th/Img/server_external_repo_topology.png)

## การรับบันทึก

บันทึกของ Tableau Server จะไม่รวมบันทึกจากที่เก็บภายนอก ใช้วิธีต่อไปนี้เพื่อรับบันทึกเฉพาะสำหรับอินสแตนซ์ของคุณ

- **AWS:** หากต้องการข้อมูลเกี่ยวกับการตั้งค่าการบันทึกสำหรับอินสแตนซ์ Amazon RDS PostgreSQL โปรดดู [ไฟล์บันทึกฐานข้อมูล PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.html)
- **Azure:** หากต้องการข้อมูลเกี่ยวกับการตั้งค่าการบันทึกสำหรับฐานข้อมูล Azure สำหรับอินสแตนซ์ PostgreSQL โปรดดู [บันทึกในฐานข้อมูล Azure สำหรับ PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-server-logs)
- **Google Cloud:** สำหรับข้อมูลเกี่ยวกับวิธีดูและค้นหาบันทึกสำหรับอินสแตนซ์ PostgreSQL โปรดดู[การบันทึก Cloud SQL](https://cloud.google.com/sql/docs/postgres/logging)
- **อินสแตนซ์ PostgreSQL แบบสแตนด์อโลน:** หากต้องการข้อมูลเกี่ยวกับการตั้งค่าการบันทึกสำหรับอินสแตนซ์ PostgreSQL แบบสแตนด์อโลนของคุณ โปรดดู [การรายงานและการบันทึกข้อผิดพลาด](https://www.postgresql.org/docs/12/runtime-config-logging.html)

## ขั้นตอนถัดไป

- คุณสามารถใช้สิ่งใดสิ่งหนึ่งต่อไปนี้เพื่อสร้างอินสแตนซ์ฐานข้อมูล PostgreSQL
    
    - [สร้างอินสแตนซ์ PostgreSQL DB บน AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_RDS.htm)
    - [สร้างอินสแตนซ์ PostgreSQL ของฐานข้อมูล Azure ใน Azure](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_Azure.htm)
    - [สร้างอินสแตนซ์ PostgreSQL บน Google Cloud](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_gcp.htm)
    - [สร้างฐานข้อมูล PostgreSQL เป็นการติดตั้งแบบสแตนด์อะโลน](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_standalone.htm)
- [ติดตั้ง Tableau Server กับที่เก็บ PostgreSQL ภายนอก](https://help.tableau.com/current/server-linux/th-th/server_external_repo_new_install.htm)
- [กำหนดค่าที่เก็บของ Tableau Server อีกครั้ง](https://help.tableau.com/current/server-linux/th-th/server_external_repo_reconfigure.htm)
    
    - ย้ายจากในเครื่องไปยังภายนอก
    - ย้ายจากภายนอกมายังในเครื่อง

## บทความอื่นๆ ในส่วนนี้