---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb3e1b96c9917db1867f6540a7af89c1da17159c954967052c0b8d8398785453
title: ถอนการติดตั้งเกตเวย์อิสระของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3becb8b4a03a199e69eab7866203748094aa86fae66f55e528993ad0d769251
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
    
    หากต้องการถอนการติดตั้งเกตเวย์อิสระจากคอมพิวเตอร์ที่ใช้ Linux ให้เรียกใช้สคริปต์ `tableau-tsig-obliterate` ในไดเรกทอรี `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>` สคริปต์นี้จะลบเกตเวย์อิสระทั้งหมดออกจากคอมพิวเตอร์
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

หากต้องการถอนการติดตั้งอินสแตนซ์ของเกตเวย์อิสระ ให้ลบอินสแตนซ์ออกจากคลัสเตอร์ของเซิร์ฟเวอร์โดยใช้ TSM และหลังจากที่กำหนดค่า Tableau Server ทั้งหมดอีกครั้งแล้ว ให้ถอนการติดตั้งเกตเวย์อิสระจากคอมพิวเตอร์ที่ติดตั้งเอาไว้ เมื่อคุณใช้ TSM เพื่อลบอินสแตนซ์ออกจาก Tableau Server TSM จะไม่ส่งการสื่อสารใดๆ ไปที่อินสแตนซ์ของเกตเวย์อิสระอีก ดังนั้นเกตเวย์อิสระจะไม่รับรู้ว่ามีการเปลี่ยนแปลงการกำหนดค่า แต่เกตเวย์อิสระจะยังคงตอบกลับตามการกำหนดค่าล่าสุดที่รับรู้และ Tableau Server จะยังคงยอมรับการตอบกลับนั้น คุณจะต้องลบอินสแตนซ์ของเกตเวย์อิสระออกจากคอมพิวเตอร์ที่ใช้งานด้วยเช่นกัน