---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 416dc6881db9873a4abaaeac6ea1135cbdf1e52c5f5f811f2c903cb39a7584d1
title: ภาพรวมของแผนการย้าย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f674947152c5c5fb123cefd50e81aafeb512631ed8c618248f7419e959b4486
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ภาพรวมของแผนการย้าย

Content Migration Tool ของ Tableau จะสร้างกระบวนการที่ง่ายดายในการย้ายเนื้อหา Tableau ระหว่างไซต์และโปรเจ็กต์ต่างๆ แผนที่ง่ายต่อการตรวจสอบ ทำซ้ำได้ และทำงานผ่านกระบวนการแบบกลุ่ม จึงสามารถย้ายเวิร์กบุ๊กและแหล่งข้อมูลจำนวนมากเท่าใดก็ได้ด้วยกระบวนการที่ง่ายและมีประสิทธิภาพ

Content Migration Tool จะแสดงเคล็ดลับที่เกี่ยวข้องเพื่อแนะนำคุณตลอดการสร้างหรือแก้ไขแผนการย้าย เมื่อคุณเลือกไซต์ต้นทางและปลายทางแล้ว ระบบจะแสดงข้อมูลสรุปการย้ายของคุณทางด้านบนของหน้าจอดังนี้

![ย้ายจากมุมมองหนึ่งไปยังอีกมุมมองหนึ่ง](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-summary.png)

## ข้อจำกัดในการย้ายเนื้อหา

