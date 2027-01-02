---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4f0f770c3861ea2a99b341f5e0e884c347338e86c78366278da7790d6ab2f50
title: "ขั้นตอนที่ 1 (ติดตั้งใหม่): ติดตั้ง Tableau Server ที่มี Tableau Prep Conductor"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/prep_conductor_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/prep_conductor_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6291f4e9f8a476ff56e3415e63187b27e9cd8644f9647725e87335c5f367b41
description: Install Tableau Server with Tableau Prep Conductor on a new installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 1 (ติดตั้งใหม่): ติดตั้ง Tableau Server ที่มี Tableau Prep Conductor

หัวข้อนี้จะอธิบายวิธีการติดตั้ง Tableau Prep Conductor ในการติดตั้ง Tableau Server

รองรับ Tableau Prep Conductor เฉพาะบน Tableau Server เวอร์ชัน 2019.1 ขึ้นไป

Tableau Prep Conductor ได้รับอนุญาตผ่าน Data Management ตามการปรับใช้งานแต่ละครั้ง การปรับใช้จะรวมการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและใช้งานจริงและการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและไม่ได้ใช้งานจริงซึ่งรองรับการติดตั้งใช้งานจริง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการนำไปใช้งาน โปรดดู [คู่มือการนำไปใช้งานของ Tableau](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_welcome.htm)

## ก่อนติดตั้ง

โทโพโลยีที่แนะนำสำหรับการติดตั้ง Tableau Server ที่ใช้งานจริงคือโหนดเฉพาะสำหรับการเรียกใช้ลำดับงาน ในขณะนี้ หากคุณวางแผนจะมีการติดตั้ง Tableau Server แบบโหนดเดียว ขอแนะนำให้คุณเพิ่มโหนดที่สอง และกำหนดโหนดนี้ให้กับการเรียกใช้ลำดับงาน

- ตรวจสอบคำแนะนำฮาร์ดแวร์สำหรับ Tableau Server และ Tableau Prep Conductor
    - การติดตั้ง[ข้อกำหนดและคำแนะนำฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server/th-th/server_hardware_min.htm) บน Windows
    - การติดตั้ง[ข้อกำหนดและคำแนะนำฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_hardware_min.htm) บน Linux

## ติดตั้ง Tableau Server และเปิดใช้งาน Tableau Prep Conductor

ใช้คำแนะนำที่ระบุในหัวข้อต่อไปนี้เพื่อติดตั้ง Tableau Server

