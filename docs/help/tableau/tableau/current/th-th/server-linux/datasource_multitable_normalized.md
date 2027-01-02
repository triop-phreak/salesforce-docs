---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 670983e686fde67b7baa5cb172b9608f875efadb24020d4401fcf59cb09b31f9
title: ใช้ความสัมพันธ์เพื่อวิเคราะห์ข้อมูลแบบหลายตาราง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd4aa6e24d575bec54fa18482feb77a65fc2f5ee12b5f6a1810309fb6d809f5f
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ความสัมพันธ์เพื่อวิเคราะห์ข้อมูลแบบหลายตาราง

ตารางที่คุณลากไปยังแคนวาสแท็บแหล่งข้อมูลนี้จะใช้ความสัมพันธ์ ความสัมพันธ์เป็นวิธีที่ยืดหยุ่นในการรวมข้อมูลสำหรับการวิเคราะห์ใน Tableau

ให้จินตนาการว่าความสัมพันธ์เป็นสัญญาระหว่างสองตาราง เมื่อคุณสร้างการแสดงเป็นภาพด้วยฟิลด์จากตารางเหล่านี้ Tableau จะนำข้อมูลเข้ามาโดยใช้สัญญานั้นๆ มาสร้างการค้นหาพร้อมทั้งทำการรวมที่เหมาะสม

เราขอแนะนำให้คุณใช้ความสัมพันธ์เป็นแนวทางแรกในการรวมข้อมูล เนื่องจากจะทำให้การเตรียมข้อมูลและการวิเคราะห์เป็นไปอย่างง่ายดายและเป็นธรรมชาติมากขึ้น [ใช้การรวมเฉพาะเมื่อคุณต้องการจริงๆ](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables) เรียนรู้เพิ่มเติมเกี่ยวกับข้อมูลพื้นฐานในการสร้างความสัมพันธ์ในวิดีโอความยาว 5 นาทีนี้

**หมายเหตุ**: อินเทอร์เฟซสำหรับการแก้ไขความสัมพันธ์ที่แสดงในวิดีโอนี้จะแตกต่างจากรุ่นปัจจุบันเล็กน้อย แต่มีฟังก์ชันการทำงานเหมือนกัน

เรียนรู้เพิ่มเติมเกี่ยวกับการทำงานของความสัมพันธ์ได้ในบล็อกโพสต์ Tableau เหล่านี้

