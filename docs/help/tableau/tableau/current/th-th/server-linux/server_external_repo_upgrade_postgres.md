---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 306582d558e0de3d9ab87923132bdd0c63c81e67d2eff7daf8790ee3bf7a8873
title: อัปเกรด Tableau Server ที่ใช้ที่เก็บภายนอกให้เป็น PostgreSQL เวอร์ชันหลักตัวใหม่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b31027293dce1672964801aa1dead6405360916ad559383d0a4f772cd1e9147
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรด Tableau Server ที่ใช้ที่เก็บภายนอกให้เป็น PostgreSQL เวอร์ชันหลักตัวใหม่

**สำคัญ:** ตั้งแต่เวอร์ชัน 2026.3 เป็นต้นไป Tableau Server จะติดตั้งบริการที่ต้องใช้ส่วนขยาย pgvector ในฐานข้อมูล PostgreSQL (ที่เก็บ)ระบบได้ติดตั้งส่วนขยายนี้ไว้แล้วตั้งแต่ Tableau Server เวอร์ชัน 2026.2 แต่หากคุณใช้ที่เก็บภายนอก คุณอาจต้องติดตั้งและกำหนดค่าส่วนขยาย pgvector แยกต่างหากหากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL](https://help.tableau.com/current/server-linux/th-th/server_repository_pgvector.htm)

เมื่อมีการเปลี่ยนแปลงข้อกำหนดเวอร์ชันหลักของ PostgreSQL สำหรับ Tableau Server คุณจะต้องปฏิบัติตามคำแนะนำเฉพาะบางอย่างเพื่อให้แน่ใจว่าการอัปเกรด Tableau Server ของคุณจะประสบความสำเร็จ ตัวอย่างเช่น Tableau Server 2020.4 ต้องการให้ที่เก็บใช้ PostgreSQL เวอร์ชัน 12 นี่เป็นการเปลี่ยนแปลงเวอร์ชันหลักจาก PostgreSQL เวอร์ชัน 9.x ที่ใช้ใน Tableau Server เวอร์ชันก่อนหน้า 2020.4 ดังนั้น หากคุณกำลังอัปเกรดจาก Tableau Server เวอร์ชันก่อนหน้าเป็นเวอร์ชัน 2020.4 หรือใหม่กว่า คุณจะต้องทำตามขั้นตอนที่อธิบายไว้ในส่วนต่อไปนี้เพื่ออัปเกรดให้เสร็จสมบูรณ์

หัวข้อนี้ยังรวมถึงความเข้ากันได้ของผลิตภัณฑ์ระหว่าง PostgreSQL และ Tableau Server

## ก่อนอัปเกรด

คุณไม่สามารถอัปเกรดแบบแทนที่เพื่ออัปเดตเวอร์ชัน PostgreSQL บนอินสแตนซ์ PostgreSQL DB ที่มีบน Amazon RDS หรือฐานข้อมูล Azure สำหรับ PostgreSQL DB ได้ แต่คุณต้องสร้างอินสแตนซ์ใหม่และชี้ Tableau Server ไปที่อินสแตนซ์ใหม่ในระหว่างการอัปเกรดแทน ใช้ข้อมูลต่อไปนี้เพื่อสร้างอินสแตนซ์ใหม่และเตรียมพร้อมสำหรับการอัปเกรด

1. สร้างอินสแตนซ์ใหม่ของอินแตนซ์ฐานข้อมูล PostgreSQL ดังนี้
    1. [สร้างอินสแตนซ์ PostgreSQL DB บน AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_RDS.htm)
    2. [สร้างอินสแตนซ์ PostgreSQL ของฐานข้อมูล Azure ใน Azure](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_Azure.htm)
    3. [สร้างอินสแตนซ์ PostgreSQL บน Google Cloud](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_gcp.htm)
    4. [สร้างฐานข้อมูล PostgreSQL เป็นการติดตั้งแบบสแตนด์อะโลน](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_standalone.htm)
2. เรา**ไม่**บังคับแต่ขอแนะนำให้ใช้การเชื่อมต่อ SSL หากคุณต้องการตั้งค่าการเชื่อมต่อ SSL สำหรับการเชื่อมต่อระหว่าง Tableau Server และที่เก็บภายนอก ให้ดำเนินการดังนี้
    - **Amazon RDS:** โปรดดู [การใช้ SSL เพื่อเข้ารหัสการเชื่อมต่อกับอินสแตนซ์ DB](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL)
    - **ฐานข้อมูล Azure:** โปรดดู[กำหนดค่าการเชื่อมต่อ TLS สำหรับ Azure Database ของ PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security)
    - **Google Cloud Instance:** See[Configuring SSL/TLS certificates](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **อินสแตนซ์ PostgreSQL แบบสแตนด์อะโลน:** โปรดดูที่[กำหนดค่า SSL](https://help.tableau.com/current/server-linux/th-th/server_external_repo_configure_standalone.htm#configure-ssl)
3. สร้างไฟล์การกำหนดค่าสำหรับอินสแตนซ์ใหม่ที่คุณสร้างในขั้นตอนที่ 1
    
    สร้างไฟล์ json พร้อมการตั้งค่าการกำหนดค่าดังต่อไปนี้:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **flavor:** นี่คือประเภทบริการภายนอกที่คุณจะใช้สำหรับที่เก็บของ Tableau Server
        
        - Amazon RDS: ใช้ “rds”
        - ฐานข้อมูล Azure: ใช้ "azure"
        - ฐานข้อมูล Google Cloud: ใช้ “gcp”
        - ฐานข้อมูล PostgreSQL แบบสแตนด์อะโลน: ใช้ "generic"
    - **masterUsername:**
        
        - **Amazon RDS:** ใช้ "rails" เป็นชื่อผู้ใช้ นี่คือผู้ใช้ที่คุณระบุขณะสร้างอินสแตนซ์ RDS
            
            > [!IMPORTANT]
            > 
            > คุณต้องใช้ "rails" เป็น masterUsername นี่เป็นข้อกำหนดเพื่อให้ที่เก็บภายนอกทำงานกับ Tableau Server ได้อย่างถูกต้อง
        - **ฐานข้อมูล Azure, อินสแตนซ์ Google Cloud หรืออินสแตนซ์ PostgreSQL แบบสแตนด์อะโลน:** เลือกชื่อผู้ใช้ที่ตรงตามข้อกำหนดของคุณ เราขอแนะนำให้ใช้ **postgres** เป็นชื่อผู้ใช้ที่เป็นผู้ดูแลระบบ หากคุณเลือกที่จะใช้ชื่อผู้ใช้อื่น ดูให้แน่ใจว่าชื่อผู้ใช้ไม่ได้ขึ้นต้นด้วย **pg** หรือ **azure** และไม่สามารถใช้ชื่อผู้ใช้ที่เป็น **rails**, **tblwgadmin**, **tableau**, **readonly** หรือ **tbladminviews**
    - **masterPassword:** นี่คือรหัสผ่านเดียวกับที่คุณระบุขณะสร้างอินสแตนซ์ฐานข้อมูล PostgreSQL
    - **host:** นี่คือตำแหน่งข้อมูลของอินสแตนซ์ฐานข้อมูล PostgreSQL ของคุณ
    - **port:** พอร์ตฐานข้อมูลที่คุณระบุขณะสร้างอินสแตนซ์ PostgreSQL DB พอร์ตตามค่าเริ่มต้นของ PostgreSQL คือ 5432

## การอัปเกรด Tableau Server

**หมายเหตุ:** หากคุณกำลังใช้ที่เก็บภายนอกของ Tableau Server คุณต้องอัปเกรด Tableau Server โดยใช้ตัวเลือกบรรทัดคำสั่ง

เนื้อหาต่อไปนี้คือขั้นตอนระดับสูงของวิธีระบุพารามิเตอร์ที่เก็บภายนอกเมื่อเรียกใช้สคริปต์การอัปเกรด

หากต้องการดูคำแนะนำอย่างละเอียดเกี่ยวกับกระบวนการอัปเกรด Tableau Server โปรดดู [การอัปเกรดจากเวอร์ชันก่อนหน้า](https://help.tableau.com/current/server-linux/th-th/sug_plan.htm)

1. บน Tableau Server ให้เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบ
    
    **หมายเหตุ:** คุณจะต้องเปิดหน้าต่างคำสั่งใหม่ เนื่องจากโปรแกรมการตั้งค่าได้อัปเดตเส้นทางสำหรับการติดตั้งใหม่แล้ว
2. ไปยังโฟลเดอร์สคริปต์สำหรับการติดตั้งใหม่ของคุณ
    
    ตามค่าเริ่มต้น:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. เรียกใช้สคริปต์อัปเกรดและระบุไฟล์การกำหนดค่าและใบรับรอง SSL:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## ความเข้ากันได้กับผลิตภัณฑ์

ตารางด้านล่างจะแสดงรายการเวอร์ชันของ PostgreSQL ที่รองรับ Tableau Server ใช้ตารางนี้เพื่อกำหนดเวอร์ชันของ PostgreSQL ที่จะติดตั้งให้กับที่เก็บภายนอกของคุณ

  
**การรองรับ Amazon RDS:** Tableau Server เวอร์ชัน 2019.3 และใหม่กว่ารองรับที่เก็บภายนอกที่ใช้ Amazon RDS  
**การรองรับฐานข้อมูล Azure:** Tableau Server เวอร์ชัน 2020.4 และใหม่กว่ารองรับที่เก็บภายนอกที่ใช้ฐานข้อมูล Azure

**การรองรับ Google Cloud:** Tableau Server เวอร์ชัน 2021.4 และใหม่กว่ารองรับที่เก็บภายนอกที่ใช้อินสแตนซ์ Google Cloud SQL  
**การรองรับอินสแตนซ์ PostgreSQL แบบสแตนด์อะโลน:** Tableau Server เวอร์ชัน 2021.2 และใหม่กว่ารองรับที่เก็บภายนอกที่ใช้การติดตั้งฐานข้อมูล PostgreSQL แบบสแตนด์อะโลน

การรองรับ Google Cloud Platform: Tableau Server เวอร์ชัน 2021.4 และใหม่กว่ารองรับที่เก็บภายนอกที่ใช้อินสแตนซ์ PostgreSQL บน Google Cloud Platform

**หมายเหตุ:** เวอร์ชันสูงสุดที่เข้ากันได้สำหรับเวอร์ชัน Tableau Server ใดๆ คือเวอร์ชันหลักขั้นต่ำหรือการอัปเดตเพียงเล็กน้อยสำหรับเวอร์ชันนั้นตัวอย่างเช่น หากเวอร์ชันขั้นต่ำที่เข้ากันได้กับ PostgreSQL คือ 17.7 เวอร์ชันสูงสุดที่เข้ากันได้คือ 17.x โดยที่ <x> เท่ากับหรือสูงกว่า 7

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>เวอร์ชันของ Tableau Server</th><th>เวอร์ชันที่เข้ากันขั้นต่ำได้กับ PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

ความเข้ากันได้แบบดั้งเดิม

ตารางด้านล่างจะประกอบด้วยสองคอลัมน์ ได้แก่

1. เวอร์ชันของ PostgreSQL ที่มาพร้อมกับ Tableau Server ซึ่งเป็นเวอร์ชันที่ติดตั้งกับ Tableau Server สำหรับที่เก็บในเครื่อง
2. ทุกเวอร์ชันของ PostgreSQL รองรับที่เก็บภายนอก

**หมายเหตุ:**  
\- หากเป็น PostgreSQL เวอร์ชันก่อนหน้าเวอร์ชัน 10 ตัวเลขสองหลักแรกจะหมายถึงเวอร์ชันหลัก และเวอร์ชันย่อยจะแสดงด้วยตัวเลขหลักสุดท้าย ยกตัวอย่างเช่น ในเวอร์ชัน 9.4.1 ตัวเลข 9.4 จะหมายถึงเวอร์ชันหลัก และ .1 จะหมายถึงเวอร์ชันย่อย  
\- หากเป็น PostgreSQL เวอร์ชัน 10 หรือใหม่กว่า ตัวเลขหลักแรกจะหมายถึงเวอร์ชันหลัก และเวอร์ชันย่อยจะแสดงด้วยตัวเลขหลักสุดท้าย ยกตัวอย่างเช่น ในเวอร์ชัน 11.1 ตัวเลข 11 จะหมายถึงเวอร์ชันหลัก และ .1 จะหมายถึงเวอร์ชันย่อย  
\- เวอร์ชันของ PostgreSQL ที่มีตัวเลขเวอร์ชันหลักเท่ากัน และมีตัวเลขเวอร์ชันย่อยมากกว่าเวอร์ชันของ Postgres ที่มาพร้อมกับ Tableau Server จะยอมรับการใช้พื้นที่เก็บข้อมูลภายนอกเสมอ พร้อมกับเวอร์ชันเก่าที่อนุญาตอย่างชัดเจน

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>เวอร์ชันของ Tableau Server</td><td>เวอร์ชันของ PostgreSQL&nbsp;(ที่มาพร้อม Tableau Server)</td><td>เวอร์ชันทางเลือกของ PostgreSQL รองรับที่เก็บภายนอก</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.X โดยที่ x มีค่ามากกว่า 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.X โดยที่ x มีค่ามากกว่า 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15 หรือ 9.6.x โดยที่ x มีค่ามากกว่า 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.X โดยที่ x มีค่ามากกว่า 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.X โดยที่ x มีค่ามากกว่า 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15 หรือ 9.6.x โดยที่ x มีค่ามากกว่า 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.X โดยที่ x มีค่ามากกว่า 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15 หรือ 9.6.x โดยที่ x มีค่ามากกว่า 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8 หรือ 12.x โดยที่ x มีค่ามากกว่า 8</p></td></tr><tr><td>2022.1 และใหม่กว่า</td><td>13.3</td><td>13.3 หรือ 13.x โดยที่ x มีค่ามากกว่า 3</td></tr></tbody></table>

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Tableau Server สามารถอัปเกรดและกำหนดค่า Tableau Server ได้