---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80159078722c6d2befb7fe0e6a5218f7eda7360082cfb49e0a90d026d56bc033
title: ถอนการติดตั้งเกตเวย์อิสระของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f01560f283b9c66d70cd833c5b39a110945315a8e7ed2400d48a9c3838a139e
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ถอนการติดตั้งเกตเวย์อิสระของ Tableau Server

หัวข้อนี้จะแนะนำคุณเกี่ยวกับกระบวนการถอนการติดตั้งเกตเวย์อิสระของ Tableau Server

## การถอนการติดตั้งจัดการเกตเวย์อิสระ

การถอนการติดตั้งเกตเวย์อิสระเป็นกระบวนการสองขั้นตอน ดังนี้

1. ปิดการใช้งานอินสแตนซ์ของเกตเวย์อิสระใน Tableau Server โดยใช้ TSM
    
    หากต้องการปิดใช้งานเกตเวย์อิสระใน Tableau Server ให้ใช้คำสั่งที่ที่พร้อมท์คำสั่งของโหนด Tableau Server เริ่มต้น:
    
    tsm topology external-services gateway disable
2. ถอนการติดตั้งอินสแตนซ์เกตเวย์อิสระที่คุณอัปเกรดจากคอมพิวเตอร์ที่ใช้งาน
    
    หากต้องการตอนการติดตั้งเกตเวย์อิสระจากคอมพิวเตอร์ที่ใช้ Windows ให้เรียกใช้โปรแกรมการตั้งค่าแล้วเลือก “ถอนการติดตั้ง” เมื่อโปรแกรมการตั้งค่าดำเนินการเสร็จสิ้น เกตเวย์อิสระจะถูกถอนการติดตั้ง

หากต้องการถอนการติดตั้งอินสแตนซ์ของเกตเวย์อิสระ ให้ลบอินสแตนซ์ออกจากคลัสเตอร์ของเซิร์ฟเวอร์โดยใช้ TSM และหลังจากที่กำหนดค่า Tableau Server ทั้งหมดอีกครั้งแล้ว ให้ถอนการติดตั้งเกตเวย์อิสระจากคอมพิวเตอร์ที่ติดตั้งเอาไว้ เมื่อคุณใช้ TSM เพื่อลบอินสแตนซ์ออกจาก Tableau Server TSM จะไม่ส่งการสื่อสารใดๆ ไปที่อินสแตนซ์ของเกตเวย์อิสระอีก ดังนั้นเกตเวย์อิสระจะไม่รับรู้ว่ามีการเปลี่ยนแปลงการกำหนดค่า แต่เกตเวย์อิสระจะยังคงตอบกลับตามการกำหนดค่าล่าสุดที่รับรู้และ Tableau Server จะยังคงยอมรับการตอบกลับนั้น คุณจะต้องลบอินสแตนซ์ของเกตเวย์อิสระออกจากคอมพิวเตอร์ที่ใช้งานด้วยเช่นกัน