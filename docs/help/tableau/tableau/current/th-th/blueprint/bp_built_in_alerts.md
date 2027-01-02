---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5c4c4d2616fa90a688bc735f2759a755804575e7512ca9aa6caa6df07823826
title: การแจ้งเตือนในตัว
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cc9bac93193d5fc46121ca9a076a83ad4ab3c6ad31f1d87dbfbc04e94d51a8a
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแจ้งเตือนในตัว

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

## Tableau Server

หากกระบวนการของ Tableau Server หยุดทำงาน สถานะของแอปพลิเคชันจะถูกลดลงหรือแม้แต่ล้มเหลว ทั้งนี้จะขึ้นอยู่กับกระบวนการที่หยุดทำงาน ในระหว่างการติดตั้งและการกำหนดค่า ([Windows](https://help.tableau.com/current/server/th-th/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm)) Tableau Server จะได้รับ[การกำหนดค่าจากอีเมลเซิร์ฟเวอร์ SMTP](https://help.tableau.com/current/server/th-th/config_smtp.htm) เพื่อแจ้งรายชื่อสำหรับการกระจายข้อมูลทางอีเมลที่ระบุเกี่ยวกับ[การแจ้งเตือนและความล้มเหลวของระบบ](https://help.tableau.com/current/server/th-th/email.htm) เมื่อเปิดใช้การแจ้งเตือนระบบ คุณจะได้รับการแจ้งทางอีเมลเกี่ยวกับกระบวนทำงาน หยุดทำงาน และล้มเหลว รวมถึงข้อจำกัดของเนื้อที่ในไดรฟ์ โปรดดูการตั้งค่าที่แนะนำด้านล่างนี้

![กล่องโต้ตอบสำหรับกำหนดค่าการแจ้งเตือนทางอีเมลสำหรับเหตุการณ์เซิร์ฟเวอร์](/tableau/current/th-th/blueprint/th-th/Img/bp_built_in_alerts.png)

คำแนะนำเกี่ยวกับแนวทางปฏิบัติที่ดีที่สุดมีดังนี้

เปิดใช้การติดตามตรวจสอบความสมบูรณ์ของระบบใน Tableau Services Manager ไม่ว่าจะเป็นเหตุการณ์ที่กระบวนการทำงาน หยุดทำงาน หรือล้มเหลว การรายงานสิทธิ์การใช้งาน และเนื้อที่ดิสก์ ใช้กลุ่มการกระจายข้อมูลทางอีเมลของผู้ดูแลระบบเพื่อแจ้งเตือน แทนการใช้ที่อยู่อีเมลของบุคคล หากคุณกำลังใช้ [Resource Monitoring Tool](https://help.tableau.com/current/server/th-th/rmt-intro.htm) ให้ซิงโครไนซ์ค่าเกณฑ์ไว้เสมอ

## Tableau Cloud

ผู้ดูแลไซต์ Tableau Cloud ควรสมัครรับการอัปเดตของ [Salesforce Trust](https://status.salesforce.com/products/tableau) เพื่อรับอีเมลหรือการแจ้งเตือนทาง SMS เมื่อ Tableau สร้าง อัปเดต หรือแก้ไขอุบัติการณ์ คุณสามารถไปที่หน้า [Salesforce Trust](https://status.salesforce.com/products/tableau) เพื่อดูสถานะระบบได้ทุกเมื่อ

หากการแยกข้อมูลไม่รีเฟรช ผู้ดูแลไซต์ของ Tableau Cloud ควรเปิดให้ Tableau Cloud ส่งอีเมลให้เจ้าของแหล่งข้อมูลเมื่อรีเฟรชการแยกข้อมูลที่กำหนดเวลาไว้ไม่สำเร็จ เจ้าของแหล่งข้อมูลสามารถเลือกที่จะเลือกออกทีละรายการได้ในการตั้งค่าบัญชี สำหรับข้อมูลเพิ่มเติม โปรดดู[แจ้งเจ้าของหากรีเฟรชการแยกข้อมูลไม่สำเร็จ](https://help.tableau.com/current/online/th-th/to_refresh_enable_emails.htm): สำหรับแหล่งข้อมูลที่รีเฟรชผ่าน Tableau Bridge การแจ้งเตือนจะแตกต่างกันออกไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [จัดการการแจ้งเตือนทางอีเมลสำหรับ Bridge](https://help.tableau.com/current/online/th-th/to_bridge_alerts.htm)