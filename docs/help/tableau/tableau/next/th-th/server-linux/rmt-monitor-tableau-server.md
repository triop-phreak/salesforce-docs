---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4a6d3476cc042ae3dbd89e468f2f4eb324e5375434e32a785f951d55ad81086
title: ตรวจสอบประสิทธิภาพของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/rmt-monitor-tableau-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/rmt-monitor-tableau-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c28785a7cb8e3816cf89a31a144fd845be3ccf45c906f335c7ae91978de90200
description: Overview of monitoring Tableau Server performance with the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตรวจสอบประสิทธิภาพของ Tableau Server

Resource Monitoring Tool ของ Tableau ใช้เพื่อตรวจสอบและวิเคราะห์สภาพและประสิทธิภาพของ Tableau Server เมตริกประสิทธิภาพ การใช้งาน และฮาร์ดแวร์จะถูกรวบรวมผ่านเอเจนต์ที่ติดตั้งบนโหนด Tableau Server และส่งไปยังเซิร์ฟเวอร์ RMT จากนั้นค่ารวมและข้อมูลที่ถูกวิเคราะห์จะปรากฏในรูปแบบของแผนภูมิและมุมมองบนอินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT

อินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT มีแผนภูมิและมุมมองในตัวที่คุณสามารถใช้เพื่อระบุสาเหตุของเวลาในการโหลดที่ช้า ความล้มเหลวของการแยกข้อมูล และปัญหาวิกฤติอื่นๆ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ตรวจประสิทธิภาพของ Tableau Server ด้วย Resource Monitoring Tool ของ Tableau](https://help.tableau.com/v0.0/server-linux/th-th/rmt-charts.htm)

คุณยังสามารถดาวน์โหลดข้อมูลที่ใช้เพื่อสร้างแผนภูมิที่สร้างไว้ล่วงหน้าและดูข้อมูลเพิ่มเติม หากต้องการข้อมูลเพิ่มเติม โปรดดู [ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau](https://help.tableau.com/v0.0/server-linux/th-th/rmt-tds-files.htm)

## บทความอื่นๆ ในส่วนนี้