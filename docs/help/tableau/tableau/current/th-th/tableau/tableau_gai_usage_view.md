---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34637e5caef6f683ea29d0452961534c2ae3484c2966634da60dd948ecd0cf6f
title: ดูการใช้เครดิต
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/th-th/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34510becba78d08fed2c7ae59d27c4f299626f4c2ce03e8645a4cad473cf8308
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ดูการใช้เครดิต

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**หมายเหตุ**: ตั้งแต่เดือนตุลาคม 2025 เป็นต้นไป AI ใน Tableau จะไม่ใช้เครดิตคำขอ Einstein สำหรับการใช้งาน AI อีกต่อไป บริการอื่นๆ เช่น บริการ Data 360 ยังคงสามารถใช้เครดิตประเภทอื่นได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[คำถามที่พบบ่อยเกี่ยวกับคำขอ Einstein และข้อมูลอัปเดตการ์ดอัตราเครดิต Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1)

หากคุณใช้ฟีเจอร์ Generative AI ใน Tableau ระบบอาจใช้เครดิต Data 360 หากคุณใช้ฟีเจอร์การรวบรวมและจัดเก็บข้อมูล Einstein (หรือที่เรียกว่าเส้นทางการตรวจสอบ) เป็นส่วนหนึ่งของการตั้งค่า AI ใน Tableau หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์นี้ โปรดดู[ข้อมูลการตรวจสอบและข้อเสนอแนะเกี่ยวกับ Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) ในความช่วยเหลือของ Salesforce

เพื่อช่วยคุณติดตามการใช้งานของคุณ คุณสามารถใช้ตัวเลือกต่อไปนี้

**ใน Salesforce Data 360** :

- ใช้ Digital Wallet เพื่อดูจำนวนเครดิต Data 360 ทั้งหมดที่ใช้ไปและจำนวนคำขอที่เหลืออยู่
    
    **หมายเหตุ**: คุณอาจเห็นยอดคงเหลือสำหรับคำขอ Einstein ใน Digital Wallet ของคุณ อย่างไรก็ตาม คำขอ Einstein จะไม่ถูกใช้โดยฟีเจอร์ AI ใน Tableau อีกต่อไป โดยมีผลตั้งแต่วันที่ 6 ตุลาคม 2025
- ดูแดชบอร์ดที่สร้างไว้ล่วงหน้าเพื่อดูจำนวนผู้ใช้ จำนวนคำขอ การใช้งานโทเค็นรายสัปดาห์ และความคิดเห็นของผู้ใช้ตามพื้นที่ฟีเจอร์

**ใน Tableau**

- เชื่อมต่อกับ Data 360 และสร้างการแสดงเป็นภาพโดยใช้ข้อมูลจากตาราง Digital Wallet หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการเชื่อมต่อกับตารางข้อมูล Digital Wallet ใน Tableau โปรดดู[ค้นหาข้อมูล Digital Wallet ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) ในความช่วยเหลือของ Salesforce

## ดูการใช้เครดิตด้วย Digital Wallet

Digital Wallet เป็นเครื่องมือการจัดการบัญชีฟรีที่นำเสนอใน Data 360 สำหรับองค์กร Salesforce ของคุณ โดยจะให้ข้อมูลและเครื่องมือแบบเกือบเรียลไทม์เพื่อช่วยคุณจัดการการใช้งาน ในหน้าแรกของ Digital Wallet คุณสามารถดูสรุปจำนวนเครดิตที่ใช้ไปและจำนวนที่เหลืออยู่ คุณสามารถเจาะลึกรายละเอียดเพื่อดูรายละเอียดการใช้งานตามประเภท ตามวัน และเวลาได้ หากต้องการข้อมูลทั่วไปเกี่ยวกับ Digital Wallet โปรดดู[เกี่ยวกับ Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) ในความช่วยเหลือของ Salesforce

![หน้าสรุปกระเป๋าเงินดิจิทัลใน Salesforce Data Cloud](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_digital_wallet_summary.png)

### สิทธิ์

