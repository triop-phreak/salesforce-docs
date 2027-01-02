---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a00fa440036e029b3b4c68be405603f930c6d7e13d903a990d15bc58b8cb7347
title: การอัปเกรด Tableau Server ทำงานอย่างไร
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7f20f10c4a1ce9da8725c5971d479db22ff660f06f0a9f8d3b60c2194beab11
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรด Tableau Server ทำงานอย่างไร

เมื่ออัปเกรดจาก Tableau Server 2018.2 หรือใหม่กว่า คุณไม่ต้องถอนการติดตั้งเวอร์ชันก่อนหน้า เราออกแบบกระบวนการอัปเกรดมาเพื่อติดตั้งเวอร์ชันใหม่ควบคู่ไปกับเวอร์ชันที่มี จากนั้นจึงเปลี่ยนจากเวอร์ชันก่อนหน้าเป็นเวอร์ชันที่ใหม่กว่า

เมื่อใช้การอัปเกรดแบบ TSM-to-TSM (เวอร์ชัน 2018.2.x เป็นเวอร์ชันใหม่กว่า) คุณต้องปล่อยเวอร์ชันให้ที่มีทำงานไปจนกว่าคุณจะอัปเกรดโดยใช้สคริปต์อัปเกรด หากคุณถอนการติดตั้งเวอร์ชันปัจจุบันก่อนการอัปเกรด คุณจะอัปเกรดไม่ได้ สำหรับผู้ใช้ปลายทางของคุณ การทำเช่นนี้จะส่งผลต่อการลดเวลาหยุดทำงานเนื่องจากคุณติดตั้งเวอร์ชันใหม่ในขณะที่เวอร์ชันเดิมยังทำงานอยู่ เวลาเดียวที่เซิร์ฟเวอร์จะไม่ทำงานคือระหว่างเวลาที่สคริปต์การอัปเกรดกำลังอัปเกรดเป็นเวอร์ชันใหม่

หลังจากติดตั้งเวอร์ชันใหม่และอัปเกรดแล้ว คุณสามารถถอนการติดตั้งเวอร์ชันก่อนหน้าได้หากคุณต้องการ คุณสามารถปล่อยให้เวอร์ชันเก่าเอาไว้แบบนั้นก็ได้ แม้ว่าหนึ่งในเหตุผลที่คุณอาจเลือกที่จะถอนการติดตั้งคือการเพิ่มพื้นที่ว่างในดิสก์โดยการลบไฟล์เวอร์ชันเก่า หากต้องการทำความเข้าใจความแตกต่างระหว่างการถอนการติดตั้ง Tableau Server และการลบ Tableau Server อย่างสมบูรณ์ โปรดดู[ถอนการติดตั้ง Tableau Server](https://help.tableau.com/v0.0/server/th-th/uninstall_server.htm)

การอัปเกรด Tableau Server ต้องหยุดและเริ่มเซิร์ฟเวอร์ใหม่ เป็นขั้นตอนหนึ่งของกระบวนการอัปเกรด ระหว่างที่หยุด/รีสตาร์ท Tableau Server จะไม่สามารถใช้งานได้