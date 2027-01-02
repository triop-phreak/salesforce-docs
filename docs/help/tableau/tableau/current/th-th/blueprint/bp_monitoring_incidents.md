---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba54b873c558b6191ad9de9cb2bb09866dbafdd2a6cd0ac39f7636401f319af8
title: อุบัติการณ์สำหรับ Resource Monitoring Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38b4f48fb3b7571d3153e785f233fea5a132958ffefb3619b0629328cc3fd182
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อุบัติการณ์สำหรับ Resource Monitoring Tool

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

หมายเหตุ: หัวข้อนี้ใช้กับ Tableau Server เท่านั้น

ตั้งแต่เวอร์ชัน 2019.3 เป็นต้นไป [Resource Monitoring Tool](https://help.tableau.com/current/server/th-th/rmt-intro.htm) ซึ่งได้รับสิทธิ์อนุญาตเป็นส่วนหนึ่งของ [Tableau Advanced Management](https://help.tableau.com/current/server/th-th/itm_intro.htm) จะให้ภาพรวมเกี่ยวกับสถานะของ Tableau Server โดยจะใช้อินเทอร์เฟซผู้ใช้เว็บสำหรับฟีเจอร์ทั้งหมด [Resource Monitoring Tools Agent](https://help.tableau.com/current/server/th-th/rmt-concepts.htm#agent-service) จะทำงานบนแต่ละโหนดในคลัสเตอร์ Tableau เพื่อตรวจสอบประสิทธิภาพและกิจกรรม ซึ่งจัดเรียงโดย [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/th-th/rmt-concepts.htm#master-service)

ควรกำหนดค่าและใช้อุบัติการณ์เพื่อช่วยตรวจจับเมื่อเกิดสถานการณ์ผิดปกติขึ้น รวมถึงเหตุการณ์ต่างๆ สำหรับทั้ง Tableau Server และเซิร์ฟเวอร์ที่กำลังทำงาน อุบัติการณ์ส่วนกลางจะสามารถกำหนดค่าได้ แต่อาจถูกแทนที่ตามสภาพแวดล้อม เหตุการณ์มี 3 ระดับ ได้แก่ ข้อมูล คำเตือน และสำคัญ สำหรับข้อมูลเพิ่มเติม โปรดดูที่ [Tableau Resource Monitoring Tool - อุบัติการณ์](https://help.tableau.com/v2019.3/server/th-th/rmt-incidents-index-incidents.htm)

นอกเหนือจากการหยุดทำงานของฮาร์ดแวร์และสภาพแวดล้อมที่อธิบายใน[การติดตามตรวจสอบฮาร์ดแวร์](https://help.tableau.com/current/blueprint/th-th/bp_hardware_monitoring.htm) ระบบจะบันทึกอุบัติการณ์ด้วยเหตุผลดังต่อไปนี้

- [ข้อผิดพลาดของการแยกข้อมูล](https://help.tableau.com/current/server/th-th/rmt-incidents-extract-failure.htm) - จะลงบันทึกเป็นการเตือนเมื่อแยกข้อมูลใน Tableau ไม่สำเร็จ
- [การค้นหาที่ช้า](https://help.tableau.com/current/server/th-th/rmt-incidents-slow-query.htm) - จะลงบันทึกหากการสืบค้นใช้เวลาเกินเกณฑ์ที่กำหนด ตามค่าเริ่มต้น เหตุการณ์การค้นหาที่ช้าจะทริกเกอร์คำเตือนหากใช้เวลาในการดำเนินการค้นหาข้อมูลใดๆ ใช้เวลาอย่างน้อย 30 วินาที
- [การดูที่ช้า](https://help.tableau.com/current/server/th-th/rmt-incidents-slow-view.htm) - จะลงบันทึกหากคำขอดูใช้เวลาเกินเกณฑ์ที่กำหนด ตามค่าเริ่มต้น อุบัติการณ์การดูที่ช้าจะทริกเกอร์คำเตือน หากการคำขอดูใช้เวลาโหลดอย่างน้อย 1 นาที
- [ตัวแทนที่ไม่ได้รับสิทธิ์ใช้งาน](https://help.tableau.com/current/server/th-th/rmt-incidents-agents-unlicensed.htm) - จะลงบันทึกเป็นวิกฤต หาก Tableau Server ไม่ได้รับสิทธิ์ใช้งานที่เหมาะสมเพื่อใช้ Tableau Resource Monitoring Tool