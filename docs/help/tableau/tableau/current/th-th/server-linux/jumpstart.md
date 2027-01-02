---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fe6170b46c5393a7ff1b1e2c15ba241739297c01918aacbc976479f3ca97541
title: การเริ่มทำการติดตั้งอย่างรวดเร็ว
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fd35aa9618359603a509e32fd3b24d1c9758f8cb3e038fd211b727d99a38611
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเริ่มทำการติดตั้งอย่างรวดเร็ว

หัวข้อนี้มีขั้นตอนทั้งหมดที่จำเป็นในการติดตั้ง Tableau Server พื้นฐานที่เริ่มต้นอย่างรวดเร็วโดยใช้บรรทัดคำสั่ง วัตถุประสงค์ของการกำหนดค่าที่อธิบายไว้ในที่นี้คือเพื่อให้เส้นทางที่เร็วที่สุดและง่ายที่สุดในการติดตั้ง Tableau Server บนคอมพิวเตอร์ที่ใช้งาน CentOS หรือการกระจาย Ubuntu ของ Linux ที่รองรับ ใช้ขั้นตอนนี้เป็นแนวทางปฏิบัติ เพื่อทดลองใช้การติดตั้ง Tableau Server การจัดการ และประสบการณ์ใช้งานของผู้ใช้ก่อนการปรับใช้เซิร์ฟเวอร์จริงของคุณ

**สำคัญ**: อย่าใช้โพรซีเดอร์นี้เป็นทรัพยากรแบบสแตนด์อโลนสำหรับการปรับใช้ Tableau Server ในสภาพแวดล้อมที่ใช้งานจริง เมื่อต้องการปรับใช้ Tableau Server ในสภาพแวดล้อมที่ใช้งานจริง โปรดดูเนื้อหาที่ [ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm)

ขั้นตอนในหัวข้อนี้จะติดตั้งอินสแตนซ์ของ Tableau Server สำหรับ Linux โดยมีคุณลักษณะดังต่อไปนี้