- [ความสัมพันธ์ ตอนที่ 1: แนะนำการสร้างแบบจำลองข้อมูลใหม่ใน Tableau](https://www.tableau.com/th-th/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [ความสัมพันธ์ ตอนที่ 2: คำแนะนำและเคล็ดลับ](https://www.tableau.com/th-th/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [ความสัมพันธ์ ตอนที่ 3: การถามคำถามในตารางที่เกี่ยวข้องหลายตาราง](https://www.tableau.com/th-th/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

และดูวิดีโอพอดคาสต์เกี่ยวกับความสัมพันธ์จาก[การวิเคราะห์การดำเนินการ](https://action-analytics.com/library/) เช่น [เหตุใด Tableau จึงคิดค้น "ความสัมพันธ์" ขึ้น](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) คลิก "วิดีโอพอดคาสต์" ใน[ไลบรารี](https://action-analytics.com/library/)เพื่อดูเพิ่มเติม

ใน Tableau เวอร์ชัน 2024.2 ขึ้นไป แบบจำลองข้อมูล Tableau รองรับการวิเคราะห์แบบหลายข้อเท็จจริงและมิติข้อมูลที่ใช้ร่วมกันผ่านความสัมพันธ์แบบหลายข้อเท็จจริง หากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับแบบจำลองข้อมูลความสัมพันธ์แบบหลายข้อเท็จจริง](https://help.tableau.com/current/pro/desktop/th-th/datasource_mfr_multiple_base_tables.htm) [เมื่อใดควรใช้แบบจำลองความสัมพันธ์แบบหลายข้อเท็จจริง](https://help.tableau.com/current/pro/desktop/th-th/datasource_mfr_when_to_use.htm) และ[สร้างแบบจำลองข้อมูลความสัมพันธ์แบบหลายข้อเท็จจริง](https://help.tableau.com/current/pro/desktop/th-th/datasource_mfr_build.htm)

คุณกำลังสร้างแหล่งข้อมูลและเวิร์กบุ๊กใหม่อยู่หรือไม่

ลากตารางไปยังแคนวาสของหน้าแหล่งข้อมูลเพื่อเริ่มสร้างแหล่งข้อมูล

แหล่งข้อมูลสามารถประกอบไปด้วยตารางเดียวที่มีฟิลด์มิติข้อมูลและการวัดผลทั้งหมดที่คุณต้องใช้ในการวิเคราะห์ได้...

![แบบจำลองข้อมูลที่มีการวิเคราะห์ตารางเดียว](/tableau/current/th-th/server-linux/th-th/Img/data_model_singletableanalysis.gif)

หรือคุณจะสร้างแหล่งข้อมูลหลายตารางด้วยการลากตารางออกมาเพิ่มแล้วกำหนดความสัมพันธ์ของตารางก็ได้...

![สร้างความสัมพันธ์ข้อมูลบนแผงแหล่งข้อมูล](/tableau/current/th-th/server-linux/th-th/Img/data_model_createrelationship.gif)

รับชมวิดีโอ 1 นาทีนี้เกี่ยวกับการเริ่มใช้งานความสัมพันธ์

**หมายเหตุ**: อินเทอร์เฟซสำหรับการแก้ไขความสัมพันธ์ที่แสดงในวิดีโอนี้จะแตกต่างจากรุ่นปัจจุบันเล็กน้อย แต่มีฟังก์ชันการทำงานเหมือนกัน

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้ความสัมพันธ์ โปรดดู [การสร้างความสัมพันธ์ให้กับข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/relate_tables.htm), [ความแตกต่างระหว่างความสัมพันธ์กับการรวม](https://help.tableau.com/current/server-linux/th-th/datasource_relationships_learnmorepage.htm), [แบบจำลองข้อมูลของ Tableau](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel.htm) และ[สร้างและกำหนดความสัมพันธ์](https://help.tableau.com/current/pro/desktop/th-th/relate_tables.htm#create-and-define-relationships)

หากต้องการข้อมูลเพิ่มเติม โปรดดู[มีอะไรเปลี่ยนไปบ้างในแหล่งข้อมูลและการวิเคราะห์](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel_whatschanged.htm) และ[คำถามเกี่ยวกับความสัมพันธ์ แบบจำลองข้อมูล และแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel_faq.htm)

คุณเปิดเวิร์กบุ๊กหรือแหล่งข้อมูลเวอร์ชันเก่าอยู่หรือไม่

เมื่อคุณเปิดเวิร์กบุ๊กหรือแหล่งข้อมูลที่เก่ากว่าเวอร์ชัน 2020.2 ในเวอร์ชัน 2020.2 แหล่งข้อมูลจะแสดงเป็นตารางตรรกะเดียวในแคนวาส โดยมีชื่อว่า “ข้อมูลที่ย้ายมา” หรือเป็นชื่อเดิมของตาราง ข้อมูลได้รับการเก็บไว้ และคุณสามารถใช้เวิร์กบุ๊กต่อไปได้เหมือนที่เคยใช้

![หากแหล่งข้อมูลของคุณมีตารางที่รวมหรือผนวกไว้หลายรายการ ตารางตรรกะเดี่ยวจะปรากฏพร้อมกับชื่อ "ข้อมูลที่ย้ายมา”](/tableau/current/th-th/server-linux/th-th/Img/data_model_migrated_data.gif)

หากต้องการดูตารางกายภาพที่ประกอบขึ้นเป็นตารางตรรกะเดียว ให้ดับเบิลคลิกที่ตารางเชิงตรรกะนั้นเพื่อเปิดในเลเยอร์ทางกายภาพ คุณจะเห็นตารางกายภาพพื้นฐาน รวมถึงการรวมและการผนวก

หากต้องการข้อมูลเพิ่มเติม โปรดดู[มีอะไรเปลี่ยนไปบ้างในแหล่งข้อมูลและการวิเคราะห์](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel_whatschanged.htm) และ[คำถามเกี่ยวกับความสัมพันธ์ แบบจำลองข้อมูล และแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_datamodel_faq.htm)

## บทความอื่นๆ ในส่วนนี้