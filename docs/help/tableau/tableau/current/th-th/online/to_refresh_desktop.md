---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21b16fd6da6973d42eb0ef14028eb24ffa4493898da5439ef35a35a870d0befb
title: รีเฟรชการแยกข้อมูลที่เผยแพร่จาก Tableau Desktop
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/current/online/th-th/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d5b062c832c720f60fc117d01a401a010fbec0396f78a016c24493bc6b49f01
description: Refresh published extracts from Tableau Desktop.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รีเฟรชการแยกข้อมูลที่เผยแพร่จาก Tableau Desktop

คุณสามารถส่งอัปเดตไปยังการแยกข้อมูลที่เผยแพร่จาก Tableau Desktop ได้ ตัวเลือกนี้เหมาะสำหรับการแยกข้อมูลรีเฟรชซึ่งคุณเก็บไว้บนเครือข่ายภายใน

1. ใน Tableau Desktop ให้เชื่อมต่อแหล่งข้อมูลที่เผยแพร่ไปยัง Tableau Cloud หรือเปิดเวิร์กบุ๊กที่เชื่อมต่อเอาไว้
    
    หากต้องการเชื่อมต่อกับเซิร์ฟเวอร์ ให้ใช้ที่อยู่ **https://online.tableau.com**
    
    ในแถบ “ข้อมูล” แหล่งข้อมูลที่เผยแพร่ไปยังเซิร์ฟเวอร์จะแสดงไอคอน Tableau ถัดจากชื่อ
    
    ![ตัวอย่างแหล่งข้อมูล Superstore บนเซิร์ฟเวอร์](/tableau/current/th-th/online/th-th/Img/DataSourceOnServer.png)
2. เลือกข้อมูล > เซิร์ฟเวอร์ข้อมูล Tableau และเลือกตัวเลือกใดตัวเลือกหนึ่งต่อไปนี้:
    
    - รีเฟรชจากแหล่งที่มา
        
        รีเฟรชการแยกข้อมูล (ทั้งหมดหรือแบบเพิ่มหน่วย) โดยใช้ข้อมูลในแหล่งข้อมูลดั้งเดิม
        
        สามารถใช้คำสั่งนี้ได้สำหรับการแยกข้อมูลที่รวมการเชื่อมต่อกับแหล้งข้อมูลดั้งเดิมเท่านั้น หากคุณเชื่อมต่อโดยตรงกับไฟล์การแยกข้อมูลแล้วเผยแพร่ ระบบจะไม่รวมการเชื่อมต่อไปยังข้อมูลดั้งเดิม
    - ผนวกข้อมูลจากแหล่งข้อมูล
        
        อัปเดตการแยกข้อมูลจากแหล่งข้อมูลอื่นในเวิร์กบุ๊ก
    - ผนวกข้อมูลจากไฟล์
        
        อัปเดตการแยกข้อมูลจากเนื้อหาของไฟล์หากประเภทแหล่งข้อมูลดั้งเดิมของการแยกข้อมูลเป็นแหล่งข้อมูลแบบไฟล์หรือไฟล์การแยกข้อมูลแบบเดียวกัน

**หมายเหตุ:** หากคุณไม่เห็นตัวเลือก Tableau Data Server แหล่งข้อมูลของคุณอาจไม่ได้เผยแพร่ไปยัง Tableau Cloud (ซึ่งจะไม่แสดงไอคอนด้านบน) หากคุณเห็นตัวเลือกเซิร์ฟเวอร์ข้อมูล Tableau แต่คำสั่งรีเฟรชไม่สามารถใช้งานได้ แปลว่าแหล่งข้อมูลนั้นมีอยู่บนเซิร์ฟเวอร์ แต่ไม่ใช่การแยกข้อมูล ตัวอย่างเช่น การเชื่อมต่อแบบสดไปยังข้อมูลที่โฮสต์บนอินเทอร์เน็ต

## ดูเพิ่มเติม

หัวข้อในส่วน[การแยกข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/help.htm#extracting_data.htm)ในส่วนความช่วยเหลือ Tableau