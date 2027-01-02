---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31a2c113356249d1e4b3c95364c0486a30b1763ae084764671cb505dba67671a
title: ความคิดเห็นในมุมมอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8257862abc96c48ee62a0e096a5c5e6d29b46ca201e7e8e5c6473906073bb898
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ความคิดเห็นในมุมมอง

ความคิดเห็นช่วยให้คุณพูดคุยเกี่ยวกับข้อมูลที่ค้นพบกับผู้ใช้ Tableau Server หรือ Tableau Cloud รายอื่นได้

**คำแนะนำ:** อย่าลืมใช้ชื่อเวิร์กบุ๊กและมุมมองเดิม หากต้องการเก็บความคิดเห็นไว้เมื่อเผยแพร่เวิร์กบุ๊กอีกครั้ง

## เพิ่มความคิดเห็น

1. คลิกปุ่มความคิดเห็นในแถบเครื่องมือเหนือมุมมอง
    
    ![แถบเครื่องมือพร้อมเคอร์เซอร์วางอยู่เหนือไอคอนเพิ่มหรือดูความคิดเห็น](/tableau/current/th-th/pro/desktop/th-th/Img/comment_toolbar_highlight.png)
2. ป้อนข้อความของคุณลงในหน้าต่าง “ความคิดเห็น” ทางขวา
3. หากต้องการแจ้งเตือนให้ผู้อื่นทราบเมื่อแสดงความคิดเห็น ให้ใส่ @mention การค้นหา @mention จะแสดงผู้ใช้สูงสุดสิบคนตามลำดับตัวอักษร หากไม่พบผู้ใช้ที่ต้องการ ลองค้นหาชื่อผู้ใช้แทนชื่อที่แสดง เช่น jjohnson แทน Jane Johnson
    
    ![ฟิลด์สำหรับเพิ่มชื่อบุคคลเพื่อกล่าวถึงในความคิดเห็น](/tableau/current/th-th/pro/desktop/th-th/Img/comment_mention.png)
4. หากกรองมุมมอง ให้คลิกไอคอนสแนปช็อต ![ไอคอนภาพรวมความคิดเห็นแสดงด้วยแผนภูมิแท่งพร้อมคลิปหนีบกระดาษอยู่ที่มุม](/tableau/current/th-th/pro/desktop/th-th/Img/comment_snapshot_icon.png) เพื่อแชร์รูปภาพแบบอินเทอร์แอกทีฟที่ไฮไลต์ข้อมูลที่คุณพูดถึง
    
    **หมายเหตุ:** คุณจะไม่เห็นไอคอนสแนปช็อตหากมุมมองใช้[กรองผู้ใช้](https://help.tableau.com/current/pro/desktop/th-th/publish_userfilters.htm)อยู่ เพื่อปกป้องข้อมูลอย่างปลอดภัย
5. คลิกโพสต์
    
    ![มุมมองแผงของเธรดความคิดเห็นระหว่างผู้ใช้สองคนเกี่ยวกับจุดข้อมูลในแผนภูมิแท่ง](/tableau/current/th-th/pro/desktop/th-th/Img/comments_pane.png)
6. หากต้องการกรองมุมมองและดูรายละเอียดสแนปช็อตของข้อมูล ให้วางเมาส์เหนือภาพขนาดย่อแล้วคลิกดู
    
    ![มุมมองแผงของภาพรวมความคิดเห็นเกี่ยวกับแผนภูมิแท่ง](/tableau/current/th-th/pro/desktop/th-th/Img/comments_pane_view_snapshot.png)
    
    คุนที่คุณพูดถึงจะได้รับการแจ้งเตือนเกี่ยวกับความคิดเห็นของคุณ การแจ้งเตือนอาจมาทางอีเมล ในศูนย์การแจ้งเตือนในแอปของ Tableau หรือในแอป Tableau สำหรับ Slack หากไซต์เชื่อมต่อกับพื้นที่ทำงานของ Slack หากต้องการข้อมูลเพิ่มเติม โปรดดู [จัดการการตั้งค่าบัญชีของคุณ](https://help.tableau.com/current/pro/desktop/th-th/useracct.htm "#change-notification-settings") และ[รับการแจ้งเตือน ค้นหา และแชร์โดยใช้แอป Tableau สำหรับ Slack](https://help.tableau.com/current/pro/desktop/th-th/slack_tableau.htm)

## ลบความคิดเห็น

หากความคิดเห็นใดไม่จำเป็นหรือไม่ถูกต้อง คุณสามารถลบออกได้อย่างรวดเร็ว เพียงคลิกที่ X ในมุมขวาบน

![ความคิดเห็นที่มีไอคอน X เพื่อลบความคิดเห็นที่ไฮไลต์ไว้](/tableau/current/th-th/pro/desktop/th-th/Img/comment_delete.png)

คุณจะลบความคิดเห็นได้หากคุณเป็นผู้เขียน เจ้าของเนื้อหา หัวหน้าโปรเจกต์ที่มีบทบาทที่เหมาะสมในไซต์ หรือผู้ดูแลระบบ หากต้องการทราบว่าบทบาทในไซต์ใดต้องมีสิทธิ์เข้าถึงระดับหัวหน้าโปรเจกต์ โปรดดู[การดูแลระบบระดับโปรเจกต์](https://help.tableau.com/current/online/th-th/projects.htm#project-admin "ลิงก์จะเปิดบทความในแท็บเบราว์เซอร์ใหม่")ในความช่วยเหลือเกี่ยวกับ Tableau Cloud