- ระบบปฏิบัติการ: การกระจาย Linux เหมือน RHEL ที่ได้รับการสนับสนุน หรือ Ubuntu (ณ กรกฎาคม 2022 Tableau ไม่รองรับการกระจายแบบ Debian อีกต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [โพสต์ชุมชน Tableau นี้](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life)
- ที่เก็บข้อมูลประจำตัว: การตรวจสอบสิทธิ์ภายในเครื่อง
- พอร์ตเกตเวย์: 80
- บัญชีผู้ดูแลระบบ Tableau Server: admin

## ก่อนที่คุณจะเริ่มต้น

ตรวจสอบหัวข้อ [ก่อนที่คุณจะติตตั้ง...](https://help.tableau.com/current/server-linux/th-th/requ.htm) ขั้นตอนด้านล่างถือว่าคุณได้ติดตั้ง Linux บนฮาร์ดแวร์ที่สอดคล้องและเป็นไปตามข้อกำหนดด้านสิ่งแวดล้อมที่ระบุไว้ในหัวข้อนั้น

โปรดทราบว่าคอมพิวเตอร์ที่คุณติดตั้งต้องเป็นไปตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำที่ระบุไว้ใน [ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_hardware_min.htm) โปรแกรมติดตั้งจะไม่ติดตั้ง Tableau Server ในระบบที่ไม่ตรงตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำ

## ขั้นตอนที่ 1: ติดตั้งแพ็กเกจ Tableau Server และเริ่ม Tableau Services Manager

ติดตั้ง Tableau Server ด้วยตัวจัดการแพ็กเกจของการกระจาย จากนั้นเรียกใช้สคริปต์เพื่อเริ่มต้น Tableau Services Manager (TSM) Tableau Services Manager คือชุดเครื่องมือการจัดการที่ใช้ในการติดตั้ง กำหนดค่า และจัดการบริการ Tableau

สคริปต์เริ่มต้นจะรวมอยู่ในแพ็กเกจที่ติดตั้ง สำหรับรายละเอียดเพิ่มเติม โปรดดู [ติดตั้งและเริ่มต้น TSM](https://help.tableau.com/current/server-linux/th-th/setup.htm)

1. เข้าสู่ระบบในฐานะผู้ใช้พร้อมเข้าถึง`sudo` ในคอมพิวเตอร์ที่คุณต้องการติดตั้ง Tableau Server
2. ไปที่ไดเรกทอรีที่คุณคัดลอกแพ็กเกจติดตั้ง Tableau Server
3. ใช้ตัวจัดการแพ็กเกจเพื่อติดตั้งแพ็กเกจ Tableau Server
    
    อย่าติดตั้งไปยังตำแหน่งใดๆ ด้วยการใช้ลิงก์เชิงสัญลักษณ์หรือไปยังไดเรกทอรีในระบบไฟล์เครือข่าย (NFS)
    
    - ในการกระจายแบบ RHEL รวมถึง CentOS ให้เรียกใช้คำสั่งต่อไปนี้ โดยที่ `<version>` ต้องอยู่ในรูปแบบ major-minor-maintenance (ตัวอย่าง: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **หมายเหตุ:** เมื่อคุณใช้ `yum` เพื่อติดตั้ง Tableau Server ระบบจะดาวน์โหลดและติดตั้งแพ็กเกจที่พึ่งพาทั้งหมด นี่คือวิธีที่แนะนำในการติดตั้ง Tableau หากองค์กรของคุณไม่อนุญาตให้ใช้ `yum` และคุณต้องติดตั้งโดยใช้ `rpm -i` คุณจะต้องติดตั้งแพ็กเกจที่พึ่งพาทั้งหมดแยกกัน
    - ใน Ubuntu ให้เรียกใช้คำสั่งต่อไปนี้ โดยที่ `<version>` ต้องอยู่ในรูปแบบ major-minor-maintenance (ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. ไปยังไดเรกทอรี `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. เรียกใช้สคริปต์ต่อไปนี้เพื่อเริ่ม TSM:
    
    `sudo ./initialize-tsm --accepteula`
6. หลังจากการเริ่มต้นเสร็จสิ้น ให้ปิดเซสชันเทอร์มินัลดังนี้
    
    `exit` หรือ `logout`

## ขั้นตอนที่ 2: เปิดใช้งานและลงทะเบียน Tableau Server

ก่อนที่คุณจะสามารถกำหนดค่า Tableau Server คุณต้องเปิดใช้งานใบอนุญาตและลงทะเบียน ดูรายละเอียดเพิ่มเติมได้ที่ [เปิดใช้งานและลงทะเบียน Tableau Server](https://help.tableau.com/current/server-linux/th-th/activate.htm)

1. เปิดเซสชัน Bash และเข้าสู่ระบบด้วยบัญชีเดียวกับที่คุณใช้ในการเรียกใช้`initialize-tsm`ก่อนหน้านี้
2. เปิดใช้งานใบอนุญาต Tableau Server เรียกใช้คำสั่งต่อไปนี้:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/th-th/cli_licenses_tsm.htm) activate -k <license_key>`
3. การลงทะเบียน Tableau Server สร้างเทมเพลตที่คุณสามารถแก้ไขได้โดยเรียกใช้คำสั่งต่อไปนี้:
    
    `[tsm register](https://help.tableau.com/current/server-linux/th-th/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. เปิดโปรแกรมแก้ไขข้อความ กรอกไฟล์ลงทะเบียน บันทึก จากนั้นส่งต่อด้วยคำสั่งต่อไปนี้
    
    `[tsm register](https://help.tableau.com/current/server-linux/th-th/cli_register_tsm.htm) --file /path/to/registration_file.json`

## ขั้นตอนที่ 3: กำหนดค่าที่เก็บข้อมูลประจำตัวในเครื่อง

คุณต้องกำหนดการตั้งค่าที่เก็บข้อมูลประจำตัว ขั้นตอนนี้ช่วยลดความยุ่งยากในการตั้งค่าการติดตั้งที่เก็บข้อมูลประจำตัวสำหรับการตรวจสอบสิทธิ์ภายใน ตัวอย่างเวิร์กบุ๊กจะได้รับการติดตั้งตามค่าเริ่มต้น หากต้องการรายละเอียดเพิ่มเติมเกี่ยวกับการปรับแต่งค่าเริ่มต้นเหล่านี้ โปรดดู[กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/config_general.htm)

- ส่งไฟล์กำหนดค่าด้วยใช้คำสั่งต่อไปนี้
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/th-th/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## ขั้นตอนที่ 4: เสร็จสิ้นการติดตั้ง

ขั้นตอนสุดท้ายของการติดตั้งคือใช้การเปลี่ยนแปลง เริ่มต้นและเริ่มใช้งาน TSM จากนั้นจึงสร้างบัญชีผู้ดูแลระบบ รายละเอียดเพิ่มเติมเกี่ยวกับขั้นตอนเหล่านี้อยู่ที่[กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/config_general.htm)

1. ใช้การกำหนดค่าที่คุณทำในขั้นตอนก่อนหน้านี้ เรียกใช้คำสั่งต่อไปนี้:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm) apply`

3. เริ่มต้นและเริ่มใช้งาน Tableau Server เรียกใช้คำสั่งต่อไปนี้:

`[tsm initialize](https://help.tableau.com/current/server-linux/th-th/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. สร้างบัญชีผู้ดูแลระบบ Tableau Server เรียกใช้คำสั่งต่อไปนี้:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/th-th/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    โดยที่`'<password>'`เป็นรหัสผ่านที่รัดกุม ใส่รหัสผ่านและอาร์กิวเมนต์อื่นๆ ในเครื่องหมายคำพูดเดี่ยว

ใช้บัญชี`admin`ที่คุณสร้างขึ้นเพื่อเข้าถึงหน้าเว็บผู้ดูแลระบบ Tableau Server ดู [เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/sign_in_server_admin.htm)

## ขั้นตอนที่ 5: ติดตั้งไดรเวอร์ PostgreSQL

หากต้องการตรวจสอบว่า Tableau Server ได้รับการติดตั้งและทำงานอย่างถูกต้อง และเพื่อตรวจสอบมุมมองสำหรับการดูแลระบบในตัว คุณต้องติดตั้งไดรเวอร์ PostgreSQL

1. ดาวน์โหลดไดรเวอร์ PostgreSQL จาก[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)
2. คัดลอกไฟล์ .jar ไปยังโฟลเดอร์นี้ (คุณอาจต้องสร้างไฟล์ด้วยตนเอง): `/opt/tableau/tableau_driver/jdbc`
3. รีสตาร์ท TSM:
    
    `tsm restart`
4. หากต้องการยืนยันว่ามีการติดตั้งไดรเวอร์จริง ให้ไปที่[มุมมองสำหรับการดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/adminview.htm) ใน Tableau Server