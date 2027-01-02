---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e84b91b418f2719cadcd81282c0664ceb302a8ad904a7e99704e9ad1977a47
title: อัปเกรดเซิร์ฟเวอร์เดี่ยว -- เรียกใช้การตั้งค่า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c5d31336dfbbbd41705cc54c91dcca5aad34bdb4c61f1e5bc4179d68c803127
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์เดี่ยว -- เรียกใช้การตั้งค่า

## เรียกใช้การตั้งค่า

ดำเนินการตามขั้นตอนต่อไปนี้เพื่ออัปเกรด Tableau Server แบบการติดตั้งโหนดเดียว

1. เข้าสู่ระบบในฐานะผู้ใช้ที่มีการเข้าถึงเทียมไปยังคอมพิวเตอร์ที่คุณกำลังจะอัปเกรด
2. ไปที่ไดเรกทอรีที่คุณคัดลอกแพ็กเกจ `.rpm` หรือ `.deb` Tableau Server
3. ใช้ตัวจัดการแพ็กเกจเพื่อติดตั้งแพ็กเกจ Tableau Server
    
    คุณต้องติตตั้งเวอร์ชันใหม่ไปยังตำแหน่งเดิมของเวอร์ชันที่มีอยู่ ตำแหน่งการติดตั้งต้องเหมือนกันในทุกโหนด อย่าติดตั้งไปยังตำแหน่งใดๆ ด้วยการใช้ลิงก์เชิงสัญลักษณ์หรือไปยังไดเรกทอรีในระบบไฟล์เครือข่าย (NFS)
    
    - ในการกระจายแบบ RHEL ซึ่งรวมถึง CentOS คุณสามารถเลือกติดตั้ง Tableau ไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้นได้
        
        - **ตำแหน่งเริ่มต้น** - หากต้องการติดตั้งไปยังตำแหน่งเริ่มต้น (`/opt/tableau/tableau_server`) ให้เรียกใช้คำสั่งต่อไปนี้ ซึ่งจัดรูปแบบ `<version>` เป็น major-minor-maintenance (เช่น `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **ตำแหน่งที่ไม่ใช่ค่าเริ่มต้น** - หากต้องการติดตั้งไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้น คุณต้องใช้ `rpm -i` นอกจากนั้นคุณยังต้องติดตั้งแพ็กเกจที่พึ่งพาทั้งหมด ดูหมายเหตุด้านล่าง
            
            เรียกใช้คำสั่งต่อไปนี้:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **หมายเหตุ:** เมื่อคุณใช้ `yum` เพื่อติดตั้ง Tableau Server ระบบจะดาวน์โหลดและติดตั้งแพ็กเกจที่พึ่งพาทั้งหมด นี่คือวิธีที่แนะนำในการติดตั้ง Tableau หากคุณต้องการติดตั้งไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้น หรือองค์กรของคุณไม่อนุญาตให้ใช้ `yum` และคุณต้องติดตั้งโดยใช้ `rpm -i` คุณจะต้องติดตั้งแพ็กเกจที่พึ่งพาทั้งหมดแยกต่างหากด้วย หากต้องการข้อมูลเกี่ยวกับการติดตั้งแพ็กเกจที่พึ่งพา โปรดดู[การติดตั้ง Tableau Server บนคอมพิวเตอร์ Linux ที่ตัดขาดจากระบบเครือข่าย](https://help.tableau.com/current/server-linux/th-th/install_air_gapped.htm#InstallAirgap)
    - ใน Ubuntu ให้เรียกใช้คำสั่งต่อไปนี้ โดยที่ `<version>` ต้องอยู่ในรูปแบบ major-minor-maintenance (ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. เรียกใช้สคริปต์อัปเกรด
    
    หาก Tableau Server ไม่ได้หยุดการทำงานขณะที่คุณเรียกใช้สคริปต์ สคริปต์จะแจ้งให้คุณทราบและจะเสนอให้หยุดการทำงานของเซิร์ฟเวอร์ และคุณยังสามารถเลือกที่จะหยุดการทำงานของเซิร์ฟเวอร์ก่อนเรียกใช้สคริปต์ได้ด้วยการใช้คำสั่ง `tsm stop` ต้องหยุดการทำงานของ Tableau Server เพื่อทำการอัปเกรดให้เสร็จสิ้น
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    ซึ่ง `<version_code>` เป็นเวอร์ชันใหม่รูปแบบยาวที่คุณจะอัปเกรด ตัวอย่างเช่น `scripts.20183.18.1128.2033`
    
    เมื่อคุณอัปเกรด สคริปต์จะทำงานโดยใช้บัญชีที่คุณใช้เข้าสู่ระบบ หากระบบแสดงข้อความแจ้ง ให้กรอกรหัสผ่านของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู [มีอะไรเปลี่ยนไปบ้าง สิ่งที่ต้องรู้ก่อนจะอัปเกรด](https://help.tableau.com/current/server-linux/th-th/upgrade_know_before.htm#NoPasswordUpgrade-19-3) คุณสามารถระบุผู้ใช้คนอื่นที่มีสิทธิ์ของผู้ดูแลระบบด้วยการใช้ตัวเลือก `-u` และระบุผู้ใช้ที่มีสิทธิ์ของผู้ดูแลระบบในคอมพิวเตอร์ที่ติดตั้งโหนดตั้งต้น ระบบจะแสดงข้อความแจ้งให้กรอกรหัสผ่านของผู้ใช้ที่เป็นผู้ดูแลระบบ
    
    หากต้องการดูตัวเลือกทั้งหมดที่มีให้ใช้งานสำหรับสคริปต์ `upgrade-tsm` ให้ใช้ตัวเลือก `-h` ตัวอย่าง: 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. หลังจากการอัปเกรดเสร็จสิ้นแล้ว ออกจากเซสชันเทอร์มินัลแล้วเข้าสู่ระบบอีกครั้ง ซึ่งจะช่วยให้แน่ใจว่าเซสชันของคุณจะใช้ TSM เวอร์ชันที่อัปเดตแล้ว
6. เริ่มต้น Tableau Server:
    
    `tsm start`

ดำเนินการต่อไปยัง [ยืนยันการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-verify-ug.htm)