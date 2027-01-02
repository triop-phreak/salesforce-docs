---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15e1fd3deaa640bc4bb7046ea1526c1609c646d5ca04b0cb0986db283d3240d0
title: การจัดการทรัพยากร
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba227453246ef7d56932b4a127cab5b25accfc23d348152ee0686a2e90ec1d43
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การจัดการทรัพยากร

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

หมายเหตุ: หัวข้อนี้ใช้กับ Tableau Server เท่านั้น

ในขณะที่ผู้ดูแลไซต์ควรรักษาเนื้อหาของเว็บไซต์ให้สดใหม่และสัมพันธ์กันตามที่ระบุไว้ใน[การวัดผลการมีส่วนร่วมและการปรับใช้ของผู้ใช้ Tableau](https://help.tableau.com/current/blueprint/th-th/bp_measure_user_engagement.htm) ส่วนผู้ดูแลระบบเซิร์ฟเวอร์จะดูแลเซิร์ฟเวอร์ทั้งหมดและวิธีการใช้เซิร์ฟเวอร์ตามที่ระบุไว้ใน [การติดตามตรวจสอบของ Tableau](https://help.tableau.com/current/blueprint/th-th/bp_monitoring.htm) ควรจัดทำมาตรฐานที่คุณกำหนดเป็นเอกสารและเผยแพร่บน [อินทราเน็ตการเปิดใช้งาน Tableau](https://help.tableau.com/current/blueprint/th-th/bp_enablement_intranet.htm) ซึ่งอธิบายไว้ใน [การสื่อสารของ Tableau](https://help.tableau.com/current/blueprint/th-th/bp_communications.htm) โปรดอย่าลืมว่าเรามีความรับผิดชอบร่วมกันต่อประสิทธิภาพของระบบ

## การตรวจสอบเนื้อหาข้อมูลเก่า

หากเผยแพร่เนื้อหาด้วยการรีเฟรชตามกำหนดการแต่ไม่มีคนดู จะเป็นการสิ้นเปลืองทรัพยากรของระบบและมีแนวโน้มที่ทำให้ผู้ใช้หาเนื้อหาที่เกี่ยวข้องใน Tableau Server ได้ยากขึ้น เนื้อหาที่ไม่ใช้งานจะถูกเพิ่มเข้าไปในเวลาการสำรองข้อมูลและการกู้คืนใน Tableau Server ควรลบเนื้อหาข้อมูลเก่าออกปีละสองถึงสี่ครั้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู[เนื้อหาข้อมูลเก่า](https://help.tableau.com/current/server/th-th/adminview-stale-content.htm)

## การตรวจสอบขนาด

ตรวจสอบติดตามเนื้อหาโดยการสร้างนโยบายเกี่ยวกับขนาดแหล่งข้อมูลและเวิร์กบุ๊ก ให้ตั้ง[การแจ้งเตือนตามข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/data_alerts.htm)ในมุมมอง "สถิติการใช้งานพื้นที่ว่าง" เพื่อให้ระบุว่าเวิร์กบุ๊กและแหล่งข้อมูลใดที่มีขนาดเกินขีดจำกัดที่คาดไว้ โดยใช้เวิร์กบุ๊กเวอร์ชันมุมมองของผู้ดูแลระบบค่าเริ่มต้นที่คุณดาวน์โหลดและเผยแพร่พร้อมกับแหล่งข้อมูลที่แยกแล้ว ตัวอย่างเช่น หากคุณกำหนดมาตรฐานว่าควรมีขนาดการแยกที่น้อยกว่า 1 GB แล้ว ระบบก็จะแจ้งเตือนเมื่อมีขนาดที่ใหญ่กว่า

## การตรวจสอบเวลาในการโหลด

ตรวจสอบติดตามเนื้อหาโดยการสร้างนโยบายเกี่ยวกับเวลาในการโหลดเวิร์กบุ๊ก ให้ตั้ง[การแจ้งเตือนตามข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/data_alerts.htm)ในเวลาการโหลดที่นาน โดยใช้เวิร์กบุ๊กเวอร์ชันมุมมองของผู้ดูแลระบบค่าเริ่มต้นที่คุณดาวน์โหลดและเผยแพร่พร้อมกับแหล่งข้อมูลที่แยกแล้ว สำหรับเวิร์กบุ๊กที่มีเวลาในการโหลดนาน ให้ใช้ตัวบันทึกประสิทธิภาพของ [Tableau Desktop](https://help.tableau.com/current/pro/desktop/th-th/perf_record_create_desktop.htm) หรือ [Tableau Server](https://help.tableau.com/current/server/th-th/perf_record_create_server.htm) เพื่อดูเหตุการณ์และเวลาที่ละเอียดมากขึ้น