---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: beef40ea620e6617d765519a34e0437742247869516213729eb5ab85bc435d4b
title: การอัปเกรด Tableau Server ทำงานอย่างไร
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88a609386ad50d169d05070978821bfbec8eb6b0f42d4a82f561512e821647e7
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรด Tableau Server ทำงานอย่างไร

เมื่ออัปเกรดจาก Tableau Server 2018.2 หรือใหม่กว่า คุณไม่ต้องถอนการติดตั้งเวอร์ชันก่อนหน้า เราออกแบบกระบวนการอัปเกรดมาเพื่อติดตั้งเวอร์ชันใหม่ควบคู่ไปกับเวอร์ชันที่มี จากนั้นจึงเปลี่ยนจากเวอร์ชันก่อนหน้าเป็นเวอร์ชันที่ใหม่กว่า

เมื่อใช้การอัปเกรดแบบ TSM-to-TSM (เวอร์ชัน 2018.2.x เป็นเวอร์ชันใหม่กว่า) คุณต้องปล่อยเวอร์ชันให้ที่มีทำงานไปจนกว่าคุณจะอัปเกรดโดยใช้สคริปต์อัปเกรด หากคุณถอนการติดตั้งเวอร์ชันปัจจุบันก่อนการอัปเกรด คุณจะอัปเกรดไม่ได้ สำหรับผู้ใช้ปลายทางของคุณ การทำเช่นนี้จะส่งผลต่อการลดเวลาหยุดทำงานเนื่องจากคุณติดตั้งเวอร์ชันใหม่ในขณะที่เวอร์ชันเดิมยังทำงานอยู่ เวลาเดียวที่เซิร์ฟเวอร์จะไม่ทำงานคือระหว่างเวลาที่สคริปต์การอัปเกรดกำลังอัปเกรดเป็นเวอร์ชันใหม่

หลังจากติดตั้งเวอร์ชันใหม่และอัปเกรดแล้ว คุณสามารถถอนการติดตั้งเวอร์ชันก่อนหน้าได้หากคุณต้องการ คุณสามารถปล่อยให้เวอร์ชันเก่าเอาไว้แบบนั้นก็ได้ แม้ว่าหนึ่งในเหตุผลที่คุณอาจเลือกที่จะถอนการติดตั้งคือการเพิ่มพื้นที่ว่างในดิสก์โดยการลบไฟล์เวอร์ชันเก่า หากต้องการทำความเข้าใจความแตกต่างระหว่างการถอนการติดตั้ง Tableau Server และการลบ Tableau Server อย่างสมบูรณ์ โปรดดู[ถอนการติดตั้ง Tableau Server](https://help.tableau.com/current/server/th-th/uninstall_server.htm)

การอัปเกรด Tableau Server ต้องหยุดและเริ่มเซิร์ฟเวอร์ใหม่ เป็นขั้นตอนหนึ่งของกระบวนการอัปเกรด ระหว่างที่หยุด/รีสตาร์ท Tableau Server จะไม่สามารถใช้งานได้