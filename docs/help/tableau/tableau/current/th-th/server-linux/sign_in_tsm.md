---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a59e2f4b63601cfd696665c9e8cefd18e3256d2461f6dd4d9ba76ead1760e444
title: เข้าสู่ระบบ Tableau Services Manager Web UI
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e63a030a003185a96fca75e575721e47601067407e9c7a737ae9fab736b0c7f8
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เข้าสู่ระบบ Tableau Services Manager Web UI

หัวข้อนี้จะอธิบายวิธีการเข้าสู่ระบบ UI ของเว็บ Tableau Services Manager (TSM) เราใช้หน้าเว็บของ TSM เพื่อกำหนดการตั้งค่าต่างๆ ของ Tableau Server เช่น การตรวจสอบสิทธิ์ผู้ใช้ กระบวนการของเซิร์ฟเวอร์ การแคช และการตั้งค่าอื่น ที่เกี่ยวข้องกับเซิร์ฟเวอร์ คุณสามารถกำหนดค่า TSM จากเชลล์บรรทัดคำสั่งได้เช่นกัน ดู[ข้อมูลอ้างอิงบรรทัดคำสั่ง tsm](https://help.tableau.com/current/server-linux/th-th/tsm.htm)

> [!IMPORTANT]
> 
> **สำคัญ:** การเข้าสู่ระบบ TSM _ไม่_เหมือนกับการเข้าสู่ระบบ Tableau Server เราใช้ TSM เพื่อกำหนดค่าเซิร์ฟเวอร์ และต้องใช้บัญชีที่มีสิทธิ์การดูแลระบบบนคอมพิวเตอร์ที่เรียกใช้ TSM ผู้ดูแลระบบ TSM อาจเป็นผู้ใช้ที่ไม่มีบัญชี Tableau Server ทั้งนี้ขึ้นอยู่กับวิธีการจัดระเบียบขององค์กรคุณ ผู้ดูแลระบบ Tableau Server มีสิทธิ์เข้าถึงหน้าการดูแลระบบเพื่อสร้างและแก้ไขไซต์ ผู้ใช้ ผลิตภัณฑ์ และงานอื่นๆ ที่เกี่ยวข้องกับเนื้อหา หากต้องการข้อมูลเกี่ยวกับการเข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแลระบบ Tableau Server โปรดดู[เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/sign_in_server_admin.htm)

หากคุณกำลังใช้งาน Tableau Desktop และต้องการเข้าสู่ระบบ Tableau Server เพื่อเผยแพร่หรือเข้าถึงเนื้อหาและแหล่งข้อมูล โปรดดู[เข้าสู่ระบบ Tableau Server ในเดสก์ท็อป](https://help.tableau.com/current/pro/desktop/th-th/sign_in_server.htm)

## ข้อกำหนด

- บัญชีที่คุณใช้เพื่อเข้าสู่ระบบ TSM ต้องมีสิทธิ์ทำการเปลี่ยนแปลงในเครื่องคอมพิวเตอร์ที่ติดตั้ง Tableau Server
    
    โดยเจาะจงว่าบัญชีที่คุณใช้เข้าสู่ระบบ TSM จะต้องเป็นสมาชิกของกลุ่มการให้สิทธิ์ TSM ที่สร้างขึ้นระหว่างการเริ่มใช้งาน ชื่อตามค่าเริ่มต้นของ[กลุ่มการให้สิทธิ์ TSM](https://help.tableau.com/current/server-linux/th-th/tsm_overview.htm#TSM) คือ `tsmadmin`
    
    หากต้องการดูบัญชีผู้ใช้ในกลุ่มการให้สิทธิ์ TSM ให้เรียกใช้คำสั่งต่อไปนี้ในเชลล์บาช ตัวอย่างนี้จะใช้ชื่อกลุ่มตัวอย่างว่า `tsmadmin`:
    
    `grep tsmadmin /etc/group`
    
    หากบัญชีผู้ใช้ไม่อยู่ในกลุ่มนั้น ให้เรียกใช้คำสั่งต่อไปนี้เพื่อเพิ่มผู้ใช้ในกลุ่ม `tsmadmin`:
    
    `sudo usermod -G tsmadmin -a <username>`
    
    Tableau Server บน Linux จะใช้ PAM สำหรับสถานการณ์การตรวจสอบสิทธิ์ของคอร์ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการผสานรวม PAM กับการดูแลระบบ TSM โปรดดู [การตรวจสอบสิทธิ์ TSM](https://help.tableau.com/current/server-linux/th-th/tsm_overview.htm#Authenti)
- หากคุณกำลังจะเรียกใช้การปรับใช้ Tableau Server แบบกระจาย ให้ป้อนชื่อโฮสต์หรือที่อยู่ IP ของคอมพิวเตอร์ที่เรียกใช้โหนดเริ่มต้น ข้อมูลเข้าสู่ระบบที่คุณป้อนต้องมีสิทธิ์การเข้าถึงสำหรับการดูแลระบบในคอมพิวเตอร์ที่ใช้โหนดเริ่มต้น ตามที่ระบุไว้ข้างต้น
- ระบุโปรโตคอล HTTPS ใน URL ของเซิร์ฟเวอร์ Tableau Server จะติดตั้งใบรับรองที่ลงชื่อเองเป็นส่วนหนึ่งของกระบวนการติดตั้ง ดังนั้น จะต้องระบุโปรโตคอลเป็น `https` หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับใบรับรองที่ลงชื่อเองและความน่าเชื่อถือของใบรับรองสำหรับการเชื่อมต่อ TSM โปรดดู [เชื่อมต่อไคลเอ็นต์ TSM](https://help.tableau.com/current/server-linux/th-th/tsm_overview.htm#Connecti)
- ระบุพอร์ตสำหรับ TSM web UI (`8850`) ใน URL
- หากคุณใช้ไฟร์วอลล์ในเครื่อง ให้เปิดพอร์ต 8850 โปรดดู[กำหนดค่าไฟร์วอลล์ในเครื่อง](https://help.tableau.com/current/server-linux/th-th/config_firewall_linux.htm)
- คุณต้องระบุชื่อโฮสต์หรือที่อยู่ IP ของคอมพิวเตอร์ที่เรียกใช้ TSM หากคุณตั้งค่าการปรับสมดุลการโหลดหรือโซลูชันพร็อกซีเอาไว้หน้า Tableau Server คุณไม่ต้องระบุตัวปรับสมดุลการโหลดหรือที่อยู่พร็อกซี
- ตามแนวทางปฏิบัติที่ดีที่สุดด้านความปลอดภัย อย่าเปิดเผยพอร์ต TSM (โดยค่าเริ่มต้น `8850`) ในอินเตอร์เน็ต

## เข้าสู่ระบบ TSM Web UI

1. เปิดเบราว์เซอร์แล้วป้อน URL ของ Tableau Server และและผนวกพอร์ตเฉพาะของ TSM Web UI
    
    ตัวอย่างลักษณะของ URL บางประการมีดังนี้:
    
    `https://localhost:8850/` (หากคุณทำงานบนคอมพิวเตอร์เซิร์ฟเวอร์โดยตรง)
    
    `https://MarketingServer:8850/` (หากคุณทราบชื่อเซิร์ฟเวอร์)
    
    `https://10.0.0.2:8850/` (หากคุณทราบที่อยู่ IP ของเซิร์ฟเวอร์)
2. ในหน้าเข้าสู่ระบบที่ปรากฏขึ้น ให้ป้อนชื่อผู้ใช้และรหัสผ่านของผู้ดูแลระบบ
    
    **หมายเหตุ:** Tableau Server จะสร้างและกำหนดค่าใบรับรองที่ลงนามในตัวในระหว่างกระบวนการติดตั้ง ใบรับรองฉบับนี้จะใช้สำหรับการเข้ารหัสการเข้าชม UI เว็บของ TSM เนื่องจากเป็นใบรับรองที่ลงนามเอง เบราว์เซอร์ของคุณจะไม่เชื่อถือใบรับรองดังกล่าวตามค่าเริ่มต้น ดังนั้น เบราว์เซอร์ของคุณจะแสดงคำเตือนเกี่ยวกับความน่าเชื่อถือของใบรับรองก่อนอนุญาตให้คุณเชื่อมต่อ
    
    ![หน้าเข้าสู่ระบบสำหรับ Tableau Services Manager ต้องใช้บัญชีที่มีสิทธิ์ในดูแลระบบภายใน](/tableau/current/th-th/server-linux/th-th/Img/login-tsm-gui.png)