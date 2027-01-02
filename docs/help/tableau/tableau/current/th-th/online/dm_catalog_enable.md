---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bdd197e7cbcbf3c575e56f50990898fffbb5e2d7fadc60e1857984ba3a4ba95
title: เปิดใช้งาน Tableau Catalog
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/th-th/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f4849af43692d0b2f2293ccb83f3e2d48e91fb2505d3e14719dff7fe5890dae
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งาน Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/th-th/dm_catalog_overview.htm) ค้นหาและจัดทำดัชนีเนื้อหาทั้งหมดในไซต์ Tableau Cloud หรือ Tableau Server ของคุณ ซึ่งรวมถึงเวิร์กบุ๊ก แหล่งข้อมูล ชีต เมตริก และโฟลว์(ฟีเจอร์เมตริกแบบเดิมเลิกใช้แล้วในเดือนกุมภาพันธ์ 2024 สำหรับ Tableau Cloud และใน Tableau Server เวอร์ชัน 2024.2 หากต้องการข้อมูลเพิ่มเติม โปรดดู[สร้างและแก้ไขปัญหาเมตริก (เลิกใช้)](https://help.tableau.com/current/online/th-th/metrics_create.htm)) ระบบใช้การจัดทำดัชนีเพื่อรวบรวมข้อมูลเกี่ยวกับเนื้อหาหรือเมตาดาต้าเกี่ยวกับสคีมาและความเกี่ยวพันของเนื้อหาและจากเมตาดาต้า Catalog จะระบุฐานข้อมูล ไฟล์ และตารางทั้งหมดที่ใช้โดยเนื้อหาบนไซต์ Tableau Cloud หรือ Tableau Server ของคุณ

Catalog พร้อมใช้งานเมื่อใช้ใบอนุญาต Data Managementหากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Data Management](https://help.tableau.com/current/online/th-th/dm_overview.htm)

นอกจาก Catalog คุณยังสามารถเข้าถึงเมตาดาต้าเกี่ยวกับเนื้อหาของคุณได้จากทั้ง [API เมตาดาต้าของ Tableau](https://help.tableau.com/current/api/metadata_api/th-th/index.html) และ Tableau REST API โดยใช้[วิธีการของเมตาดาต้า](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_metadata.htm)

## Catalog บน Tableau Cloud

Catalog จะเปิดใช้งานโดยอัตโนมัติหากไซต์ Tableau Cloud ของคุณมี Data Management

หากคุณมี Tableau Cloud Standard และอัปเกรดเป็นรุ่นที่มี Data Management ผู้ดูแลไซต์ต้องเปิดใช้งาน Catalog หนึ่งครั้งดังนี้

1. เข้าสู่ระบบ Tableau Cloud โดยใช้ข้อมูลเข้าสู่ระบบของผู้ดูแลของคุณ
2. คลิกการตั้งค่าจากแผงการนำทางด้านซ้าย
3. เลือกช่องทำเครื่องหมายเปิด Tableau Catalog ในแท็บทั่วไปในส่วน Tableau Catalog

เมื่อไซต์ Tableau Cloud ของคุณมี Data Management เนื้อหาที่มีอยู่บนไซต์ Tableau Cloud ของคุณจะได้รับการจัดทำดัชนีเวลาที่ใช้ในการจัดทำดัชนีเนื้อหาขึ้นอยู่กับปริมาณเนื้อหาที่คุณมีหลังจากที่เริ่มต้นจัดทำดัชนีเนื้อหาแล้ว Catalog จะตรวจเนื้อหาที่เผยแพร่ใหม่และการเปลี่ยนแปลงอื่นๆ ต่อเนื้อหา และดำเนินการจัดทำดัชนีต่อในพื้นหลัง

เมื่อไซต์ของคุณลดระดับเป็น Standard แล้ว Catalog จะถูกปิดใช้งาน

## แก้ปัญหา Catalog

คุณหรือผู้ใช้ของคุณอาจประสบกับหนึ่งในปัญหาต่อไปนี้เมื่อใช้ Catalog

#### ข้อความเกินขีดจำกัดการหมดเวลาและขีดจำกัดโหนด

Catalog จะนำทั้งขีดจำกัดการหมดเวลาและขีดจำกัดโหนดมาใช้เพื่อตรวจสอบว่าทาสก์ Catalog ที่ต้องส่งคืนผลลัพธ์จำนวนมากไม่ได้ใช้ทรัพยากรระบบทั้งหมดใน

- **ขีดจำกัดการหมดเวลา**
    
    เมื่อทาสก์ใน Catalog ถึงขีดจำกัดการหมดเวลา คุณและผู้ใช้ของคุณจะเห็นข้อความต่อไปนี้:
    
    “_แสดงผลลัพธ์บางส่วน เกินขีดจำกัดเวลาของคำขอลองอีกครั้งในภายหลัง_” หรือ TIME\_LIMIT\_EXCEEDED
- **ขีดจำกัดโหนด**
    
    เมื่อทาสก์ใน Catalog ถึงขีดจำกัดโหนด คุณและผู้ใช้ของคุณจะเห็นข้อความต่อไปนี้:
    
    NODE\_LIMIT\_EXCEEDED