---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10388aa1d76910010053067f2b2f1bf128115b9e23c1b6b6cb0a0e157742d599
title: เปิดใช้งาน AI ใน Tableau สำหรับไซต์ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b3e83362945b706650d420cda0b2412b5064919ae60b50daaf722c139479258
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งาน AI ในไซต์ Tableau Cloud ของคุณ

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

AI ใน Tableau นำความสามารถของ Generative AI ที่เชื่อถือได้มาสู่แพลตฟอร์ม Tableau ทั้งหมดAI ใน Tableau ช่วยเพิ่มประสิทธิภาพการวิเคราะห์ข้อมูลของคุณได้ด้วยการแนะนำขั้นตอนที่จะช่วยคุณล้างข้อมูลในโฟลว์ Tableau Prep, สร้างการคำนวณสำหรับโฟลว์ Tableau Prep หรือเมื่อสร้างการแสดงเป็นภาพ, แนะนำคำถามเชิงลึกเพื่อสำรวจข้อมูลของคุณ, สรุปเมตริกที่สำคัญ, สร้างการแสดงเป็นภาพที่น่าสนใจโดยตรงจากชุดข้อมูลของคุณ และช่วยคุณสำรวจและรวบรวมข้อมูลเชิงลึกในแดชบอร์ด

AI ใน Tableau ขับเคลื่อนโดย Generative AI และรับค่ามาจาก[เลเยอร์การพิทักษ์ของ Einstein](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust_layer.htm) และการควบคุมความปลอดภัยหากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับ AI ใน Tableau โปรดดู [AI ใน Tableau](https://help.tableau.com/current/tableau/th-th/about_tableau_gai.htm)หากต้องการข้อมูลทั่วไปเกี่ยวกับ Einstein Generative AI โปรดดู[เกี่ยวกับ Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) ในความช่วยเหลือของ Salesforce

หัวข้อนี้ประกอบด้วยกระบวนการสำหรับสี่สถานการณ์ที่แตกต่างกัน และจะแนะนำคุณเกี่ยวกับขั้นตอนที่จำเป็นในการกำหนดค่า AIเพื่อใช้งานใน Tableau Cloud ในแต่ละสถานการณ์เหล่านั้นขั้นตอนที่คุณปฏิบัติตามขึ้นอยู่กับสิ่งที่คุณพยายามจะทำ:

- **ลองใช้ AI ฟรี**: หากคุณเป็นลูกค้า Tableau Cloud อยู่แล้ว แต่ไม่มี Tableau+ คุณสามารถเริ่มการทดลองใช้ฟีเจอร์บางรายการของ Tableau Agent เป็นเวลา 60 วันหากต้องการข้อมูลเพิ่มเติม โปรดดู[ลองใช้ Tableau Agent บนไซต์ที่มีอยู่](#Try-AI-Discover)
- **ลูกค้าทดลองใช้:** หากคุณกำลังทดลองใช้ AI ใน Tableau โปรดอ่านคำแนะนำในส่วนหลังของหัวข้อนี้: [เปิดใช้งาน AI ใน Tableau ด้วยการทดลองใช้งานไซต์ใหม่ของ Tableau Cloud](#GenAI_trial)
- **ลูกค้า Tableau Pulse:** ผู้ดูแล Tableau Cloud สามารถเปิดใช้งานสรุปข้อมูลเชิงลึกและการจับคู่เชิงความหมายที่ดีขึ้นสำหรับ Ask Q&A ใน Tableau Pulse ได้ดูรายละเอียดเพิ่มเติมได้ที่ [AI ใน Tableau สำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#tableau-ai-in-tableau-pulse)
- **ลูกค้า Tableau Cloud+ และ Tableau+:** ลูกค้า Tableau Cloud+ และ Tableau+ สามารถกำหนดค่า Tableau Agent ใน Pulse รวมถึงฟีเจอร์ Generative AI และ Tableau Agent อื่นๆฟีเจอร์เหล่านี้ต้องใช้ขั้นตอนการกำหนดค่าเพิ่มเติมใน Salesforce และมีอธิบายไว้ใน[กำหนดค่าไซต์ Tableau Cloud สำหรับ AI](#GenAI_config_SF_Tab)

**การเข้าถึง Tableau Agent ในแอปพลิเคชันอื่นๆ**

- **Tableau Desktop** (เวอร์ชัน 2025.1 ขึ้นไป): ผู้ใช้ที่เข้าสู่ระบบไซต์ Tableau Cloud ที่มี Tableau Cloud+ หรือ Tableau+ ที่เปิดใช้งาน AI จะสามารถเข้าถึง Tableau Agent และกำหนดการตั้งค่าสำหรับ Tableau Agent ในแดชบอร์ดได้ (เวอร์ชัน 2026.2.4 ขึ้นไป)สำหรับรายละเอียดเพิ่มเติม โปรดดูที่[สร้างมุมมองและสำรวจข้อมูลด้วย Tableau Agent](https://help.tableau.com/current/pro/desktop/th-th/desktop_einstein.htm) ใน Tableau Desktop และความช่วยเหลือในการเขียนเว็บ
- **Tableau Prep** (เวอร์ชัน 2025.2 ขึ้นไป): ผู้ใช้ที่เข้าสู่ระบบไซต์ Tableau Cloud ที่มี Tableau Cloud+ หรือ Tableau+ และเปิดใช้งาน AI ไว้ จะสามารถเข้าถึง Tableau Agent ใน Tableau Prep Builder และใน Tableau Cloud สําหรับการเขียนเว็บ Tableau Prep เพื่อช่วยล้างและแปลงข้อมูลของคุณได้หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์นี้ โปรดดู[สร้างโฟลว์ Tableau Prep ด้วย Tableau Agent](https://help.tableau.com/current/prep/th-th/prep_einstein.htm) ในส่วนความช่วยเหลือของ Tableau Prep
- **Tableau Server** (เวอร์ชัน 2025.3 ขึ้นไป): ใช้ Tableau Agent เมื่อคุณเชื่อมต่อกับ Tableau Server ที่เปิดใช้งาน AIหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้ Tableau Agent กับ Tableau Server โปรดดู[เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ](https://help.tableau.com/current/server/th-th/sites_gai_server.htm)

## ข้อกำหนดเบื้องต้นสำหรับการเปิดใช้งาน AI ใน Tableau Cloud

**หมายเหตุ**: AI ใน Tableau ไม่พร้อมใช้งานสำหรับผู้ใช้ Government Cloud

ลูกค้า Tableau Cloud มีตัวเลือกจำนวนหนึ่งในการกำหนดค่า Generative AI ในไซต์ของตนขั้นตอนที่จำเป็นขึ้นอยู่กับฟีเจอร์ที่คุณเข้าถึงและต้องการใช้

- ฟีเจอร์ Tableau Pulse เช่น สรุปข้อมูลเชิงลึก และการจับคู่เชิงความหมายที่ดีขึ้นสำหรับ Ask Q&A จะต้องเปิดใช้งานในการตั้งค่าไซต์ Tableau Cloud แต่คุณไม่จำเป็นต้องเข้าสู่ระบบองค์กร Salesforce
- ต้องเปิดใช้งาน Tableau Agent ใน Pulse ในการตั้งค่าไซต์ Tableau Cloud และต้องเชื่อมต่อกับองค์กร Salesforce ด้วยหากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่าไซต์ Tableau Cloud สำหรับ AI](#GenAI_config_SF_Tab) และ [AI ใน Tableau สำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#tableau-ai)
- หากต้องการใช้ Generative AI ร่วมกับฟีเจอร์อื่นๆ เช่น การเขียนเว็บของ Tableau Cloud, Tableau Prep และ Tableau Catalog คุณต้องมี Tableau Cloud+ หรือ Tableau+ และจำเป็นต้องมีการกำหนดค่าทั้งใน Tableau และ Salesforceสำหรับคำแนะนำ โปรดดู[กำหนดค่าไซต์ Tableau Cloud สำหรับ AI](#GenAI_config_SF_Tab)หากต้องการเปิดใช้งาน AI ใน Tableau สำหรับฟีเจอร์เหล่านี้ คุณจะต้องมีสิ่งต่อไปนี้
    
    - ไซต์ Tableau Cloud ที่มี Tableau Cloud+ หรือ Tableau+หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[เกี่ยวกับรุ่น Tableau Cloud+](https://help.tableau.com/current/online/th-th/to_tab_cloud_plus_features.htm) หรือ[เกี่ยวกับ Tableau+](https://help.tableau.com/current/online/th-th/to_tab_plus_features.htm)
    - องค์กร Salesforce ที่มีการตั้งค่า Einstein Generative AI ไว้เมื่อคุณซื้อ Tableau Cloud+ หรือ Tableau+ จะมีการจัดเตรียมองค์กร Salesforce ไว้ให้คุณหากคุณยังไม่มี แต่คุณจะต้องกำหนดค่าสำหรับ Einstein Generative AIคำแนะนำด้านล่างนี้จะช่วยแนะนำคุณตลอดขั้นตอนนี้
    - อินสแตนซ์ Data Cloudเมื่อคุณซื้อ Tableau Cloud+ หรือ Tableau+ จะมีการจัดเตรียมอินสแตนซ์ Data Cloud ไว้ให้หากคุณยังไม่มี
    - สิทธิ์และข้อมูลเข้าสู่ระบบที่เหมาะสมสำหรับ Tableau และ Salesforceมีคำอธิบายไว้ด้านล่าง
    
    สำหรับคำแนะนำฉบับสมบูรณ์ โปรดไปที่[กำหนดค่าไซต์ Tableau Cloud สำหรับ AI](#GenAI_config_SF_Tab) ด้านล่าง

### สิทธิ์และข้อมูลเข้าสู่ระบบสำหรับเชื่อมต่อ Tableau และ Salesforce

หากต้องการเชื่อมต่อองค์กร Salesforce ของคุณกับไซต์ Tableau คุณจะต้องมีข้อมูลเข้าสู่ระบบของผู้ใช้ที่มีบทบาทและสิทธิ์ต่อไปนี้

- **Tableau**: บทบาท_ผู้ดูแลไซต์ Tableau Cloud (Explorer หรือ Creator)_หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับบทบาทในไซต์และสิทธิ์ โปรดดู[กำหนดบทบาทในไซต์ให้แก่ผู้ใช้](https://help.tableau.com/current/online/th-th/users_site_roles.htm)
- **Salesforce**: สิทธิ์_ปรับแต่งโปรไฟล์แอปพลิเคชัน_หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสิทธิ์นี้ โปรดดู[ความสามารถของผู้ใช้ด้วยสิทธิ์โปรไฟล์ 'ปรับแต่งแอปพลิเคชัน'](https://help.salesforce.com/s/articleView?id=000386451&type=1)ในความช่วยเหลือของ Salesforce
    
    หากคุณได้รับข้อผิดพลาด “API\_CURRENTLY\_DISABLED: API ถูกปิดใช้งานสำหรับผู้ใช้รายนี้” เมื่อพยายามเชื่อมต่อกับองค์กร Salesforce ของคุณ ให้ตรวจสอบโปรไฟล์ผู้ใช้ภายใต้ ระบบ > สิทธิ์ของระบบ และตรวจสอบให้แน่ใจว่าเลือกช่องทำเครื่องหมายเปิดใช้งาน API แล้ว

**หมายเหตุ**: เมื่อองค์กร Salesforce ได้รับการจัดเตรียมไว้สำหรับลูกค้า Tableau Cloud+ หรือ Tableau+ ผู้ใช้ที่เป็นผู้ดูแลที่สร้างขึ้นควรได้รับการกำหนดสิทธิ์ในการปรับแต่งแอปพลิเคชันแล้วหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสิทธิ์นี้ โปรดดู[สิทธิ์แบบกำหนดเอง](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5)และ[ให้สิทธิ์ในการตั้งค่าแบบกำหนดเอง](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5)ในความช่วยเหลือของ Salesforce

## กำหนดค่าไซต์ Tableau Cloud สำหรับ AI

หากต้องการใช้ประโยชน์จาก Generative AI ใน Tableau อย่างเต็มที่ คุณต้องทำการเปลี่ยนแปลงการกำหนดค่าทั้งใน Salesforce และไซต์ Tableau Cloud ของคุณนี่เป็นกระบวนการหลายขั้นตอน และขั้นตอนต่อไปนี้จะอธิบายวิธีดำเนินการตัวเลือกเหล่านี้มีไว้ให้สำหรับลูกค้า Tableau+

โดยสรุปแล้ว การกำหนดค่ามีสองส่วนหลัก ได้แก่ การตั้งค่า Einstein Generative AI ใน Salesforce และการตั้งค่าในไซต์ Tableau Cloud ของคุณ

**หมายเหตุ**: หากคุณมีอินสแตนซ์ Salesforce ที่มี Tableau+ อยู่แล้ว คุณจะต้องปรึกษาผู้ดูแล Salesforce ของคุณเพื่อให้แน่ใจว่ามีการกำหนดค่าองค์กร Salesforce อย่างเหมาะสมหลังจากผู้ดูแล Salesforce กำหนดค่าองค์กร Salesforce เสร็จแล้ว ผู้ดูแลสามารถจัดเตรียมชุดข้อมูลเข้าสู่ระบบสำหรับผู้ใช้ Salesforce ที่มีสิทธิ์ที่จำเป็นให้แก่ผู้ดูแล Tableauผู้ดูแล Tableau สามารถใช้ข้อมูลเข้าสู่ระบบเหล่านั้นเพื่อเปิดใช้งานการเชื่อมต่อ AI ใน Tableau และองค์กร Salesforce นั้นได้

ต่อไปนี้เป็นคำอธิบายขั้นตอนเหล่านี้ พร้อมด้วยคำแนะนำโดยละเอียด:

- ตั้งค่า Einstein Generative AI ใน Salesforce:
    
    [ขั้นตอนที่ 1: เปิดใช้งานองค์กร Salesforce ของคุณ](#GenAI_activate_SForg)
    
    [ขั้นตอนที่ 2: ตั้งค่าผู้ใช้ที่เป็นสถาปนิก Data Cloud](#setup_dc_permissions)
    
    [ขั้นตอนที่ 3: เปิดใช้งาน Data Cloud](#GenAI_enable_DC)
    
    [ขั้นตอนที่ 4: กำหนดค่าองค์กร Salesforce ของคุณ](#configure_SF_org)

- [กำหนดค่า AI ใน Tableau](#GenAI_config_Tab)

### ตั้งค่า Einstein Generative AI ใน Salesforce

หากต้องการตั้งค่า Einstein Generative AI สำหรับองค์กร Salesforce ให้ทำตามขั้นตอนต่อไปนี้

#### ขั้นตอนที่ 1: เปิดใช้งานองค์กร Salesforce ของคุณ

หลังจากการซื้อของคุณเสร็จสมบูรณ์ Salesforce จะส่งอีเมลคำเชิญเพื่อเปิดใช้งานองค์กร Salesforce ใหม่ของคุณหากคุณยังไม่มีเมื่อเปิดใช้งาน คุณจะได้รับบริการองค์กร Salesforce และจะสร้างผู้ใช้ Salesforce Org ของคุณจนเสร็จสิ้น

**หมายเหตุ**: หากคุณระบุ Salesforce ที่มีอยู่แล้ว โปรดทำงานร่วมกับผู้ดูแล Salesforce ของคุณเพื่อเปิดใช้งาน Data Cloud และ Einstein Generative AIหากองค์กรของคุณได้รับการกําหนดค่าเป็น Data Cloud One Companion คุณจะต้องดําเนินการตามขั้นตอน Setup Generative AI ในองค์กรหลักที่เชื่อมต่ออยู่หากต้องการข้อมูลเพิ่มเติม โปรดดูเนื้อหาเกี่ยวกับ [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) ในความช่วยเหลือของ Salesforce

#### ขั้นตอนที่ 2: ตั้งค่าผู้ใช้ที่เป็นสถาปนิก Data Cloud

หากต้องการเปิดใช้งาน Data Cloud คุณต้องมีชุดสิทธิ์สถาปนิก Data Cloudหากคุณไม่เห็นการตั้งค่า Data Cloud ในเมนูการตั้งค่าของคุณ ให้ดำเนินการตามขั้นตอนในส่วนนี้มิฉะนั้น ให้ดำเนินการตามส่วนถัดไปเพื่อเปิดใช้งาน Data Cloud

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับชุดสิทธิ์ Data Cloud โปรดดู[ชุดสิทธิ์มาตรฐานของ Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) ในความช่วยเหลือของ Salesforce

![เมนูการตั้งค่า Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_data_cloud_setup2.png)

##### เพิ่มชุดสิทธิ์สถาปนิก Data Cloud ให้กับผู้ใช้

1. ที่มุมขวาบน ให้เลือกไอคอนตั้งค่า![ไอคอนรูปเฟืองการตั้งค่า Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_icon_19x20.png)
2. เลือกตั้งค่าจากเมนูดรอปดาวน์
    
    ![ตัวเลือกเมนูการตั้งค่า Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_data_cloud_setup3.png)
3. ในกล่อง “ค้นหาด่วน” พิมพ์ผู้ใช้ แล้วเลือก**ผู้ใช้**จากผลลัพธ์
    
    ![เมนูการตั้งค่าผู้ใช้](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_users.png)
4. ในหน้าผู้ใช้ เลือกผู้ใช้ที่ควรมีสิทธิ์ Data Cloudคลิกที่ชื่อผู้ใช้ชื่อแทน หรือชื่อผู้ใช้เพื่อเปิดและแก้ไขโปรไฟล์ผู้ใช้
    
    ![หน้ารายชื่อผู้ใช้ผู้ดูแลใน Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_user_list.png)
5. หากต้องการดูชุดสิทธิ์ที่มอบหมายให้กับผู้ใช้ ในหน้าโปรไฟล์ผู้ใช้ ให้เลื่อนเมาส์ไปที่การมอบหมายชุดสิทธิ์ แล้วเลือกแก้ไขการมอบหมายหากผู้ใช้ได้รับมอบหมายชุดสิทธิ์สถาปนิก Data Cloud หรือผู้ดูแลทางการตลาด Data Cloud แล้ว จะแสดงในชุดสิทธิ์ 5 ชุดแรก
    
    ![](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_user_permissions.png)
6. ในหน้าชุดสิทธิ์ ให้เลือกสิทธิ์สถาปนิก Data Cloud ในชุดสิทธิ์ที่สามารถใช้ได้ จากนั้นเลือกลูกศร เพิ่มเพื่อเพิ่มลงในชุดสิทธิ์ที่เปิดใช้งานจากนั้นเลือกบันทึก
    
    ![หน้าชุดสิทธิ์ใน Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_add_permissions.png)

ตอนนี้คุณน่าจะเห็นการตั้งค่า Data Cloud ในเมนูการตั้งค่า

![เมนูการตั้งค่า Salesforce ที่ไฮไลต์ตัวเลือกเมนูการตั้งค่า Data Cloud](/tableau/current/th-th/online/th-th/Img/tab_gai_data_cloud_setup.png)

#### ขั้นตอนที่ 3: เปิดใช้งาน Data Cloud

เปิดใช้งาน Data Cloud ในองค์กร Salesforce ที่คุณจัดสรรผู้ใช้จะต้องมีชุดสิทธิ์สถาปนิก Data Cloud ที่ได้รับมอบหมายให้เปิดใช้งาน Data Cloudหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่า Data Cloud ใน Salesforce โปรดดู[ตั้งค่าและเปิด Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) ในความช่วยเหลือของ Salesforce

1. เข้าสู่ระบบองค์กร Salesforce ของคุณใน Salesforce
2. ที่มุมขวาบน ให้เลือกไอคอนตั้งค่า![ไอคอนรูปเฟืองการตั้งค่า Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_icon.png)
3. เลือกการตั้งค่า Data Cloud จากเมนูดรอปดาวน์หากคุณไม่เห็นตัวเลือกนี้ ผู้ใช้ของคุณอาจไม่ได้ตั้งค่าสิทธิ์ Data Cloudหากเป็นกรณีนี้ ให้ทำตามขั้นตอนใน[ขั้นตอนที่ 2: ตั้งค่าผู้ใช้ที่เป็นสถาปนิก Data Cloud](#setup_dc_permissions)
    
    ![เมนูการตั้งค่า Salesforce ที่ไฮไลต์ตัวเลือกเมนูการตั้งค่า Data Cloud](/tableau/current/th-th/online/th-th/Img/tab_gai_data_cloud_setup.png)
4. ในหน้าการตั้งค่า Data Cloud ที่มุมซ้ายล่าง ให้เลือกเริ่มต้นเพื่อเริ่มจัดสรร Data Cloud ขององค์กรการดำเนินการนี้อาจใช้เวลาสักครู่
    
    ![หน้าการตั้งค่า Data Cloud ในองค์กร Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_datacloud.png)

กระบวนการดำเนินการโดยอัตโนมัติเมื่อเสร็จแล้ว หน้าของคุณจะมีลักษณะคล้ายกับหน้าด้านล่างนี้

![หน้าจอยินดีต้อนรับสู่ Data Cloud เมื่อการตั้งค่าเริ่มต้นเสร็จสิ้น](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_datacloud2.png)

#### ขั้นตอนที่ 4: กำหนดค่าองค์กร Salesforce ของคุณ

ตั้งค่าองค์กร Salesforce ของคุณให้เปิดใช้งาน Einstein Generative AIการตั้งค่า Data Cloud จะต้องเสร็จสิ้นก่อนจึงจะเปิดใช้งานเลเยอร์การพิทักษ์ของ Einstein ตั้งค่าการปกปิดข้อมูล และเปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI ได้

คุณจะต้องทำสิ่งต่อไปนี้

- เปิดใช้งาน Einstein Generative AI เพื่อซิงค์ Einstein และ Data Cloud และใช้ฟีเจอร์ Generative AI
- ตั้งค่าการพิทักษ์ของ Einstein และตั้งค่าการปกปิดข้อมูลสำหรับข้อมูลระบุตัวตนส่วนบุคคล (PII)
- (ไม่บังคับ) เปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein เพื่อจัดเก็บข้อมูลการตรวจสอบและการให้ข้อเสนอแนะของ Einstein Generative AI ใน Data Cloud

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่า Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) ในความช่วยเหลือของ Salesforce

##### เปิดใช้งาน Einstein

1. ในองค์กร Salesforce ของคุณ หากคุณยังไม่ได้อยู่ในหน้าการตั้งค่า ให้เลือกไอคอนการตั้งค่า![ไอคอนรูปเฟืองการตั้งค่า Salesforce](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_icon.png) ที่มุมขวาบนของหน้าจากนั้นเลือก “ตั้งค่า” จากเมนูดรอปดาวน์
2. ในกล่อง “ค้นหาด่วนสำหรับการตั้งค่า” ให้พิมพ์การตั้งค่า Einstein แล้วเลือกการตั้งค่า Einstein จากผลลัพธ์
    
    ![](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_einstein.png)
3. เปิดใช้งานเปิดใช้งาน Einstein

![กล่องโต้ตอบ “การตั้งค่า Einstein” พร้อมตัวเลือกเพื่อเปิดใช้งาน Generative AI, การพิทักษณ์ และการตรวจสอบของ Einstein](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_einstein_setup.png)

##### ตั้งค่าเลเยอร์การพิทักษ์ของ Einstein

เลเยอร์การพิทักษ์ของ Einstein จะระบุและปกปิดข้อมูลที่ละเอียดอ่อนในข้อความแจ้งก่อนที่จะส่งไปยังโมเดลภาษาขนาดใหญ่ (LLM)เลเยอร์การพิทักษ์ของ Einstein ใช้การปกปิดข้อมูลจริงเพื่อปกป้องข้อมูลที่ละเอียดอ่อน เช่น ข้อมูลส่วนบุคคลที่สามารถระบุตัวตนได้ (PII) ไม่ให้เปิดเผยไปสู่ LLM ภายนอกทําตามขั้นตอนนี้เพื่อสร้างความไว้วางใจใน Generative AI และปรับแต่งการควบคุมความเป็นส่วนตัวของข้อมูลที่รวมอยู่ในประสบการณ์ของผู้ใช้ปลายทาง

**หมายเหตุ**:การตั้งค่า Data Cloud จะต้องเสร็จสิ้นก่อนจึงจะเปิดใช้งานเลเยอร์การพิทักษ์ของ Einstein และกำหนดค่าการปกปิดข้อมูลได้

1. ในหน้าการตั้งค่า Einstein ในส่วนกำหนดการตั้งค่าเลเยอร์การพิทักษ์ของ Einstein ให้เลือกไปยังเลเยอร์การพิทักษ์ของ Einstein
2. ในหน้าเลเยอร์การพิทักษ์ของ Einstein ให้เปิดใช้งานการปกปิดข้อมูลจริงสำหรับโมเดลภาษาขนาดใหญ่ และตั้งค่าตัวเลือกการปกปิด PII สำหรับองค์กรของคุณ
    
    ![หน้าการตั้งค่าเลเยอร์การพิทักษ์ของ Einstein และการปกปิด PII](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_trust_pii_2.png "การตั้งค่าการปกปิด PII ของเลเยอร์การพิทักษ์ของ Einstein")

##### เปิดการเก็บรวบรวมและจัดเก็บข้อมูล Einstein Generative AI

ติดตามการใช้งาน Generative AI ในองค์กร Salesforce ของคุณ และตรวจสอบการใช้งาน AI สอดคล้องกับนโยบายด้านความปลอดภัย ความเป็นส่วนตัว กฎระเบียบ และการกำกับดูแล AI ของคุณฟีเจอร์นี้อาจใช้เครดิต Data Cloudหากต้องการข้อมูลเพิ่มเติม โปรดดู[การใช้งาน AI ใน Tableau](https://help.tableau.com/current/tableau/th-th/tableau_gai_usage.htm)

**หมายเหตุ**:การตั้งค่า Data Cloud จะต้องเสร็จสิ้นก่อนจึงจะสามารถเปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI ได้

1. ในกล่อง “ค้นหาด่วนสำหรับการตั้งค่า” ให้พิมพ์การตรวจสอบ Einstein แล้วเลือกการตรวจสอบ Einstein การวิเคราะห์ และการตั้งค่าการตรวจสอบจากผลลัพธ์
    
    ![กล่องค้นหาด่วนของการตั้งค่า Salesforce Org เพื่อค้นหาหน้าข้อเสนอแนะของ Einstein](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_feedback.png)
2. ในหน้าการตรวจสอบ Einstein การวิเคราะห์ และการตั้งค่าการตรวจสอบ ให้เปิดการตรวจสอบและการให้ข้อเสนอแนะอาจต้องใช้เวลาสองสามชั่วโมงก่อนที่ข้อมูลการตรวจสอบ Einstein Generative AI จะพร้อมใช้งานใน Data Cloud
    
    ![หน้าข้อเสนอแนะของ Einstein ใน Salesforce Org.](/tableau/current/th-th/online/th-th/Img/tab_gai_sf_setup_feedback2.png)

### กำหนดค่า AI ใน Tableau

เปิดใช้งานฟังก์ชัน Generative AI สำหรับฟีเจอร์เฉพาะใน Tableau Cloud โดยทำตามขั้นตอนด้านล่างในบางฟีเจอร์ คุณสามารถเลือกเปิดใช้งานสำหรับผู้ใช้กลุ่มเดียวหรือสำหรับผู้ใช้ทั้งหมดบนไซต์ของคุณได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน AI ใน Tableau สำหรับผู้ใช้ในกลุ่ม](#AI_user_groups)

**หมายเหตุ:** ฟีเจอร์นี้ใช้ Generative AI ซึ่งสร้างขึ้นบนเลเยอร์การพิทักษ์ของ Einstein ข้อมูลของคุณจะปลอดภัยอยู่เสมอผ่านการควบคุมข้อมูลและความเป็นส่วนตัวที่ผสานรวมกับประสบการณ์ผู้ใช้อย่างราบรื่น หากต้องการข้อมูลเพิ่มเติม โปรดดู[เลเยอร์การพิทักษ์ของ Einstein](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust_layer.htm)

1. เข้าสู่ระบบ Tableau Cloud เป็นผู้ดูแลไซต์
2. ในไซต์ที่คุณต้องการเปิดใช้งานฟีเจอร์ Generatvie AI ให้เลือกการตั้งค่า
3. (ไม่บังคับ) ในส่วนการตั้งค่า AI ตามฟีเจอร์ ให้เลือกเมนูการดำเนินการ![เมนูการดำเนินการ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_menu_24x13.png) และเลือกเปิด ถัดจาก Tableau Pulse: สรุปข้อมูลเชิงลึกเกี่ยวกับเมตริกที่สำคัญ และ Tableau Pulse: จับคู่เชิงความหมายได้ดีขึ้นในทุกภาษาเมื่อถามคำถามความสามารถเหล่านี้ไม่จำเป็นต้องใช้องค์กร Salesforce
4. เข้าสู่ระบบองค์กร Salesforce ของคุณ
    
    - เลือกเชื่อมต่อกับ Salesforce
    - ในหน้าเข้าสู่ระบบ|Salesforce ให้ป้อนข้อมูลเข้าสู่ระบบของผู้ใช้ Salesforce สำหรับองค์กร Salesforce
        
        - ID ผู้ใช้ Salesforce ต้องได้รับมอบหมายสิทธิ์ปรับแต่งโปรไฟล์แอปพลิเคชันหากต้องการข้อมูลเพิ่มเติม โปรดดู[ความสามารถของผู้ใช้ด้วยสิทธิ์โปรไฟล์ 'ปรับแต่งแอปพลิเคชัน'](https://help.salesforce.com/s/articleView?id=000386451&type=1)ในความช่วยเหลือของ Salesforce
        - องค์กร Salesforce ต้องเปิดใช้งาน Einstein Generatvie AI
        
        ![หน้าเข้าสู่ระบบ Salesforce มีฟิลด์สำหรับชื่อผู้ใช้และรหัสผ่าน และปุ่ม “เข้าสู่ระบบ” สีฟ้า](/tableau/current/th-th/online/th-th/Img/tab_gai_site_login_sf.png)
    - ในหน้าอนุญาตการเข้าถึง ให้เลือกอนุญาต
    - หลังจากเชื่อมต่อกับองค์กร Salesforce ของคุณสำเร็จแล้ว คุณยังสามารถแก้ไข ทดสอบ หรือลบการเชื่อมต่อได้ตามต้องการ
        
        ![การตั้งค่าไซต์ AI ใน Tableau ที่แสดงในส่วนเชื่อมต่อ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. สำหรับแต่ละฟีเจอร์ AI ใน Tableau ที่คุณต้องการเปิดใช้งาน ให้เลือกเมนูการดำเนินการ ![เมนูการดำเนินการ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_menu.png)จากนั้นเลือกเปิดใช้งานเลือกจากฟีเจอร์ต่อไปนี้
    
    - Tableau Agent ใน Pulse: ค้นพบข้อมูลเชิงลึกยิ่งขึ้นด้วยการวิเคราะห์แบบสนทนา: ให้ผู้ใช้สามารถสำรวจกลุ่มเมตริกโดยใช้ Tableau Agent ใน PulseTableau Agent ใน Pulse ใช้อัลกอริทึมทางสถิติเพื่อตรวจสอบเมตริกที่จัดกลุ่มและนำเสนอข้อมูลเชิงลึกที่เกี่ยวข้อง น่าสนใจ และควรค่าแก่การตรวจสอบหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์นี้ โปรดดู[เปิดใช้งาน Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)
        
        **หมายเหตุ:** Q&A เวอร์ชันปรับปรุง (Discover) ได้เปลี่ยนชื่อเป็น Tableau Agent ใน Pulseฟังก์ชันการทำงานยังคงเหมือนเดิมมีเพียงชื่อเท่านั้นที่เปลี่ยนแปลง
    - Tableau Agent ในการเขียน: สร้างการแสดงเป็นภาพหรือทำงานต่างๆ โดยใช้ UI แบบสนทนา: ให้ผู้ใช้สามารถสร้างการแสดงเป็นภาพ รวมทั้งสร้างและทำความเข้าใจการคำนวณด้วยความช่วยเหลือของ Tableau Agent ในการเขียนเว็บ Tableau Cloud และใน Tableau Desktop (เวอร์ชัน 2025.1 ขึ้นไป)หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent โปรดดู[สำรวจข้อมูลของคุณด้วย Tableau Agent](https://help.tableau.com/current/online/th-th/web_author_einstein.htm)
    - Tableau Agent ในแดชบอร์ด: มอบสรุปและข้อมูลเชิงลึกบนแดชบอร์ด และช่วยให้ผู้ใช้ถามคำถามเกี่ยวกับข้อมูลของตนโดยใช้ภาษาที่เป็นธรรมชาติ: เปิดใช้งานผู้ใช้แดชบอร์ดเพื่อรับภาพรวมหรือข้อมูลเชิงลึกเกี่ยวกับแดชบอร์ดของตนได้อย่างรวดเร็ว รวมถึงค้นหาแหล่งข้อมูลเบื้องหลังเพื่อถามคำถามเกี่ยวกับข้อมูลของตนผู้เขียนแดชบอร์ดสามารถควบคุมการเข้าถึงความสามารถเหล่านี้ รวมถึงกำหนดค่าเวิร์กชีตและข้อมูลเชิงลึกที่จะรวมไว้ด้วยได้หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Agent ในแดชบอร์ด](https://help.tableau.com/current/pro/desktop/th-th/dashboard_narratives_overview.htm)
        
        **หมายเหตุ**: Tableau Agent ในแดชบอร์ดกำหนดให้ผู้ใช้ต้องมีสิทธิ์การเข้าถึง AI และความสามารถของสิทธิ์ในการค้นหาข้อมูลทั้งหมดบนเวิร์กบุ๊กทั้งหมดที่ต้องการใช้ Tableau Agentสิทธิ์ในการค้นหาข้อมูลทั้งหมดช่วยให้มั่นใจว่าเอเจนต์มีสิทธิ์เข้าถึงข้อมูลทั้งหมดที่จำเป็นต่อการทำงานในฐานะผู้ดูแลระบบ คุณยังสามารถกำหนดค่าตัวเลือกเพื่อให้ผู้ใช้ขอสิทธิ์การเข้าถึงได้โดยตรงใน Tableau Agentหากต้องการข้อมูลเพิ่มเติม โปรดดู [อนุญาตให้ผู้ใช้ขอสิทธิ์เข้าถึง Tableau Agent ในแดชบอร์ด](#request_permissions) และ [สิทธิ์](https://help.tableau.com/current/online/th-th/permissions.htm#DashboardAgent)
    - Tableau Agent ใน Tableau Prep: แนะนำขั้นตอนในการล้างและแปลงข้อมูลของคุณ: ให้ผู้ใช้สามารถล้างข้อมูล สร้างฟิลด์ที่คำนวณ และสร้างโฟลว์ได้ด้วยความช่วยเหลือของ Tableau Agentฟีเจอร์นี้พร้อมใช้งานในการเขียนเว็บ Tableau Prep ใน Tableau Cloud และใน Tableau Prep Builder (เวอร์ชัน 2025.2 ขึ้นไป)หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ใน Tableau Prep โปรดดู[สร้างโฟลว์ Tableau Prep ด้วย Tableau Agent](https://help.tableau.com/current/prep/th-th/prep_einstein.htm)
    - Tableau Agent ใน Tableau Catalog: คำอธิบายแอสเซทฉบับร่าง ให้ผู้ใช้สามารถสร้างคำอธิบายสำหรับแหล่งข้อมูล เวิร์กบุ๊ก และตารางได้โดยอัตโนมัติหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Generatvie AI ใน Tableau Catalog โปรดดู[จัดการเนื้อหาเว็บ](https://help.tableau.com/current/pro/desktop/th-th/qs_content_page.htm)
    - Tableau Knowledge: จัดการและเพิ่มประสิทธิภาพความรู้ทางธุรกิจเพื่อปรับปรุงความแม่นยำของเอเจนต์ AI: ใช้ Tableau Knowledge เพื่อสร้างกราฟความรู้ที่เชื่อมต่อซึ่งรวมเนื้อหา Tableau Cloud ที่เชื่อถือได้ (เวิร์กบุ๊ก แหล่งข้อมูล ชีต) เข้ากับบริบทขององค์กรและการตั้งค่าของธุรกิจหากต้องการข้อมูลเพิ่มเติม โปรดดู “เกี่ยวกับ Tableau Knowledge”
        
        ![ส่วนการตั้งค่าไซต์ AI ใน Tableau แสดงรายการฟีเจอร์ AI ที่พร้อมใช้งาน](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_agent_264.1.png)

#### เปิดใช้งาน AI ใน Tableau สำหรับผู้ใช้ในกลุ่ม

คุณสามารถเปิดใช้งานฟีเจอร์ AI ใน Tableau สำหรับกลุ่มผู้ใช้กลุ่มเดียวหรือผู้ใช้ทั้งหมดบนไซต์ขณะนี้ตัวเลือกนี้พร้อมใช้งานสำหรับฟีเจอร์ Tableau Agent ใน Pulse (บางฟีเจอร์), Tableau Agent ในการเขียน และฟีเจอร์ Tableau Agent ใน Tableau Prepหากต้องการเรียนรู้วิธีสร้างกลุ่มผู้ใช้สำหรับฟีเจอร์ AI in Tableau เหล่านี้ โปรดดู[สร้างกลุ่มและเพิ่มผู้ใช้](https://help.tableau.com/current/online/th-th/to_add_users_groups.htm)

1. ภายใต้ AI ใน Tableau ให้เลือกเมนูการดำเนินการ![เมนูการดำเนินการ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_menu_24x13.png)สำหรับฟีเจอร์ที่คุณต้องการตั้งค่าการเข้าถึงในกลุ่ม
2. หากไม่ได้เปิดฟีเจอร์นี้ ให้เลือกเปิด
3. เลือกเมนูการดำเนินการ![เมนูการดำเนินการ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_menu_24x13.png)อีกครั้ง จากนั้นเลือกเลือกกลุ่มผู้ใช้
    
    ![เมนูเลือกการดำเนินการกับกลุ่มผู้ใช้](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_group_menu.png)
4. ในกล่องโต้ตอบเลือกกลุ่มผู้ใช้ ให้เลือกกลุ่มผู้ใช้กลุ่มเดียว จากนั้นคลิกนำไปใช้เฉพาะผู้ใช้ในกลุ่มผู้ใช้นี้เท่านั้นที่จะสามารถเข้าถึง Tableau Agent ในฟีเจอร์ด้านที่เลือกได้ผู้ใช้รายอื่นทั้งหมดอาจสามารถคลิกไอคอน Tableau Agent ได้ แต่จะได้รับข้อผิดพลาดเกี่ยวกับสิทธิ์
    
    ![กล่องโต้ตอบเลือกกลุ่มผู้ใช้](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_select_user_groups.png)
5. คลิกบันทึกที่ด้านบนของหน้าเพื่อบันทึกการตั้งค่าไซต์ของคุณ

#### อนุญาตให้ผู้ใช้ขอสิทธิ์เข้าถึง Tableau Agent ในแดชบอร์ด

หากต้องการใช้ Tableau Agent ในแดชบอร์ด ผู้ใช้ต้องได้รับทั้งสิทธิ์การเข้าถึง AI และการค้นหาข้อมูลทั้งหมดบนเวิร์กบุ๊กคุณสามารถอนุญาตให้ผู้ใช้ที่เปิด Tableau Agent โดยไม่มีสิทธิ์เหล่านี้ขอสิทธิ์ได้โดยตรงจากมุมมองแดชบอร์ดเมื่อเปิดใช้งาน ผู้ใช้จะเห็นตัวเลือกในการขอสิทธิ์การเข้าถึง เมื่อเปิด Tableau Agent ในแดชบอร์ดระบบจะส่งอีเมลคำขอเข้าถึงไปยังเจ้าของเนื้อหาหรือเจ้าของโครงการ ซึ่งจะสามารถให้สิทธิ์ที่จำเป็นแก่พวกเขาได้

1. เข้าสู่ระบบไซต์ Tableau Cloud ของคุณในฐานะผู้ดูแลไซต์
2. ในบานหน้าต่างนำทาง ให้คลิกการตั้งค่า
3. ในแท็บทั่วไป ให้เลื่อนไปที่ส่วนขอสิทธิ์เข้าถึงสำหรับฟีเจอร์ AI
4. เลือกช่องทำเครื่องหมายสำหรับ ให้ผู้ใช้ขอสิทธิ์การเข้าถึง AIและการสืบค้นข้อมูลทั้งหมด
    
    ![กล่องโต้ตอบการตั้งค่าไซต์เพื่อเปิดใช้งานตัวเลือกขอสิทธิ์เข้าถึงฟีเจอร์ AI](/tableau/current/th-th/online/th-th/Img/tab_gai_dashboard_site_settings_request_access.png)
5. ที่ด้านบนหรือด้านล่างของหน้าการตั้งค่า ให้คลิก บันทึก

## เปิดใช้งาน AI ใน Tableau ด้วยการทดลองใช้งานไซต์ใหม่ของ Tableau Cloud

คุณสามารถทดสอบ AI ใน Tableau บนไซต์ Tableau ใหม่ได้โดยสมัครทดลองใช้ Tableau Cloud ฟรีหากต้องการเริ่มต้นทดลองใช้งาน [โปรดกรอกแบบฟอร์มลงชื่อสมัครใช้](https://www.tableau.com/th-th/products/trial) หรือติดต่อเจ้าหน้าที่ฝ่ายบริหารดูแลบัญชีของคุณเมื่อคุณลงชื่อสมัครใช้แล้ว คุณจะได้รับสิทธิ์ในการเข้าถึงไซต์ Tableau Cloud ใหม่

ในฐานะผู้ใช้ทดลองใช้งาน การกำหนดค่าส่วนใหญ่จะตั้งค่าไว้ให้คุณแม้ว่าการร้องขอจะไม่มีค่าใช้จ่ายเมื่อทดลองใช้งาน แต่จำนวนการร้องขอที่คุณสามารถทำได้ต่อชั่วโมงอาจมีข้อจำกัด

การทดลองใช้ไซต์ใหม่ Tableau Cloud มีฟีเจอร์ AI ใน Tableau ดังต่อไปนี้

- Tableau Agent ใน PulseTableau Pulse สรุปข้อมูลเชิงลึกและการจับคู่ความหมาย Tableau Pulse เมื่อถามคําถามไม่จําเป็นต้องมี Tableau+ ดังนั้นคุณจึงไม่จําเป็นต้องมีไซต์ทดลองใช้เพื่อเปิดใช้งานฟีเจอร์เหล่านั้น
- ฟีเจอร์ Tableau Agent ในการสร้างสรรค์เนื้อหาบนเว็บ, Tableau Desktop (เวอร์ชัน 2025.1 และใหม่กว่า) และ Tableau Prep Builder (เวอร์ชัน 2025.2 และใหม่กว่า)
- Tableau Agent ในแดชบอร์ด

ฟีเจอร์และตัวเลือกต่อไปนี้จะไม่สามารถใช้ได้เมื่อใช้ประสบการณ์ทดลองใช้งาน:

- Tableau Agent ใน Tableau Catalog
- Tableau Knowledge
- การปกปิดข้อมูลที่ปรับแต่ง
- เส้นทางการตรวจสอบใน Data Cloud

> [!TIP]
> 
> **เคล็ดลับ:** คุณไม่สามารถเพิ่มสิทธิ์ทดลองใช้งานฟีเจอร์ AI ทั้งหมดใน Tableau ไปยังไซต์ Tableau ที่มีอยู่แล้วได้อย่างไรก็ตาม คุณสามารถลองใช้ Tableau Agent ใน Pulse บนไซต์ที่มีอยู่ได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[ลองใช้ Tableau Agent บนไซต์ที่มีอยู่](#Try-AI-Discover)

หากต้องการเริ่มใช้ AI ใน Tableau ให้ดำเนินการตามขั้นตอนต่อไปนี้:

1. เข้าสู่ระบบการทดอองใช้ไซต์ Tableau Cloud ในฐานะผู้ดูแลไซต์
2. เลือกการตั้งค่า
3. ในส่วน AI ใน Tableauการตั้งค่า AI ตามฟีเจอร์ ให้เลือกเมนูการดำเนินการ![เมนูการดำเนินการ](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_actions_menu.png)จากนั้นเลือกเปิด
    
    **หมายเหตุ**: ในบางฟีเจอร์ คุณสามารถเลือกเปิดใช้งานสำหรับผู้ใช้กลุ่มเดียวหรือสำหรับผู้ใช้ทั้งหมดบนไซต์ของคุณได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน AI ใน Tableau สำหรับผู้ใช้ในกลุ่ม](#AI_user_groups)
    
    ![หน้าการตั้งค่าไซต์ AI ใน Tableau ที่คุณสามารถเปิดใช้งานฟีเจอร์ AI สำหรับไซต์ทดลองใช้ของคุณได้](/tableau/current/th-th/online/th-th/Img/tab_gai_admin_trials_264.1.png)
4. เลือกจากฟีเจอร์ต่อไปนี้
    
    - สรุปข้อมูลเชิงลึกของ Tableau Pulse: สรุปข้อมูลเชิงลึกสำคัญเกี่ยวกับเมตริกที่ผู้ใช้ติดตามเพื่อให้ผู้ใช้ของคุณสามารถดูสรุปข้อมูลเชิงลึกแบบเฉพาะตัว และรับภาพรวมโดยย่อเกี่ยวกับการเปลี่ยนแปลงที่สำคัญสำหรับเมตริกของผู้ใช้หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Generatvie AI ใน Tableau Pulse โปรดดู [AI ใน Tableau สำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#tableau-ai-in-tableau-pulse)
    - การจับคู่เชิงความหมายของ Tableau Pulse: จับคู่เชิงความหมายได้ดีขึ้นในทุกภาษาสำหรับ Ask Q&A: ให้ผู้ใช้ได้รับผลลัพธ์เชิงความหมายที่ดีที่สุดเมื่อใช้ Ask Q&A เพื่อสำรวจเมตริกเดียวในภาษาใดก็ได้หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์นี้ โปรดดู[เปิดใช้งานการจับคู่เชิงความหมายที่ดีขึ้นสำหรับ Ask Q&A ใน Tableau](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)
    - Tableau Agent ใน Pulse: ค้นพบข้อมูลเชิงลึกยิ่งขึ้นด้วยการวิเคราะห์แบบสนทนา: ช่วยให้ผู้ใช้สามารถสำรวจกลุ่มเมตริกโดยใช้ Tableau Agent ใน Pulse และแสดงข้อมูลเชิงลึกที่เกี่ยวข้อง น่าสนใจ และควรค่าแก่การตรวจสอบหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์นี้ โปรดดู[เปิดใช้งาน Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)
    - Tableau Agent ในการเขียน: สร้างการแสดงเป็นภาพข้อมูลหรือทำงานต่างๆ โดยใช้ UI แบบสนทนาเพื่อให้ผู้ใช้สามารถสร้างการแสดงเป็นภาพ รวมทั้งสร้างและทำความเข้าใจการคำนวณด้วยความช่วยเหลือของ Tableau Agentหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ในการเขียนเว็บของ Tableau Cloud โปรดดู[สำรวจข้อมูลของคุณด้วย Tableau Agent](https://help.tableau.com/current/online/th-th/web_author_einstein.htm)
    - Tableau Agent ในแดชบอร์ด: มอบสรุปและข้อมูลเชิงลึกบนแดชบอร์ด และช่วยให้ผู้ใช้ถามคำถามเกี่ยวกับข้อมูลของตนโดยใช้ภาษาที่เป็นธรรมชาติ: เปิดใช้งานผู้ใช้แดชบอร์ดเพื่อรับภาพรวมหรือข้อมูลเชิงลึกเกี่ยวกับแดชบอร์ดของตนได้อย่างรวดเร็ว รวมถึงค้นหาแหล่งข้อมูลเบื้องหลังเพื่อถามคำถามเกี่ยวกับข้อมูลของตนผู้เขียนแดชบอร์ดสามารถควบคุมการเข้าถึงความสามารถเหล่านี้ รวมถึงกำหนดค่าเวิร์กชีตและข้อมูลเชิงลึกที่จะรวมไว้ด้วยได้หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Agent ในแดชบอร์ด](https://help.tableau.com/current/pro/desktop/th-th/dashboard_narratives_overview.htm)คุณต้องเลือกเปิดใช้งานฟีเจอร์นี้ก่อน
        
        **หมายเหตุ**: Tableau Agent ในแดชบอร์ดกำหนดให้ผู้ใช้ต้องมีสิทธิ์การเข้าถึง AI และความสามารถของสิทธิ์ในการค้นหาข้อมูลทั้งหมดบนเวิร์กบุ๊กทั้งหมดที่ต้องการใช้ Tableau Agentสิทธิ์ในการค้นหาข้อมูลทั้งหมดช่วยให้มั่นใจว่าเอเจนต์มีสิทธิ์เข้าถึงข้อมูลทั้งหมดที่จำเป็นต่อการทำงานหากต้องการข้อมูลเพิ่มเติม โปรดดู[สิทธิ์](https://help.tableau.com/current/online/th-th/permissions.htm#DashboardAgent)
    - Tableau Agent ใน Tableau Prep: แนะนําขั้นตอนในการล้างและแปลงข้อมูลของคุณ: ช่วยให้ผู้ใช้สามารถใช้ Tableau Agent เพื่อช่วยล้างข้อมูล สร้างฟิลด์ที่คํานวณ และสร้างโฟลว์ฟีเจอร์นี้พร้อมใช้งานในการเขียนเว็บ Tableau Prep ใน Tableau Cloud และใน Tableau Prep Builder (เวอร์ชัน 2025.2 ขึ้นไป)หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ใน Tableau Prep โปรดดู[สร้างโฟลว์ Tableau Prep ด้วย Tableau Agent](https://help.tableau.com/current/prep/th-th/prep_einstein.htm)
5. ไปยังโฟลว์เวิร์กบุ๊ก Tableau, แดชบอร์ด หรือ Tableau Prep และเลือกไอคอน Tableau Agent ![ไอคอน Tableu Agent](/tableau/current/th-th/online/th-th/Img/tab_gai_desktop_agent_icon.png) เพื่อเปิดแผง Tableau Agent และพิมพ์คำขอใน Tableau Prep Builder ผู้ใช้จะต้องเข้าสู่ระบบไซต์ของ Cloud โดยเปิด AI ใน Tableau ไว้ จึงจะเห็นไอคอน

**สำคัญ**: หากต้องการใช้ AI ใน Tableau บนไซต์การใช้งานจริงหลังจากช่วงทดลองใช้งานสิ้นสุดลง คุณจะต้องซื้อ Tableau Cloud+ หรือ Tableau+ ให้เชื่อมต่อกับองค์กร Salesforce ที่มีการตั้งค่า Einstein Generative AI และดำเนินการตามขั้นตอนการกำหนดค่าตามที่อธิบายไว้ข้างต้นในหัวข้อนี้ให้ครบถ้วน

## ลองใช้ Tableau Agent บนไซต์ที่มีอยู่

คุณสามารถลองใช้ Tableau Agent ใน Pulse บนไซต์ Tableau ที่มีอยู่ของคุณด้วยการตั้งค่าลองใช้ไซต์ AIการทดลองใช้ฟรีนี้มีระยะเวลา 60 วันและจํากัดเฉพาะ Tableau Agent ใน Pulse เท่านั้นหากต้องการเรียนรู้เพิ่มเติม โปรดดู[ลองใช้ Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/tableau_gai_trial.htm)Tableau Agent ใน Pulse เดิมเรียกว่า Q&A เวอร์ชันปรับปรุง (Discover)

> [!TIP]
> 
> **เคล็ดลับ:** ลองใช้ AI กับไซต์ Tableau ที่มีอยู่ ไม่มีการเข้าถึง Tableau Agent สําหรับการเขียนเว็บหรือแดชบอร์ดหากต้องการลองใช้ฟีเจอร์ AI อื่นๆ ใน Tableau คุณต้องลงทะเบียนเพื่อทดลองใช้ไซต์ใหม่ Tableau Cloudหากต้องการข้อมูลเพิ่มเติม โปรดดู [เปิดใช้งาน AI ใน Tableau ด้วยการทดลองใช้งานไซต์ใหม่ของ Tableau Cloud](#GenAI_trial)

หากคุณไม่มี Tableau+ แต่มีไซต์ Tableau Cloud อยู่แล้ว คุณสามารถลองใช้ Tableau Agent ด้วยการตั้งค่าไซต์ ลองใช้ AI ได้

คุณสามารถทดลองใช้ฟีเจอร์ AI ใน Tableau ต่อไปนี้

- Tableau Agent ใน Pulse
- Tableau Agent ใน Tableau Prep (เวอร์ชัน 2026.3.1 ขึ้นไป)

การทดลองใช้ฟรีนี้มีระยะเวลา 60 วันและจำกัดเฉพาะฟีเจอร์ Tableau Agent เหล่านี้เท่านั้นTableau Agent ใน Pulse เดิมเรียกว่า Q&A เวอร์ชันปรับปรุง (Discover)หากต้องการเรียนรู้เพิ่มเติม โปรดดู[ลองใช้ Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/tableau_gai_trial.htm)หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ใน Tableau Prep โปรดดู[ทดลองใช้งาน Tableau Agent ใน Prep ฟรี](https://help.tableau.com/current/prep/th-th/prep_einstein.htm#try-tableau-agent-in-prep-for-free)

### เริ่มการทดลองใช้ของคุณ

**หมายเหตุ**: ก่อนเริ่มการทดลองใช้ Tableau Pulse ตรวจสอบว่าได้รับการตั้งค่าบนไซต์ของคุณแล้วหากต้องการเรียนรู้วิธีเปิดใช้งาน Tableau Pulse โปรดดู [ตั้งค่าไซต์สําหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm)

ไม่มีทางหยุดการทดลองใช้ชั่วคราวได้หลังจากเริ่มต้นแล้วการเริ่มการทดลองใช้จะเปิดใช้งาน Tableau Agent ใน Pulse และ Tableau Agent ใน Tableau Prep สำหรับไซต์ของคุณโดยอัตโนมัติคุณสามารถปิดฟีเจอร์แต่ละรายการได้เมื่อเริ่มการทดลองใช้แต่การทดลองใช้จะยังคงดำเนินต่อไปตลอดระยะเวลา 60 วันเต็ม

1. ในบานหน้าต่างนำทางของ Tableau Cloud ให้เลือกการตั้งค่า
2. ภายใต้ AI ใน Tableau > ลองใช้ AI ให้เลือก เริ่มทดลองใช้ฟรี
3. ที่ด้านบนของหน้าการตั้งค่า ให้เลือกบันทึก
    
    ![การตั้งค่าไซต์ AI ใน Tableau สำหรับการลองใช้ AI ได้ฟรี](/tableau/current/th-th/online/th-th/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

ไม่จําเป็นต้องกําหนดค่าเพิ่มเติมสําหรับการทดลองใช้AI ใน Tableau ขับเคลื่อนโดย Generative AI Einstein ใน Salesforce แต่คุณไม่จําเป็นต้องเชื่อมต่อไซต์ Tableau กับ Salesforce ตลอดระยะเวลาการทดลองใช้การทดลองใช้จะเชื่อมต่อกับองค์กร Salesforce ที่ใช้ร่วมกันโดยอัตโนมัติ

### จำกัดการทดลองใช้เฉพาะผู้ใช้ที่เฉพาะเจาะจง

ตามค่าเริ่มต้น Tableau Agent ใน Tableau Pulse และ Tableau Prep พร้อมใช้งานสำหรับผู้ใช้ทุกคนในไซต์ของคุณหากคุณต้องการให้ผู้ใช้เพียงบางส่วนเท่านั้นที่สามารถทดสอบ Tableau Agent ใน Tableau Prep ได้ คุณสามารถจำกัดการเข้าถึงเฉพาะกลุ่มผู้ใช้ได้

1. ในบานหน้าต่างนำทางของ Tableau Cloud ให้เลือกการตั้งค่า
2. ภายใต้ AI ใน Tableau > การตั้งค่า AI ตามฟีเจอร์ ให้เลือกเมนูการดำเนินการ (...) สำหรับฟีเจอร์ของคุณ
3. เลือกการเข้าถึงของผู้ใช้
4. เลือกกลุ่มผู้ใช้ที่จะจํากัดสิทธิ์เข้าถึง จากนั้นเลือก นําไปใช้
    
    ![กล่องโต้ตอบเลือกกลุ่มผู้ใช้](/tableau/current/th-th/online/th-th/Img/tab_gai_site_setting_select_user_groups.png)
5. ที่ด้านบนของหน้าการตั้งค่า ให้เลือก**บันทึก**