---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4166fea22f255f307c45536611f7a74599554a2bb7d5f8ca6f1df48d21488eaa
title: การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e21b1bef4ce24c2f1767dbb9b39f79b5089aa075a5224b0d98dcd9992dfc5152
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า

## เรียกใช้การตั้งค่า

1. เข้าสู่ระบบในฐานะผู้ใช้ที่มีการเข้าถึง sudo ในโหนดเริ่มต้นของคลัสเตอร์
2. ไปยังไดเรกทอรีที่คุณคัดลอกแพ็กเกจ Tableau Server `.rpm` หรือ `.deb`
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

ดำเนินการต่อไปที่[การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด](https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm)