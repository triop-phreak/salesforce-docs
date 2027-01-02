---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9d1f46b3797fce0dcd35e6a476b95abe1079f8b61c346a5abb25afb974e65d0
title: การพยากรณ์เมื่อไม่มีวันที่ในมุมมอง
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0cb90e56ff1e5df0d3cdb004d010eb4049043fb75f7d640f983147cfab3bca1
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

![กล่องโต้ตอบที่มีตัวเลือกในการกำหนดระยะเวลาการพยากรณ์ การรวบรวมข้อมูลต้นทาง และแบบจำลองการพยากรณ์](/tableau/next/th-th/public/desktop/th-th/Img/forecast_integer1.png)