[Windows: ติดตั้ง Tableau Server](https://help.tableau.com/current/server/th-th/jumpstart.htm)

[Linux: ติดตั้งหัวข้อ Tableau Server](https://help.tableau.com/current/server-linux/th-th/jumpstart.htm)

เมื่อคุณเข้าถึงขั้นตอน**เปิดใช้งาน** ให้ใช้คีย์ผลิตภัณฑ์ Tableau Server เพื่อเปิดใช้งาน Tableau Server

คีย์ผลิตภัณฑ์ทั้งหมดพร้อมใช้งานผ่าน[พอร์ทัลลูกค้า](http://customer.tableau.com/)

### กำหนดการตั้งค่าเกตเวย์สาธารณะ

หาก Tableau Server ของคุณได้รับการตั้งค่าอย่างใดอย่างหนึ่งต่อไปนี้:

- ตัวรักษาสมดุลโหลดเพื่อกระจายคำขอข้ามเกตเวย์
- พร็อกซีย้อนกลับเพื่อตรวจสอบสิทธิ์คำขอไคลเอ็นต์ภายนอก (อินเทอร์เน็ต) และปิดการเข้ารหัสที่ใช้ SSL

คุณต้องกำหนดการตั้งค่าเกตเวย์สาธารณะต่อไปนี้:

`tsm configuration set -k gateway.public.host -v <name>` (นี่ควรเป็น URL ที่ผู้ใช้ของคุณจะใช้เพื่อเข้าถึง Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดการตั้งค่าเกตเวย์ โปรดดู [การกำหนดค่าพร็อกซีสำหรับ Tableau Server](https://help.tableau.com/current/server/th-th/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server)

### เปิดใช้งาน Tableau Prep Conductor

ใช้ขั้นตอนต่อไปนี้เพื่อเพิ่มคีย์ผลิตภัณฑ์ Data Management ไปยัง Tableau Server ของคุณ กระบวนการนี้ต้องรีสตาร์ท Tableau Server

**หมายเหตุ:** หากคุณกำลังใช้การอนุญาตที่อิงตามคอร์เป็นหลัก คุณต้องปรับใช้ทั้งคีย์ผลิตภัณฑ์ Data Management และคีย์ผลิตภัณฑ์ Resource Core กับการปรับใช้ Tableau ของคุณ คีย์แรกอนุญาตให้ลำดับงานทำงานบน Tableau Server ผ่าน Tableau Prep Conductor ส่วนคีย์ที่สองเพิ่มแกนเพิ่มเติมสำหรับโหนด Tableau Prep Conductor คีย์ผลิตภัณฑ์ทั้งหมดพร้อมใช้งานผ่าน[พอร์ทัลลูกค้า](http://customer.tableau.com/)

1. หากคอมพิวเตอร์ที่คุณกำลังเรียกใช้ Tableau Server ได้รับการกำหนดค่าให้เชื่อมต่ออินเทอร์เน็ตผ่านพร็อกซีส่งต่อ ให้ทำตามขั้นตอนในหัวข้อ [กำหนดค่าการทำงานของคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/current/server/th-th/activate_proxy.htm) ก่อนดำเนินการต่อ
2. เปิด TSM ในเบราว์เซอร์:
    
    `https://<tsm-computer-name>:8850`
3. คลิกการให้สิทธิ์อนุญาตในแท็บการกำหนดค่าแล้วคลิกเปิดใช้งานใบอนุญาต
4. ป้อนหรือคัดลอก**คีย์ผลิตภัณฑ์ Data Management** ของคุณ และคลิก**เปิดใช้งาน**
5. ในหน้าลงทะเบียน ให้ป้อนข้อมูลลงในฟิลด์ต่างๆ และคลิกลงทะเบียน
6. ทำตามข้อความแจ้งและรีสตาร์ท Tableau Server หลังจากลงทะเบียนเสร็จสิ้น

### ตรวจสอบว่าได้เปิดใช้งาน Tableau Prep Conductor และกำลังทำงานอยู่

เมื่อเปิดใช้งานคีย์ผลิตภัณฑ์ Data Management อินสแตนซ์เดียวของ Tableau Prep Conductor จะเปิดใช้งานอัตโนมัติบนโหนดใดก็ตามซึ่งมี "แบ็กกราวเดอร์" ที่เปิดใช้งาน

**ช้ขั้นตอนต่อไปนี้เพื่อตรวจสอบว่าได้เปิดใช้งานและกำลังทำงานอยู่:**

1. เปิดเบราว์เซอร์แล้วป้อน URL ของ Tableau Server แลผนวกพอร์ต UI ของเว็บ TSM เฉพาะ ตัวอย่างลักษณะของ URL บางประการมีดังนี้
    
    https://localhost:8850/ (หากคุณทำงานบนคอมพิวเตอร์เซิร์ฟเวอร์โดยตรง)
    
    https://MarketingServer:8850/ (หากคุณทราบชื่อเซิร์ฟเวอร์)
    
    https://10.0.0.2:8850/ (หากคุณทราบที่อยู่ IP ของเซิร์ฟเวอร์)
    
    ในหน้าเข้าสู่ระบบที่ปรากฏขึ้น ให้ป้อนชื่อผู้ใช้และรหัสผ่านของผู้ดูแลระบบ
    
    **หมายเหตุ:** Tableau Server จะสร้างและกำหนดค่าใบรับรองที่ลงนามในตัวในระหว่างกระบวนการติดตั้ง ใบรับรองฉบับนี้จะใช้สำหรับการเข้ารหัสการเข้าชม UI เว็บของ TSM เนื่องจากเป็นใบรับรองที่ลงนามเอง เบราว์เซอร์ของคุณจะไม่เชื่อถือใบรับรองดังกล่าวตามค่าเริ่มต้น ดังนั้น เบราว์เซอร์ของคุณจะแสดงคำเตือนเกี่ยวกับความน่าเชื่อถือของใบรับรองก่อนอนุญาตให้คุณเชื่อมต่อ
2. ในเว็บอินเทอร์เฟซ Tableau Services Manager ให้คลิกแท็บ **สถานะ** เพื่อดูสถานะ
    
    - หากเปิดใช้งาน Tableau Prep Conductor และกำลังทำงานอยู่ คุณจะเห็น Tableau Prep Conductor ในรายการของกระบวนการเป็น**ใช้งานอยู่**บนโหนดอย่างน้อยหนึ่งโหนด หากไม่ได้เปิดใช้งาน Tableau Prep Conductor คุณจะเห็น Tableau Prep Conductor ในรายการของกระบวนการ แต่ไม่มีข้อมูลสถานะสำหรับโหนดใดๆ
        
        **ไม่ได้เปิดใช้งาน Tableau Prep Conductor:**
        
        ![ไม่ได้เปิดใช้งาน Tableau Prep Conductor](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_TPC_disabled_multinode.png)
    
    **เปิดใช้งาน Tableau Prep Conductor และกำลังทำงานอยู่ ในภาพด้านล่าง Tableau Prep Conductor เปิดใช้งานบน node1 และ node3:**
    
    ![แท็บสถานะอินเทอร์เฟซของเว็บ Tableau Services Manager แสดงว่า Tableau Prep Conductor เปิดใช้งานและกำลังทำงาน](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_TPC_enabled_multinode.png)

## มอบหมายโหนดให้ Tableau Prep Conductor

บนโหนดที่คุณวางแผนจะดำเนินการเรียกใช้ลำดับงาน ให้เปิดใช้งานกระบวนการ "แบ็กกราวเดอร์" หากว่ายังไม่ได้เปิดใช้งาน ขอแนะนำให้คุณอย่าเรียกใช้กระบวนการอื่นๆ อย่าง VizQL Server บนโหนดนี้

เนื่องจากคุณกำหนดโหนดนี้ให้เรียกใช้ลำดับงานอยู่ คุณต้องกำหนดค่า "แบ็กกราวเดอร์" ให้เรียกใช้เฉพาะงานในลำดับงาน ตามค่าเริ่มต้น กระบวนการ "แบ็กกราวเดอร์" จะเรียกใช้งานทุกประเภท รวมถึงลำดับงาน การรีเฟรชการแยกข้อมูล และการสมัครใช้งาน หากต้องการข้อมูลเพิ่มเติม โปรดดู[บทบาทโหนดใน Tableau Server](https://help.tableau.com/current/server/th-th/server_node_roles.htm)

เรียกใช้คำสั่ง tsm ต่อไปนี้บนโหนดเฉพาะนั้นเพื่อเรียกใช้เฉพาะงานในลำดับงาน ดังนี้

1. เรียกใช้คำสั่งต่อไปนี้เพื่ออนุญาตให้ "แบ็กกราวเดอร์" บนโหนดนี้เรียกใช้เฉพาะงานในลำดับงาน
    
    `tsm topology set-node-role -n node1 -r flows`
2. ตั้งค่าบทบาทโหนดบนโหนดเริ่มต้นเป็นไม่มีลำดับงาน "แบ็กกราวเดอร์" บนโหนดนี้ จะเรียกใช้งานทั้งหมดยกเว้นลำดับงาน นั่นคือ
    
    `tsm topology set-node-role -n node1 -r no-flows`
3. ปรับใช้การเปลี่ยนแปลงและรีสตาร์ท Tableau Server:
    
    `tsm pending-changes apply`

### การติดตั้งหลายโหนด

หากคุณมีโหนดมากกว่า 2 โหนดในการติดตั้ง Tableau Server ของคุณ จะสามารถเลือกเพื่อกำหนดค่าโหนดอื่นๆ ให้เรียกใช้งานทั้งหมดที่ไม่ใช่ลำดับงานได้:

1. จำกัดโหนดเพื่อไม่อนุญาตลำดับงาน คำสั่งนี้จะลบ Tableau Prep Conductor ออกจากโหนดนี้และ "แบ็กกราวเดอร์" บนโหนดนี้จะไม่เรียกใช้งานในลำดับงาน
    
    `tsm topology set-node-role -n node1 -r no-flows`
2. ปรับใช้การเปลี่ยนแปลงและรีสตาร์ท Tableau Server:
    
    `tsm pending-changes apply`

## ขั้นตอนถัดไป

[ขั้นตอนที่ 2: กำหนดค่าการตั้งค่าลำดับงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/prep_conductor_configure_server_site_settings.htm)

### ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบเซิร์ฟเวอร์สามารถติดตั้ง Tableau Server และเปิดใช้งาน Tableau Prep Conductor ได้