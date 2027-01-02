---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0e5fb5ac7f33bf64cd5d31cb06083fab1a5e78c0bd97ac76cc00d3046277cee
title: "Creator: เตรียมข้อมูลบนเว็บ"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f17ee2b664c0badfd82a97914c29e1071a69e230ed3b7fa7962ace325fc8e2a0
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เตรียมข้อมูลบนเว็บ

หลังจากเชื่อมต่อกับข้อมูลของคุณใน Tableau Cloud หรือ Tableau Server แล้ว ให้ใช้หน้า “แหล่งข้อมูล” เพื่อตั้งค่าแหล่งข้อมูลและเตรียมข้อมูลของคุณสำหรับการวิเคราะห์ การมีข้อมูลที่มีการจัดรูปแบบในแบบที่เหมาะกับ Tableau นั้นมีความสำคัญต่อการสร้างมุมมองหรือการวิเคราะห์ใน Tableau และการสื่อสารข้อมูลที่ถูกต้องไปยังคนที่เหมาะสม

บทความนี้จะอธิบายการเตรียมข้อมูลของคุณในเบราว์เซอร์ด้วย Tableau Cloud หรือ Tableau Server แม้ว่า Tableau จะรองรับฟังก์ชันการเตรียมข้อมูลสำหรับการวิเคราะห์หลายฟังก์ชันในเบราว์เซอร์เหมือนกับ Tableau Desktop แต่ก็มีความแตกต่างบางอย่าง ซึ่งดูได้ที่ [การเปรียบเทียบระหว่างฟีเจอร์ของการเขียนเว็บและ Tableau Desktop](https://help.tableau.com/current/pro/desktop/th-th/server_desktop_web_edit_differences.htm)

**ข้อควรทราบเกี่ยวกับการทำให้ข้อมูลเป็นปัจจุบัน**: หากคุณเชื่อมต่อกับ**ไฟล์แบบแฟลต**ที่เผยแพร่ (Excel หรือข้อความ) ข้อมูลนั้นจะไม่ถูกรีเฟรชแม้ว่าจะมีการแก้ไขก็ตาม หากข้อมูลของคุณอยู่ใน **เซิร์ฟเวอร์ในองค์กร** และเผยแพร่ไปยังเว็บผ่าน Tableau Desktop ข้อมูลนั้นจะแสดงเป็นข้อมูลแยกและจะไม่รีเฟรช หากคุณต้องการให้ข้อมูลที่เผยแพร่ผ่าน Tableau Desktop เป็นปัจจุบันเสมอบนเว็บ คุณสามารถใช้ Tableau Bridge ได้ โปรดดูข้อมูลเพิ่มเติมเกี่ยวกับข้อกำหนดเหล่านี้ที่ [การรักษาข้อมูลให้เป็นปัจจุบันเสมอ](https://help.tableau.com/current/online/th-th/to_keep_data_fresh.htm) และ [ใช้ Bridge เพื่อรักษาข้อมูลให้เป็นปัจจุบันเสมอ](https://help.tableau.com/current/pro/desktop/th-th/qs_refresh_local_data.htm)

## แนะนำการใช้หน้าแหล่งข้อมูล

![แผงแหล่งข้อมูลใน Tableau Cloud](/tableau/current/th-th/pro/desktop/th-th/Img/online_datasource.png)

หน้าแหล่งข้อมูลมีสี่ส่วนต่อไปนี้ 

### A: แผงด้านซ้าย

แสดงรายละเอียดเกี่ยวกับการเชื่อมต่อข้อมูลของคุณ ตัวอย่างเช่น สำหรับข้อมูลที่ใช้ Excel แผงด้านซ้ายจะแสดงชื่อเวิร์กบุ๊ก Excel และชีตที่อยู่ในเวิร์กบุ๊กนั้น สำหรับฐานข้อมูล แผงด้านซ้ายอาจแสดงเซิร์ฟเวอร์ ฐานข้อมูลหรือสคีมา และตารางในฐานข้อมูล

### B: แคนวาส

เมื่อเชื่อมต่อกับข้อมูลเชิงสัมพันธ์และข้อมูลแบบไฟล์ส่วนใหญ่ คุณสามารถลากตารางอย่างน้อยหนึ่งตารางไปยังพื้นที่แคนวาสเพื่อรวมตารางสำหรับการวิเคราะห์ได้

ในแคนวาส คุณยังสามารถรวมตารางจากแหล่งข้อมูลเดียวกันหรือหลายแหล่งได้

### C: ตารางกริดข้อมูล

คุณสามารถใช้ตารางกริดข้อมูลเพื่อตรวจสอบหรือเปลี่ยนชื่อฟิลด์ สร้างการคำนวณ แสดงตัวอย่างการเปลี่ยนแปลงของคุณ และอื่นๆ

### D: ตารางกริดข้อมูลเมตา

เลือกปุ่มตารางกริดข้อมูลเมตาเพื่อดูฟิลด์ในแหล่งข้อมูลของคุณเป็นแถว มุมมองนี้มีประโยชน์ในการทำความเข้าใจโครงสร้างของแหล่งข้อมูลของคุณ

## ตั้งค่าแหล่งข้อมูล

หลังจากเชื่อมต่อกับข้อมูลของคุณแล้ว ให้ใช้หน้า “แหล่งข้อมูล” เพื่อตั้งค่าแหล่งข้อมูลและเตรียมข้อมูลของคุณสำหรับการวิเคราะห์ คุณสามารถกำหนดค่าทางเลือกได้มากมายก่อนเริ่มการวิเคราะห์ การกำหนดค่าที่คุณดำเนินการบนหน้า “แหล่งข้อมูล” จะสร้างแหล่งข้อมูลที่ Tableau ใช้ตีความและโต้ตอบกับข้อมูลของคุณ

[วางแผนเกี่ยวกับแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_plan.htm)

[ทำให้ข้อมูลของคุณสัมพันธ์กัน](https://help.tableau.com/current/pro/desktop/th-th/relate_tables.htm)

[เชื่อมต่อกับการค้นหา SQL แบบปรับแต่งเอง](https://help.tableau.com/current/pro/desktop/th-th/customsql.htm)

[รวมข้อมูลของคุณ](https://help.tableau.com/current/pro/desktop/th-th/joining_tables.htm)

[ผนวกข้อมูลของคุณ](https://help.tableau.com/current/pro/desktop/th-th/union.htm)

[แปลงฟิลด์เป็นฟิลด์วันที่](https://help.tableau.com/current/pro/desktop/th-th/data_dateparse.htm)

[ทำการเปลี่ยนรูปแบบข้อมูลข้อมูลจากคอลัมน์เป็นแถว](https://help.tableau.com/current/pro/desktop/th-th/pivot.htm)

[ล้างข้อมูลจาก Excel, CSV, PDF และ Google ชีตด้วยเครื่องมือแปลข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/data_interpreter.htm)

### แก้ไขและจัดเรียงฟิลด์ในตารางกริดข้อมูล

คุณสามารถเปลี่ยนแปลงฟิลด์ของคุณได้ในตารางกริดข้อมูล คุณสามารถเปลี่ยนชื่อฟิลด์ จัดกลุ่ม สร้างชื่อแทน สร้างฟิลด์จากการคำนวณ เปลี่ยนประเภทข้อมูล และแปลงเป็นหน่วยวัดได้

[ทำความเข้าใจการตรวจจับประเภทและการปรับปรุงการตั้งชื่อฟิลด์](https://help.tableau.com/current/pro/desktop/th-th/data_clean_adm.htm)

[เริ่มต้นการคำนวณใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_create.htm)

[แปลงฟิลด์เป็นฟิลด์วันที่](https://help.tableau.com/current/pro/desktop/th-th/data_dateparse.htm)

[ประเภทข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datafields_typesandroles_datatypes.htm)

[ประเภทฟิลด์: มิติข้อมูลและการวัดผล สีน้ำเงินและสีเขียว](https://help.tableau.com/current/pro/desktop/th-th/datafields_typesandroles.htm)

## จัดการแหล่งข้อมูล

[แก้ไขแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/howto_connect.htm)

[รีเฟรชแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/refreshing_data.htm)

[แทนที่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/connect_basic_replace.htm)

[ปิดแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/close_connection.htm)

[บันทึกแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/export_connection.htm)

[เรียกใช้ SQL เริ่มต้น](https://help.tableau.com/current/pro/desktop/th-th/connect_basic_initialsql.htm)