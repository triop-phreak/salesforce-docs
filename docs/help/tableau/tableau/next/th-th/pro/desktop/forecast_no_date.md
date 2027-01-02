---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98a0eb9a8389450e7991daa989e456a2d504ea0bfc2062dfe5d0db1dfc7e7bfc
title: การพยากรณ์เมื่อไม่มีวันที่ในมุมมอง
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 942ecabea439fa5b212d7db68ad094ed221eb7036c019a3c758a2c496fa2d349
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การพยากรณ์เมื่อไม่มีวันที่ในมุมมอง

หากวันที่ที่ถูกต้องไม่อยู่ในมุมมอง Tableau จะค้นหามิติข้อมูลในมุมมองที่มีค่าจำนวนเต็ม หากพบมิติข้อมูลดังกล่าว จะใช้เพื่อพยากรณ์ค่าเพิ่มเติมสำหรับการวัดในมุมมอง สำหรับวันที่ เมื่อเลือกมิติข้อมูลจำนวนเต็มเพื่อสั่งให้คาดการณ์การวัดค่า ก็จะไม่ใช้มิติข้อมูลนั้นในการแบ่งพาร์ทิชั่นข้อมูลอีกต่อไป หากมีมิติข้อมูลจำนวนเต็มมากกว่าหนึ่ง Tableau จะดำเนินการตามลำดับดังนี้

- มิติข้อมูลจำนวนเต็มบนแถบคอลัมน์ หากมีมิติข้อมูลมากกว่าหนึ่ง ระบบจะใช้มิติข้อมูลแรก (ไกลออกไปทางซ้ายที่สุดบนแถบ)
- มิติข้อมูลจำนวนเต็มบนแถบแถว
- มิติข้อมูลจำนวนเต็มบนแถบหน้า
- มิติข้อมูลจำนวนเต็มบนการ์ดเครื่องหมาย

เมื่อ Tableau ใช้มิติข้อมูลจำนวนเต็มเพื่อพยากรณ์ กล่องโต้ตอบตัวเลือกการพยากรณ์และคำอธิบายการพยากรณ์จะระบุโดยอัตโนมัติว่ารวมการพยากรณ์ตามระยะเวลา:

![กล่องโต้ตอบที่มีตัวเลือกในการกำหนดระยะเวลาการพยากรณ์ การรวบรวมข้อมูลต้นทาง และแบบจำลองการพยากรณ์](/tableau/next/th-th/pro/desktop/th-th/Img/forecast_integer1.png)