ก่อนที่คุณจะเริ่มต้น ตรวจสอบว่าคุณเข้าใจข้อจำกัดเมื่อย้ายเนื้อหาโดยใช้ Content Migration Tool หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อจำกัดในการย้าย](https://help.tableau.com/current/server-linux/th-th/cmt-migration_limitations.htm)

## คีย์การเข้ารหัส

ระบบจะสร้างไฟล์แผนการย้ายแต่ละไฟล์โดยใช้คีย์การเข้ารหัสที่ไม่ซ้ำกับแอปพลิเคชันที่สร้างแผนนั้นขึ้นมา คีย์การเข้ารหัสจะสามารถแชร์ได้ หากจำเป็นต้องเรียกใช้แผนการย้ายผ่านแอปพลิเคชันที่ไม่ได้สร้างไฟล์ขึ้นแต่แรก เมื่อแชร์คีย์การเข้ารหัส คุณจะต้องแทนที่คีย์ที่มีอยู่ในแอปพลิเคชันเพื่อเรียกใช้แผนการย้าย หากต้องการดูคีย์การเข้ารหัส โปรดเลือก Help > Settings

![เมนูการตั้งค่าที่มีตัวเลือกสำหรับคีย์ใบอนุญาตรุ่นเก่า การวินิจฉัย และคีย์การเข้ารหัสความปลอดภัย](/tableau/current/th-th/server-linux/th-th/Img/cmt-plan-encryption.png)

หากคุณจะใช้โปรแกรมรันคอนโซล Content Migration Tool สำหรับแผนการย้าย คุณจะต้องระบุคีย์การเข้ารหัสโดยใช้คำสั่ง `tabcmt-runner encryption` ก่อนเรียกใช้แผน หากต้องการข้อมูลเพิ่มเติม โปรดดู [การใช้โปรแกรมรันคอนโซลของ Content Migration Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/cmt-deployment_console_runner.htm)

## กระบวนการย้าย

### ขั้นที่ 1: เริ่ม

ขั้นตอนสำคัญของกระบวนการย้ายคือการสร้างแผน ซึ่งคุณสามารถบันทึกและนำกลับมาใช้ซ้ำสำหรับการย้ายในอนาคต หรือจะแก้ไขและอัปเดตตามที่ต้องการก็ได้ ขั้นตอนแรกคือการเลือกว่าจะสร้างแผนใหม่หรือเลือกแผนที่บันทึกเอาไว้ก่อนหน้านี้

หากต้องการสร้างแผนใหม่ ให้คลิก Create New Plan หากคุณสร้างแผนการย้ายเอาไว้แล้ว และต้องการนำมาใช้ ให้คลิก Browse for a Plan

![ปุ่มที่มีป้ายกำกับว่า “สร้างแผนใหม่” และ “เรียกดูแผน”](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-start.jpg)

ตามค่าเริ่มต้น แผนการย้ายทั้งหมดที่คุณบันทึกเอาไว้จะจัดเก็บเอาไว้ในโฟลเดอร์ `Tableau Content Migration Tool Plans` ในโฟลเดอร์ My Documents แผนการย้ายทั้งหมดจะบันทึกโดยมีนามสกุลไฟล์เป็น `.tcmx` โดยจะแยกแผนที่ใช้ไปครั้งล่าสุดเพื่อเลือกได้ง่ายขึ้น

![เส้นทางสู่ “สร้างแผนใหม่” “เรียกดูแผน” และ “ดูแผนล่าสุด”](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-recent.png)

คุณสามารถเลือกแผนที่ใช้ครั้งล่าสุดและทำซ้ำเพื่อแก้ไขแผนแล้วบันทึกเป็นแผนใหม่ได้ เลือกแผนที่คุณต้องการคัดลอกแล้วคลิก Duplicate

![ไอคอน “ซ้ำกัน”](/tableau/current/th-th/server-linux/th-th/Img/cmt-icon-duplicate.png)

### ขั้นที่ 2: วางแผน

Content Migration Tool จะแนะนำหกขั้นตอนในการสร้างหรือแก้ไขแผนการย้ายให้กับคุณ

คลิกที่แต่ละขั้นตอนเพื่อดูคำแนะนำอย่างละเอียด

- [แผนการย้าย: ไซต์](https://help.tableau.com/current/server-linux/th-th/cmt-plan_servers.htm)
- [แผนการย้าย: โปรเจกต์ต้นทาง](https://help.tableau.com/current/server-linux/th-th/cmt-plan_source_projects.htm)
- [แผนการย้าย: เวิร์กบุ๊ก](https://help.tableau.com/current/server-linux/th-th/cmt-plan_workbooks.htm)
- [แผนการย้าย: แหล่งข้อมูลที่เผยแพร่](https://help.tableau.com/current/server-linux/th-th/cmt-plan_datasources.htm)
- [แผนการย้าย: สิทธิ์และการเป็นเจ้าของ](https://help.tableau.com/current/server-linux/th-th/cmt-plan_users.htm)
- [แผนการย้าย: สคริปต์การย้าย](https://help.tableau.com/current/server-linux/th-th/cmt-plan_scripts.htm)
- [แผนการย้าย: ตัวเลือกของแผน](https://help.tableau.com/current/server-linux/th-th/cmt-plan_options.htm)

### ขั้นที่ 3: การย้าย

เมื่อคุณกำหนดแผนของคุณเสร็จแล้ว คุณก็พร้อมที่จะเริ่มกระบวนการแบทช์สำหรับการย้าย เมื่อคุณไปถึงขั้นตอนสุดท้ายของการย้าย ระบบจะสรุปแผนจะปรากฏขึ้นเพื่อให้คุณยืนยัน

![ตรวจสอบสรุปแผนที่มีรายการแหล่งข้อมูลที่ให้รายละเอียดเกี่ยวกับแหล่งที่มา ปลายทาง โปรเจกต์ เวิร์กบุ๊ก แหล่งข้อมูลที่เผยแพร่ และการเก็บถาวรอัตโนมัติ](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-summary-verification.png)

หากคุณต้องการเปลี่ยนแปลงขั้นตอนใดๆ ของแผน คุณสามารถคลิกที่ส่วนนั้นในแถบข้างทางด้านซ้ายเพื่อไปยังขั้นตอนนั้นโดยตรง เมื่อคุณพร้อมแล้ว ให้คลิกที่ Run เพื่อเริ่มการย้าย

เมื่อคุณคลิก Run เครื่องมือการย้ายจะแจ้งให้คุณทราบเกี่ยวกับองค์ประกอบที่ยังไม่ได้บันทึกในแผนของคุณ ตามค่าเริ่มต้น ระบบจะบันทึกองค์ประกอบที่ยังไม่ได้บันทึกเหล่านี้เมื่อคุณคลิก Yes โปรดทราบว่าคุณสามารถเก็บแผนก่อนหน้าที่ไม่ได้ทำการเปลี่ยนแปลงใดๆ ได้เสมอ โดยการทำซ้ำแผนในขั้นตอนแรกของการเริ่มกระบวนการย้าย

![ตัวเลือกในการยืนยันการบันทึกแผนการ](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-save-confirm.png)

แผนการย้ายของคุณจะเริ่มทำงานและแถบสถานะจะแสดงความคืบหน้าโดยรวมของแผนและเวิร์กบุ๊กแต่ละรายการที่ส่งไปยังเซิร์ฟเวอร์ปลายทาง

![แถบความคืบหน้าที่ระบุการดาวน์โหลดเวิร์กบุ๊กต้นฉบับและข้อมูลการทดสอบสำหรับปี 2019](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-status.png)

เมื่อแผนทำงานเสร็จเรียบร้อยแล้ว คุณสามารถคลิกที่แท็บทางด้านล่างของหน้าจอเพื่อหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการย้ายได้

#### เวิร์กบุ๊กที่เผยแพร่

Published Workbooks จะแสดงรายละเอียดของเวิร์กบุ๊กและโปรเจ็กต์ที่เผยแพร่ใหม่ที่ย้ายไปแล้ว

![ตารางแสดงเวิร์กบุ๊กที่เผยแพร่ โปรเจ็กต์ และลิงก์เพื่อดูข้อมูลบน Tableau Server](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-pub-workbooks.png)

#### แหล่งข้อมูลที่เผยแพร่

Published Data Sources จะแสดงรายละเอียดของแหล่งข้อมูลและโปรเจ็กต์ที่เผยแพร่ใหม่ที่ย้ายไปแล้ว

#### เอาต์พุต

แท็บ Output จะแสดงรายละเอียดของไฟล์บันทึกการย้ายของแผนที่คุณใช้

![ข้อมูลเกี่ยวกับการทำงานของ Tableau Content Migration Tool](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-output.png)

คุณสามารถเก็บไฟล์บันทึกได้โดยคลิกที่ Save Log

![ไอคอน “บันทึกรายการ”](/tableau/current/th-th/server-linux/th-th/Img/cmt-icon-save-log.png)

#### ข้อผิดพลาดและคำเตือน

แท็บ Errors and Warnings จะแสดงปัญหาทั้งหมดที่เกิดขึ้นระหว่างการย้าย

![ตารางข้อผิดพลาดและคำเตือน พร้อมด้วยข้อความ เวิร์กบุ๊กหรือแหล่งข้อมูล และโปรเจกต์](/tableau/current/th-th/server-linux/th-th/Img/ptd-plan-errors.png)

คุณสามารถแก้ไขปัญหาและคำเตือนเหล่านี้แล้วเรียกใช้แผนของคุณอีกครั้ง เมื่อคุณย้ายและบันทึกแผนของคุณเสร็จสิ้นแล้ว ให้คลิก Done เพื่อจบกระบวนการ

![ไอคอน “เสร็จสิ้น”](/tableau/current/th-th/server-linux/th-th/Img/cmt-icon-done.png)

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ใช้ไซต์ Tableau ที่มีบทบาท Explorer หรือสูงกว่า ในการย้ายเนื้อหา คุณต้องมีสิทธิ์**ดู**และ**ดาวน์โหลดเวิร์กบุ๊ก/บันทึกสำเนา**สำหรับเวิร์กบุ๊กบนไซต์ต้นทางและสิทธิ์ในการเผยแพร่ และความสามารถ**ดู**และ**เผยแพร่**สำหรับโปรเจ็กต์เป้าหมายบนไซต์ปลายทาง หากต้องการข้อมูลเพิ่มเติม โปรดดู[สิทธิ์](https://help.tableau.com/current/server-linux/th-th/permissions.htm)

## บทความอื่นๆ ในส่วนนี้