---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 817ba1d05bbc1686ae0a38f57aaf54490151f0cdd6fa4b53fbb4ebab58fc393a
title: กำหนดค่า CORS ใน Salesforce.com สำหรับการผสานรวม Einstein Discovery ใน Tableau Cloud
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/config_cors_sfdc.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa47bca040ce7da70ac9da37332db1f21e8e240afc15570c3555636305687ddd
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า CORS ใน Salesforce.com สำหรับการผสานรวม Einstein Discovery ใน Tableau Cloud

ในเวอร์ชัน 2021.1.0 ระบบจะเพิ่มความสามารถในการผสานรวมการคาดการณ์ของ Einstein Discovery เข้ากับแดชบอร์ด Tableau คุณสามารถทำเช่นนี้ได้โดยใช้ส่วนขยายของแดชบอร์ด Einstein Discovery ข้อกำหนดเบื้องต้นสำหรับการดำเนินการนี้คือการกำหนดค่ากลไกการแชร์ทรัพยากรข้ามโดเมน (CORS) ในองค์กร Salesforce ที่โฮสต์ Tableau CRM และรวมโมเดลและการคาดการณ์ที่กำลังจะนำไปใช้

ขั้นตอนนี้จะอธิบายว่าผู้ดูแลระบบในองค์กร Salesforce.com จะทำการกำหนดค่านี้อย่างไร โดยคุณสามารถค้นหาข้อมูลเพิ่มเติมเกี่ยวกับ CORS ได้ในเอกสาร[กำหนดค่ารายการที่อนุญาต CORS ของ Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm)

## กำหนดค่า CORS สำหรับ Einstein Discovery

**หมายเหตุ:** ขั้นตอนนี้จะบันทึกกระบวนการใน Salesforce Lightning หากคุณใช้อินเทอร์เฟซดั้งเดิม การนำทางอาจแตกต่างกัน แต่การกำหนดค่าจะเหมือนกัน

1. เข้าสู่ระบบบัญชีนักพัฒนา Salesforce.com และคลิกชื่อผู้ใช้ที่ด้านขวาบน จากนั้นเลือก ตั้งค่า
    
    ![ไอคอนรูปเฟืองพร้อมคำแนะนำที่ระบุว่า “ตั้งค่า”](/tableau/next/th-th/online/th-th/Img/config_oauth_einstein_cxapp_setup.png)
2. ในคอลัมน์การนำทางด้านซ้าย ให้ค้นหา "cors" และเลือก CORS
    
    ![ช่องค้นหาโดยป้อน CORS เป็นคำค้นหา และแสดงผลลัพธ์การค้นหา CORS](/tableau/next/th-th/online/th-th/Img/config_cors_einstein_search.png)
3. ใน CORS ให้คลิกใหม่ในส่วนรายการต้นทางที่ได้รับอนุญาต
    
    ![หน้าต่างการตั้งค่า CORS พร้อมแสดงรายการ “แหล่งที่มาที่อนุญาต” และเคอร์เซอร์วางอยู่เหนือปุ่ม “ใหม่”](/tableau/next/th-th/online/th-th/Img/config_cors_einstein_new.png)
4. ในการแก้ไขรายการต้นทางที่ได้รับอนุญาตของ CORS ให้ป้อน URL ของ Tableau Cloud โดยขึ้นต้นด้วย "https://"
    
    ![หน้าต่างการตั้งค่า CORS ด้วยการป้อนรูปแบบ URL ต้นฉบับและเคอร์เซอร์วางอยู่เหนือปุ่ม “บันทึก”](/tableau/next/th-th/online/th-th/Img/config_cors_einstein_allow_list.png)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับรูปแบบ URL ในเอกสารประกอบสำหรับนักพัฒนา Salesforce: [https://developer.salesforce.com/docs/atlas.th-th.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.th-th.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. คลิกบันทึก