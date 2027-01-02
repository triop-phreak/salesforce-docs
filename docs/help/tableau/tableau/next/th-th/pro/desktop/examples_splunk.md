---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14125a06fd0b326d8efa7c118c6d28c7a7bcd0863503b3b459b1bab6c7a0cb96
title: Splunk (เลิกใช้แล้ว)
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28ee5670d2439c4f02093a0b4b045c0ce8db2dfa8a792a63cbf7d9ce2c952f1b
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Splunk (เลิกใช้แล้ว)

**หมายเหตุ:** ตัวเชื่อมต่อ Splunk เลิกใช้แล้ว เราขอแนะนำให้คุณใช้[ตัวเชื่อมต่อ Splunk บน Tableau Exchange](https://exchange.tableau.com/products/931 "ลิงก์ไปยังข้อมูลเกี่ยวกับตัวเชื่อมต่อ Dremio JDBC ใน Tableau Exchange") แทนที่ตัวเชื่อมต่อนี้ ทำตามคำแนะนำบนหน้า Exchange เพื่อเชื่อมต่อโดยใช้ตัวเชื่อมต่อ Splunk

**หมายเหตุ:** ตัวเชื่อมต่อ Splunk ODBC สามารถใช้ได้กับ Splunk Enterprise 6

อย่างไรก็ตาม คุณสามารถสรางการรวมแบบข้ามฐานข้อมูลระหว่างข้อมูลของ Splunk และข้อมูลจากฐานข้อมูลอื่นๆ (หรือไฟล์) ได้โดยมีข้อแม้หนึ่งประการ หลังจากที่เพิ่มการเชื่อมต่อใหม่ไปยังแหล่งข้อมูล Tableau แล้ว คุณจะต้องดับเบิลคลิกที่ตารางที่แผงด้านซ้ายเพื่อเพิ่มไปยังพื้นที่ผนวก คุณไม่สามารถลากตารางจากแผงด้านซ้ายไปยังพื้นที่รวมได้อย่างที่ทำทั่วไปเมื่อสร้างการรวมแบบข้ามฐานข้อมูล หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการรวมแบบข้ามฐานข้อมูล โปรดดู [รวมข้อมูลของคุณ](https://help.tableau.com/v0.0/pro/desktop/th-th/joining_tables.htm#integration)

หมายเหตุ: ไม่รองรับการสร้างการรวมแบบข้ามฐานข้อมูลระหว่างตารางของ Splunk การรวมแบบข้ามฐานข้อมูลระหว่างตารางของ Splunk จะทำให้การเชื่อมต่อทั้งหมดในแหล่งข้อมูล Tableau หายไป เหลือไว้เพียงการเชื่อมต่อกับ Splunk เท่านั้น

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/v0.0/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/v0.0/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