หากต้องการเข้าถึง Digital Wallet ในองค์กร Salesforce คุณจะต้องได้รับมอบหมายสิทธิ์ดูการใช้งาน หากโปรไฟล์ผู้ใช้ของคุณเป็นผู้ดูแล สิทธิ์นี้เปิดใช้งานตามค่าเริ่มต้น และคุณสามารถเข้าถึงการ์ดการใช้งานของ Digital Wallet เพื่อดูการใช้เครดิตของคุณ

ในฐานะผู้ดูแล คุณสามารถเพิ่มสิทธิ์ดูการใช้งานลงในชุดสิทธิ์ที่กำหนดเอง ชุดสิทธิ์นั้นสามารถนำไปใช้กับโปรไฟล์และผู้ใช้แต่ละรายได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสิทธิ์ที่กำหนดเอง โปรดดู[สิทธิ์ที่กำหนดเอง](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5)ในความช่วยเหลือของ Salesforce

คุณสามารถเพิ่มสิทธิ์ดูการใช้งานลงในโปรไฟล์ผู้ใช้เพื่อให้ผู้ใช้ทุกคนที่มีโปรไฟล์ประเภทนั้นสามารถเข้าถึง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสิทธิ์ของ Digital Wallet โปรดดู[สิทธิ์ของ Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) ในความช่วยเหลือของ Salesforce

หากต้องการเปิดใช้งานสิทธิ์นี้สำหรับโปรไฟล์ผู้ใช้ ให้ทำดังต่อไปนี้

1. ในองค์กร Salesforce ของคุณ ที่มุมขวาบน ให้เลือกไอคอนตั้งค่า ![ไอคอนรูปเฟืองการตั้งค่า Salesforce](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_setup_icon_19x20.png)
2. เลือกตั้งค่าจากเมนูดรอปดาวน์
    
    ![ตัวเลือกเมนูการตั้งค่า Salesforce](/tableau/current/th-th/tableau/th-th/Img/tab_gai_data_cloud_setup3.png)
3. ในกล่องค้นหาด่วน พิมพ์ผู้ใช้งาน แล้วเลือก**โปรไฟล์**จากผลลัพธ์
    
    ![เมนูผู้ใช้การตั้งค่า Salesforce ที่แสดงตัวเลือกโปรไฟล์](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_setup_user_profile_menu.png)
4. ในหน้าโปรไฟล์ เลือกชื่อโปรไฟล์ของประเภทผู้ใช้ที่ควรมีสิทธิ์ดูการใช้งาน คลิกชื่อโปรไฟล์เพื่อเปิดและแก้ไขสิทธิ์ให้กับผู้ใช้ทั้งหมดที่มีโปรไฟล์นั้น
    
    ![หน้าโปรไฟล์ผู้ใช้ Salesforce](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_setup_profiles.png)
5. ในหน้า โปรไฟล์ของผู้ใช้ เลื่อนลงไปที่ส่วนระบบ แล้วเลือกสิทธิ์ของระบบ
    
    ![หน้าการตั้งค่าโปรไฟล์ผู้ใช้ Salesforce](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_setup_sys_permissions.png)
