---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08e97edfae268efa0735046eb9ba2f135c5119ab9a53833ad7d60e93f607aa96
title: การพยากรณ์เมื่อไม่มีวันที่ในมุมมอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03b79c9dc84a49a892aebc595c2f3db4b10e7b1de6472075547575ba9e3afd3e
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

![กล่องโต้ตอบที่มีตัวเลือกในการกำหนดระยะเวลาการพยากรณ์ การรวบรวมข้อมูลต้นทาง และแบบจำลองการพยากรณ์](/tableau/current/th-th/public/desktop/th-th/Img/forecast_integer1.png)