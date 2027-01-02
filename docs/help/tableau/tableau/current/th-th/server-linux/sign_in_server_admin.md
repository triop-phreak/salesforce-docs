---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b6c9668ab3ea9bc2444af7e91c6584f6a2792e1fd1c95addb8ab9cedf72ea2b
title: เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2198eabec80653e2d0c16166425c6ba4863dda792663a6a769d078caecddc8ae
description: Sign in to the Tableau Server admin area as a server administrator.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server

ในฐานะผู้ดูแลระบบเซิร์ฟเวอร์บน Tableau Server คุณสามารถเข้าถึงการตั้งค่าผู้ดูแลระบบเพื่อกำหนดค่าไซต์ ผู้ใช้ โครงการ และเพื่อทำงานอื่นๆ ที่เกี่ยวข้องกับเนื้อหา

หากคุณต้องการเปลี่ยนการตั้งค่าเซิร์ฟเวอร์ เช่น หน่วยประมวลผล การแคช การตรวจสอบสิทธิ์ การปรับใช้แบบกระจาย และการกำหนดค่าอื่นๆ ที่เกี่ยวข้อง โปรดดู[เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/th-th/sign_in_tsm.htm)

หากคุณกำลังใช้งาน Tableau Desktop และต้องการเข้าสู่ระบบ Tableau Server เพื่อเผยแพร่หรือเข้าถึงเนื้อหาและแหล่งข้อมูล โปรดดู[เข้าสู่ระบบ Tableau Server ใน Tableau Desktop](https://help.tableau.com/current/pro/desktop/th-th/sign_in_server.htm)

นี่คือวิธีเข้าสู่ระบบหน้าสำหรับผู้ดูแลระบบ Tableau Server:

1. เปิดเบราว์เซอร์และป้อน URL ของเซิร์ฟเวอร์ ตัวอย่างลักษณะของ URL บางประการมีดังนี้:
    
    `http://localhost/` (หากคุณทำงานบนคอมพิวเตอร์เซิร์ฟเวอร์โดยตรง)
    
    `http://MarketingServer/` (หากคุณทราบชื่อเซิร์ฟเวอร์)
    
    `http://10.0.0.2/` (หากคุณทราบที่อยู่ IP ของเซิร์ฟเวอร์)
    
    หากเซิร์ฟเวอร์_ไม่ได้_ ใช้พอร์ต 80 คุณต้องระบุหมายเลขพอร์ตใน URL ดังตัวอย่างต่อไปนี้
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... โดยที่ `8000` หรือ `8080` หรือ `8888` คือพอร์ตที่คุณกำหนดค่า
    
    Tableau Server แสดงหนึ่งในหน้าต่อไปนี้โดยขึ้นอยู่กับการกำหนดค่า[พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_pools.htm):
    
    - เมื่อไม่มีการกำหนดค่าพูลข้อมูลประจำตัว จะเป็นหน้าที่คุณสามารถป้อนชื่อผู้ใช้และรหัสผ่าน
        
        ![หน้าจอเข้าสู่ระบบ Tableau พร้อมฟิลด์สำหรับชื่อผู้ใช้และรหัสผ่าน](/tableau/current/th-th/server-linux/th-th/Img/idpools_no_landing_page.png)
    
    - เมื่อมีการกำหนดค่าพูลข้อมูลประจำตัว หน้า Landing Page ของ Tableau Server ที่มีตัวเลือกการเข้าสู่ระบบหลัก (พูลเริ่มต้น (กำหนดค่า TSM)) และรอง (พูลข้อมูลประจำตัว)
        
        ![หน้าการเข้าสู่ระบบ Tableau พร้อมตัวเลือกแยกต่างหากสำหรับผู้รับเหมาทั่วไปและที่ปรึกษาในการเข้าสู่ระบบ](/tableau/current/th-th/server-linux/th-th/Img/idpools_landing_page.png)
2. ป้อนข้อมูลเข้าสู่ระบบสำหรับผู้ดูแลระบบเซิร์ฟเวอร์ที่คุณสร้างขึ้นเมื่อคุณติดตั้ง Tableau Server เสร็จสิ้น
    
    คุณจะเข้าสู่หน้าหลักของไซต์เริ่มต้น และคุณพร้อมที่จะสร้างผู้ใช้ ไซต์ และจัดการเนื้อหาแล้ว

## รีเซ็ตบัญชีผู้ดูแลระบบเซิร์ฟเวอร์และรหัสผ่าน

หากคุณลืมรหัสผ่านสำหรับบัญชีผู้ดูแลระบบเซิร์ฟเวอร์เริ่มต้น ให้ใช้คำสั่งต่อไปนี้:

1. [tsm reset](https://help.tableau.com/current/server-linux/th-th/cli_reset_tsm.htm)
2. `tabcmd initialuser` ดูที่ [initialuser](https://help.tableau.com/current/server-linux/th-th/tabcmd_cmd.htm#initialu)

## บทความอื่นๆ ในส่วนนี้