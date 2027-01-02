---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db4b8aac57a24a354ff9a3e6a8619dd88bfdb39e695c37bbca5bbaa7bffe4cf4
title: การทำความสะอาดหลังอัปเกรด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56d22ccc60cd95661f441171bdcfc0447a7cc11731e50ba3a04011457e14b3d0
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การทำความสะอาดหลังอัปเกรด

ตามที่อธิบายใน[การอัปเกรด Tableau Server ทำงานอย่างไร](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-how-upgrade-works.htm) กระบวนการอัปเกรดของ Tableau Server จะติดตั้งเวอร์ชันใหม่ขนาดไปกับเวอร์ชันที่คุณกำลังใช้ ตอนนี้การอัปเกรดเสร็จสมบูรณ์และได้รับการยืนยันแล้ว คุณสามารถลบ Tableau Server เวอร์ชันเก่าเพื่อเพิ่มพื้นที่ว่างในดิสก์ได้ นี่คือขั้นตอนทางเลือกที่ไม่บังคับ

## ถอนการติดตั้งเวอร์ชันก่อนหน้า

ใช้ขั้นตอนนี้เพื่อเพิ่มพื้นที่ว่างในดิสก์ โดยถอนการติดตั้งแพ็กเกจสำหรับ Tableau Server เวอร์ชันก่อนหน้า หลังจากที่คุณอัปเกรดเป็น Tableau Server เวอร์ชันใหม่กว่าแล้ว

1. ดูที่ไฟล์ environment.bash เพื่อยืนยันเวอร์ชัน Tableau Server ที่กำลังใช้ ที่ข้อความแจ้งคำสั่ง ให้พิมพ์:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. กำหนดเวอร์ชันของแพ็กเกจ Tableau Server ที่ติดตั้งบนคอมพิวเตอร์ของคุณ.
    
    - ในการกระจายแบบ RHEL รวมทั้ง CentOS ให้ใช้คำสั่งดังต่อไปนี้:
        
        yum list installed tableau-server"\*"
    - บน Ubuntu ให้ใช้คำสั่งดังต่อไปนี้:
        
        apt list --installed tableau-server"\*"
3. ลบแพ็กเกจ Tableau Server โดยใช้ตัวจัดการแพ็กเกจ
    
    - ในการกระจายแบบ RHEL รวมทั้ง CentOS ให้ใช้คำสั่งดังต่อไปนี้:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - ใน Ubuntu ให้ใช้คำสั่งดังต่อไปนี้:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```