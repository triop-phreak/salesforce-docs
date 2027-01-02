---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bd34e56a11ffcc8604a868ad1288f2e1974d4b6aae4336ff7c52b454be4024f
title: การวางแผนโครงสร้างพื้นฐาน
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_infrastructure_planning.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_infrastructure_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84cb2c0ef6077ec634b4f869d952d8af3b60e423b8b957f916dc6b1c49a1bca8
description: Plan your Tableau Server infrastructure before installation.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การวางแผนโครงสร้างพื้นฐาน

ก่อนที่คุณจะติดตั้ง Tableau Server คุณควรตรวจสอบข้อกำหนดของดิสก์ การกำหนดค่าที่แนะนำ บัญชีผู้ใช้ ความปลอดภัย และข้อกำหนดด้านเครือข่าย

## กำลังตรวจสอบแผนการปรับใช้เซิร์ฟเวอร์ของคุณ

ก่อนที่คุณจะตกลงที่จะติดตั้งการปรับใช้ Tableau Server ใหม่ในองค์กรของคุณ โปรดอย่าลืมประเมินตัวเลือกของคุณอย่างรอบคอบ สำหรับองค์กรส่วนใหญ่ Tableau Cloud จะมอบโซลูชันการวิเคราะห์ที่น่าเชื่อถือ มีประสิทธิภาพ และคุ้มค่ากว่าเมื่อเปรียบเทียบกับ Tableau Server ที่โฮสต์ด้วยตัวเอง หากต้องการข้อมูลเกี่ยวกับอายุการใช้งานของ Tableau Cloud สำหรับองค์กรของคุณ โปรดตรวจสอบโพสต์ในบล็อก[ฉันควรย้ายการวิเคราะห์ของฉันไปยังระบบคลาวด์หรือไม่](https://www.tableau.com/th-th/blog/should-i-move-my-analytics-cloud)

ใช้งาน Tableau Server อยู่แล้วและต้องการย้ายไปยัง Tableau Cloud หรือไม่ ดู[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)

## บทความอื่นๆ ในส่วนนี้