6. ในหน้าสิทธิ์ของระบบ คลิกแก้ไข
    
    ![ตัวเลือกการแก้ไขสิทธิ์ของระบบ Salesforce](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. เลื่อนลงไปที่สิทธิ์ดูการใช้งาน และเลือกช่องทำเครื่องหมายเปิดใช้งานแล้ว จากนั้นคลิกบันทึก
    
    ![หน้าโปรไฟล์ผู้ใช้ Salesforce ที่แสดงสิทธิ์ของระบบ “ดูการใช้งาน” ที่เปิดใช้งานแล้ว](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_set_user_permission_dw.png)

### ดู Digital Wallet

คุณสามารถนำทางไปยัง Digital Wallet ในองค์กร Salesforce ได้ผ่านทางการ์ดการใช้งานในตัวเปิดใช้แอป หากต้องการข้อมูลทั่วไปเกี่ยวกับการเข้าถึง Digital Wallet โปรดดู[เข้าถึง Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) ในความช่วยเหลือของ Salesforce

1. ในองค์กร Salesforce ของคุณ ที่มุมขวาบน ให้คลิกตัวเปิดแอป
2. พิมพ์การ์ดการใช้งานในช่องค้นหา จากนั้นเลือกจากผลลัพธ์
    
    ![ตัวเปิดแอป Salesforce แสดงการ์ดการใช้งานในช่องค้นหา](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_view_dw.png)

## ตรวจสอบการใช้งานด้วยแดชบอร์ดสำเร็จรูป

ใช้แดชบอร์ด Einstein Generative AI และข้อมูลข้อเสนอแนะเพื่อตรวจสอบการใช้งานฟีเจอร์ Generative AI ของ Tableau คุณสามารถดูและวิเคราะห์จำนวนคำขอรายสัปดาห์และการมีส่วนร่วมของผู้ใช้ ข้อเสนอแนะของผู้ใช้ และการใช้โทเค็นได้

หากต้องการเข้าถึงและใช้งานแดชบอร์ดนี้ คุณต้องเปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI ในองค์กร Salesforce ของคุณก่อน หากต้องการดูข้อมูลเพิ่มเติมเกี่ยวกับวิธีเปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI ในองค์กร Salesforce ของคุณ โปรดดู[กำหนดค่าองค์กร Salesforce ของคุณ](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm#configure-your-salesforce-org)และ[เปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) ในความช่วยเหลือของ Salesforce

**หมายเหตุ**: หากคุณไม่เห็นผลลัพธ์ใดๆ ในแดชบอร์ดของคุณ ให้ตรวจสอบการตั้งค่าไซต์ AI ใน Tableau และตรวจสอบว่าคุณได้ลงชื่อเข้าใช้องค์กร Salesforce ของคุณและเปิดใช้งาน AI ใน Tableau สำหรับการเขียนเว็บของ Tableau Cloud, Tableau Prep หรือ Tableau Catalog ดู[กำหนดค่า AI ใน Tableau](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm#configure-tableau-ai) ผลลัพธ์ควรจะปรากฏภายใน 24 ชั่วโมง

![แดชบอร์ดการตรวจสอบและข้อเสนอแนะของ Einstein Generative AI](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

หากต้องการดูแดชบอร์ดการตรวจสอบและข้อเสนอแนะใน Data 360 ให้ทำดังต่อไปนี้

1. ในองค์กร Salesforce ของคุณ คลิกตัวเปิดแอปและในช่องค้นหาให้พิมพ์ Data Cloud
    
    ![เมนูตัวเปิดแอปใน Salesforce จะแสดงรายการแอป](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_data_cloud.png)
2. ใน Data 360 ที่มุมขวาบน ให้เลือกดรอปดาวน์และเลือกแดชบอร์ดจากรายการ
    
    ![เมนู เพิ่มเติมของ Salesforce Data Cloud](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_data_cloud_more_menu.png)
3. ในแดชบอร์ด ในแผงด้านซ้าย ภายใต้โฟลเดอร์ คลิกโฟลเดอร์ทั้งหมด
    
    - ในช่องค้นหา พิมพ์ Einstein
    - คลิกที่การตรวจสอบและข้อเสนอแนะของ Einstein Generative AI
        
        ![โฟลเดอร์แดชบอร์ดทั้งหมดขององค์กร Salesforce ที่แสดงโฟลเดอร์แดชบอร์ด Einstein Generative AI](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_dashboards_all_folders.png)
4. ในโฟลเดอร์การตรวจสอบและข้อเสนอแนะของ Einstein Generative AI คลิกข้อมูลการตรวจสอบและข้อเสนอแนะของ Einstein Generative AI
    
    ![ลิง์กแดชบอร์ดการตรวจสอบและข้อเสนอแนะของ Einstein Generative AI](/tableau/current/th-th/tableau/th-th/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

แดชบอร์ดจะเปิดขึ้นและจะเพิ่มลงในรายการล่าสุดของคุณ