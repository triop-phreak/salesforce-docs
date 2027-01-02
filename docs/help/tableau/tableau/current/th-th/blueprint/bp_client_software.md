---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 537d263eb6fe7f939f39dfcac48a4acb3073d084156ddc07397e1e82821d77ca
title: การปรับใช้ Tableau Desktop และ Tableau Prep Builder
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 187e6498bf4fc84c10dc18f07717cf32fb2085729633daa30d06fb5d349d9bce
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การปรับใช้ Tableau Desktop และ Tableau Prep Builder

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

ผู้ดูแลระบบจะแจกจ่ายและติดตั้ง [Tableau Desktop และ Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm) ให้กับผู้ใช้ที่มีสิทธิ์การใช้งานระดับ Creator หากคุณเลือกสร้างไฟล์การติดตั้งแบบเป็นแพ็กเกจ คุณจะสามารถปรับแต่งการติดตั้งและไม่แสดงข้อความแจ้งผู้ใช้ปลายทางในระหว่างกระบวนการติดตั้ง หากคุณติดตั้ง Tableau Desktop หรือ Tableau Prep Builder ในคอมพิวเตอร์ Windows หรือ Mac จะมีการติดตั้งโปรแกรมควบคุมการเชื่อมต่อกับฐานข้อมูลเริ่มต้น สำหรับรายการโปรแกรมควบคุมเริ่มต้นทั้งหมด โปรดดูที่[ก่อนที่คุณจะติดตั้ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_intro.htm) หากคุณไม่ต้องการให้ติดตั้งโปรแกรมควบคุมเหล่านี้ไม่ว่าจะบางส่วนหรือทั้งหมด คุณสามารถปรับแต่งรายการได้จากแผง "ปรับแต่ง" ในโปรแกรมติดตั้งของ Tableau Desktop หากจำเป็นต้องมี[โปรแกรมควบคุมเพิ่มเติม](http://tableau.com/th-th/support/drivers)นอกเหนือจากโปรแกรมเริ่มต้น คุณจะต้องติดตั้งโปรแกรมดังกล่าวไว้ในคอมพิวเตอร์แต่ละเครื่อง

การสนับสนุนแบบเสมือนสำหรับเดสก์ท็อปช่วยให้คุณสามารถปรับปรุงประสิทธิภาพการติดตั้ง Tableau สำหรับเดสก์ท็อปเสมือนแบบไม่ถาวรหรือสำหรับคอมพิวเตอร์ที่มีการสร้างอิมเมจใหม่อยู่บ่อยครั้ง เมื่อเปิดใช้งานการสนับสนุนแบบเสมือนสำหรับเดสก์ท็อป คีย์ผลิตภัณฑ์สิทธิ์การใช้งาน Tableau หรือการจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบจะถูกปิดใช้งานโดยอัตโนมัติหลังจากเวลาที่กำหนดไว้ล่วงหน้าผ่านไป หาก Tableau Desktop หรือ Tableau Prep Builder ไม่สามารถเชื่อมต่อกับบริการที่โฮสต์โดย Tableau ที่ยืนยันว่าใบอนุญาตสามารถใช้ได้ ซึ่งหมายความว่าคุณจะไม่ต้องรีเฟรชหรือปิดใช้งานเมื่อใช้คีย์ผลิตภัณฑ์สิทธิ์การใช้งาน Tableau หรือการจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบ สำหรับเดสก์ท็อปที่ใช้คีย์ผลิตภัณฑ์สิทธิ์การใช้งาน Tableau มีข้อกำหนดว่าจะต้องเชื่อมต่ออินเทอร์เน็ตเป็นระยะ ข้อกำหนดสำหรับเดสก์ท็อปเสมือนของการจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบคือการสื่อสารกับ Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่าการสนับสนุนแบบเสมือนสำหรับเดสก์ท็อป](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_license_deactivate.htm)

คำแนะนำเกี่ยวกับแนวทางปฏิบัติที่ดีที่สุดมีดังนี้

เราขอแนะนำเป็นอย่างยิ่งให้ใช้การจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบเพื่อลดข้อผิดพลาดในการเปิดใช้งานลงให้มากที่สุด ปรับปรุงประสบการณ์การใช้งานเดสก์ท็อปเสมือน และลดความจำเป็นในการจัดการคีย์ผลิตภัณฑ์  

เมื่อใช้การจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบ คุณจะสามารถดูการใช้งาน Tableau Desktop ได้บน Tableau Server โดยใช้มุมมองการดูแลระบบเริ่มต้น หากใช้คีย์ผลิตภัณฑ์ จะสามารถตั้งค่าและกำหนดค่าการรายงานใบอนุญาต Tableau Desktopโดยใช้คำแนะนำใน[กำหนดค่าการรายงานใบอนุญาต Tableau Desktop](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_reporting_admin.htm) และใช้การกำหนดค่าเซิร์ฟเวอร์เป็นเค้าโครงต่อไปในส่วนการติดตามใบอนุญาต