---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7d6f81182d11c8eaa9c0d6e3f1565c95de90f934d38e2a1a11f7782ec049890
title: การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38c1b16ee34238b99fcd2aa771b5cbc7db112b71bdd0e5940cfaa365a677cf4f
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด

**หมายเหตุสําคัญ:** สําหรับสภาพแวดล้อมที่ใช้การตรวจสอบสิทธิ์ Active Directory บัญชีที่เรียกใช้สคริปต์การอัปเกรดจะต้องเป็นผู้ใช้โดเมน ผู้ใช้รายนี้จะต้องเป็นสมาชิกของกลุ่มผู้ดูแลภายในบนโหนดเริ่มต้นด้วย การเรียกใช้สคริปต์ด้วยบัญชีภายในที่ไม่ได้เป็นส่วนหนึ่งของโดเมนส่งผลให้เกิดข้อผิดพลาดในการสื่อสาร Active Directory

## เรียกใช้สคริปต์อัปเกรด

1. หลังจากที่คุณได้ติดตั้งเวอร์ชันใหม่ใน _ทุกโหนดในคลัสเตอร์_ แล้ว ให้เรียกใช้สคริปต์การอัปเกรดในโหนดตั้งต้น
    
    หาก Tableau Server ไม่ได้หยุดการทำงานขณะที่คุณเรียกใช้สคริปต์ สคริปต์จะแจ้งให้คุณทราบและจะเสนอให้หยุดการทำงานของเซิร์ฟเวอร์ และคุณยังสามารถเลือกที่จะหยุดการทำงานของเซิร์ฟเวอร์ก่อนเรียกใช้สคริปต์ได้ด้วยการใช้คำสั่ง `tsm stop` ต้องหยุดการทำงานของ Tableau Server เพื่อทำการอัปเกรดให้เสร็จสิ้น
    
    ตัวเลือกที่คุณต้องรวมอยู่ด้วยจะขึ้นอยู่กับเวอร์ชันที่คุณจะอัปเกรด:
    
    - เวอร์ชัน 2019.3 หรือใหม่กว่า:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        ซึ่ง `<version_code>` เป็นเวอร์ชันใหม่รูปแบบยาวที่คุณจะอัปเกรด ตัวอย่างเช่น `scripts.20183.18.1128.2033`
        
        เริ่มตั้งแต่เวอร์ชัน 2019.3.0 เมื่อคุณอัปเกรดจาก 2019.2.x หรือใหม่กว่า สคริปต์จะทำงานด้วยการใช้บัญชีที่คุณใช้เข้าสู่ระบบ หากระบบแสดงข้อความแจ้ง ให้กรอกรหัสผ่านของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู [มีอะไรเปลี่ยนไปบ้าง สิ่งที่ต้องรู้ก่อนจะอัปเกรด](https://help.tableau.com/current/server-linux/th-th/upgrade_know_before.htm#NoPasswordUpgrade-19-3) คุณสามารถระบุผู้ใช้คนอื่นที่มีสิทธิ์ของผู้ดูแลระบบด้วยการใช้ตัวเลือก `-u` และระบุผู้ใช้ที่มีสิทธิ์ของผู้ดูแลระบบในคอมพิวเตอร์ที่ติดตั้งโหนดตั้งต้น ระบบจะแสดงข้อความแจ้งให้กรอกรหัสผ่านของผู้ใช้ที่เป็นผู้ดูแลระบบ
    - ตั้งแต่เวอร์ชัน 2018.1 จนถึงเวอร์ชัน 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        ซึ่ง `<version_code>` เป็นเวอร์ชันใหม่รูปแบบยาวที่คุณจะอัปเกรด ตัวอย่างเช่น `scripts.20183.18.1128.2033` และ <`system_admin`\> คือผู้ใช้ที่มีสิทธิ์ของผู้ดูแลระบบในคอมพิวเตอร์ที่ติดตั้งโหนดตั้งต้นไว้ ระบบจะแสดงข้อความแจ้งให้กรอกรหัสผ่านของผู้ใช้ที่เป็นผู้ดูแลระบบ
        
        ตัวเลือก `-u` ได้เพิ่มเข้ามาเมื่อรุ่น 2018.1 หากต้องการข้อมูลเพิ่มเติม โปรดดู [มีอะไรเปลี่ยนไปบ้าง สิ่งที่ต้องรู้ก่อนจะอัปเกรด](https://help.tableau.com/current/server-linux/th-th/upgrade_know_before.htm#2018-1-upgrade-tsm)
    
    หากต้องการดูตัวเลือกทั้งหมดที่มีให้ใช้งานสำหรับสคริปต์ `upgrade-tsm` ให้ใช้ตัวเลือก `-h` ตัวอย่าง: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. หลังจากการอัปเกรดเสร็จสิ้นแล้ว ออกจากเซสชันเทอร์มินัลแล้วเข้าสู่ระบบอีกครั้ง ซึ่งจะช่วยให้แน่ใจว่าเซสชันของคุณจะใช้ TSM เวอร์ชันที่อัปเดตแล้ว
3. เริ่มต้น Tableau Server:
    
    `tsm start`

ดำเนินการต่อไปยัง [ยืนยันการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-verify-ug.htm)