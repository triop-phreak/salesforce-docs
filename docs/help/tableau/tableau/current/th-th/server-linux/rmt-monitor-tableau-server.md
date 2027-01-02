---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77469e211c79043a7d94e296595657aa7489c331c44f493f06f4f5c86eb31a31
title: ตรวจสอบประสิทธิภาพของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-monitor-tableau-server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-monitor-tableau-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c1576bf040bf25ae0230481d8a4b98c5e92cf0672f1752d7a1536dde9922c79
description: Overview of monitoring Tableau Server performance with the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตรวจสอบประสิทธิภาพของ Tableau Server

Resource Monitoring Tool ของ Tableau ใช้เพื่อตรวจสอบและวิเคราะห์สภาพและประสิทธิภาพของ Tableau Server เมตริกประสิทธิภาพ การใช้งาน และฮาร์ดแวร์จะถูกรวบรวมผ่านเอเจนต์ที่ติดตั้งบนโหนด Tableau Server และส่งไปยังเซิร์ฟเวอร์ RMT จากนั้นค่ารวมและข้อมูลที่ถูกวิเคราะห์จะปรากฏในรูปแบบของแผนภูมิและมุมมองบนอินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT

อินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT มีแผนภูมิและมุมมองในตัวที่คุณสามารถใช้เพื่อระบุสาเหตุของเวลาในการโหลดที่ช้า ความล้มเหลวของการแยกข้อมูล และปัญหาวิกฤติอื่นๆ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ตรวจประสิทธิภาพของ Tableau Server ด้วย Resource Monitoring Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/rmt-charts.htm)

คุณยังสามารถดาวน์โหลดข้อมูลที่ใช้เพื่อสร้างแผนภูมิที่สร้างไว้ล่วงหน้าและดูข้อมูลเพิ่มเติม หากต้องการข้อมูลเพิ่มเติม โปรดดู [ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau](https://help.tableau.com/current/server-linux/th-th/rmt-tds-files.htm)

## บทความอื่นๆ ในส่วนนี้