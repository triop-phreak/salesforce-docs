---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59eec11311500184a13f27a47f45430c5c8742c731adb0175a62663e76e82e59
title: จัดการกระบวนการของเซิร์ฟเวอร์ที่ไม่มีสิทธิ์อนุญาต
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0479f9cfa1afa1e5795c7b0be6435f0a46ec4d3f5c5e0083922685dc80bc301
description: Handle an unlicensed server process on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# จัดการกระบวนการของเซิร์ฟเวอร์ที่ไม่มีสิทธิ์อนุญาต

มีตัวบ่งชี้สถานะหลายตัวบนหน้าสถานะTableau Server ที่ช่วยให้คุณเข้าใจสถานะของกระบวนการ Tableau Server กล่องสถานะสีส้ม "ไม่มีสิทธิ์อนุญาต" บ่งบอกว่าหนึ่งในกระบวนการของเซิร์ฟเวอร์ไม่สามารถกู้คืนข้อมูลสิทธิ์อนุญาต Tableau Server ได้

ภาพด้านล่างคือหนึ่งในกระบวนการ VizQL ที่ไม่มีสิทธิ์อนุญาต:

![ตารางที่แสดงสถานะปัจจุบันของกระบวนการ Tableau Server](/tableau/next/th-th/server/th-th/Img/server_status_orange.png)

อาจมีสาเหตุหลายประการที่ทำให้กระบวนการไม่สามารถเข้าถึงข้อมูลการให้สิทธิ์อนุญาตได้ ตัวอย่างเช่น อาจมีปัญหาเครือข่ายที่ทำให้กระบวนการทำงานบนโหนดเพิ่มเติมไม่สามารถสื่อสารกับบริการการให้สิทธิ์อนุญาตบนโหนดเริ่มต้น หรือกระบวนการที่ไม่มีสิทธิ์อนุญาตอาจได้รับคำขอมากกว่าที่รองรับได้ในช่วงเวลาหนึ่งๆ และไม่สามารถจัดการกับคำขอการให้สิทธิ์อนุญาตได้ ผลกระทบต่อผู้ใช้ขึ้นอยู่กับว่ากระบวนการใดที่ไม่สามารถยืนยันสิทธิ์อนุญาตได้ และมีอินสแตนซ์อื่นๆ ของกระบวนการบนหนึ่งในโหนดเซิร์ฟเวอร์หรือไม่ ในกรณีของกระบวนการ VizQL ที่ไม่มีสิทธิ์อนุญาตดังกล่าว ผู้ใช้บางรายอาจเข้าถึงมุมมองได้ในขณะที่ผู้อื่นๆ ไม่สามารถเข้าถึงได้

หากต้องการแก้ไขปัญหาดังกล่าว ให้[หยุด](https://help.tableau.com/v0.0/server/th-th/cli_stop_tsm.htm#stop) จากนั้น[เปิด](https://help.tableau.com/v0.0/server/th-th/cli_start_tsm.htm#start) Tableau Server