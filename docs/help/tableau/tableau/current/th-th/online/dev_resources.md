---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5edf412100208c3430e34b6d3c5bd7140d8ab432ed3ba7c2ad9ca3b4b1ad1535
title: แหล่งข้อมูลสำหรับนักพัฒนา
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/th-th/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc9c3924c992230591e1df1ec2615b4109b6f00ea9e8c9f5dfa3a756eb23e90
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แหล่งข้อมูลสำหรับนักพัฒนา

[พอร์ทัลนักพัฒนา Tableau](https://www.tableau.com/th-th/developer) เป็นแหล่งรวมทุกเรื่องที่เกี่ยวข้องกับการขยายและทำให้ Tableau เป็นระบบอัตโนมัติ คุณสามารถเข้าถึงได้ที่:

- **JavaScript API**—ผสานรวมมุมมองของ Tableau เข้ากับแอปพลิเคชันเว็บของคุณ
- **Tableau Cloud Manager REST API**— จัดการและกำหนดค่า Tableau Cloud ไซต์ต่างๆ รวมทั้งผู้ใช้ในกลุ่มผู้ใช้จากส่วนกลาง
- **Tableau REST API**—จัดการการจัดสรร สิทธิ และการเผยแพร่ใน Tableau Server หรือ Tableau Cloud ผ่าน HTTP REST API มอบการเข้าถึงฟังก์ชันเบื้องหลังแหล่งข้อมูล โครงการ เวิร์กบุ๊ค ผู้ใช้ไซต์ และไซต์ คุณสามารถใช้สิทธิ์เข้าถึงนี้เพื่อสร้างแอปพลิเคชันที่กำหนดเองหรือเขียนสคริปต์การโต้ตอบกับทรัพยากรเซิร์ฟเวอร์ได้
- **Tableau SDK**—ใช้ C, C++, Java หรือ Python เพื่อสร้างการแยกข้อมูลจากข้อมูลใดๆ แล้วจากนั้นเผยแพร่การแยกของคุณ
- **Tableau Metadata API**—ด้วยการใช้ GraphQL คุณสามารถสำรวจและค้นหาเนื้อหา Tableau และทรัพยากรภายนอกและข้อมูลเมตาที่เกี่ยวข้องได้
- **ตัวเชื่อมต่อข้อมูลเว็บ**—สร้างการเชื่อมต่อ Tableau ใน JavaScript จนถึงข้อมูลเกือบทุกประเภทที่สามารถเข้าถึงได้ผ่าน HTTP ซึ่งรวมถึงบริการเว็บภายใน, ข้อมูล JSON, ข้อมูล XML, REST API และแหล่งข้อมูลอื่นอีกมากมาย
- ตัวเชื่อมต่อ ODBC—สร้างการเชื่อมต่อโดยใช้ ODBC (Open Database Connectivity) ซึ่งเป็นโปรโตคอลสำหรับเข้าถึงข้อมูลที่สนับสนุนโดยแหล่งข้อมูลหลายประเภท ใน Tableau Desktop คุณสามารถเชื่อมต่อเข้ากับแหล่งข้อมูลที่สอดคล้องกับ ODBC ใดก็ได้โดยใช้ตัวเชื่อมต่อ ODBC ในตัว

นอกจากทรัพยากรเหล่านี้แล้ว คุณสามารถรับเอกสารฉบับเต็มและตัวอย่าง และทำงานร่วมกับชุมชนนักพัฒนา Tableau

### **หมายเหตุสำหรับผู้ใช้ Tableau Cloud**

- เมื่อคุณทำการเรียกใช้ REST API ไปยัง Tableau Cloud คุณต้องใช้ URL เป็นอินสแตนซ์ของไซต์ที่มีอยู่ของคุณ ตัวอย่างเช่น https://10ay.online.tableau.com/
    
    หากต้องการข้อมูล โปรดดู**การระบุทรัพยากรสำหรับ Tableau Cloud** ในส่วน[การใช้ URI เพื่อระบุทรัพยากร](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources)
- วิธีที่ระบุไว้ใน Tableau REST API อาจไม่สามารถใช้งานได้กับ Tableau Cloud ทั้งหมด หากต้องการข้อมูล โปรดดูรายการ API ตามหมวดหมู่ใน[การอ้างอิง API](https://help.tableau.com/current/api/rest_api/th-th/help.htm#REST/rest_api_ref.htm)

[ไปที่ชุมชนนักพัฒนา](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)