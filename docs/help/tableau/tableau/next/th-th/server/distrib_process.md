---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cde99a320b04fc133178e2642026dd1a7671d6ffda0a7880f352fb46cc08f525
title: ขีดจำกัดกระบวนการของเซิร์ฟเวอร์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae4048238563fc0b9452a93c7dbe9be83eb73d86ad9cd1bc6684c977669c0e45
description: Change server process instance limits using the service.max_procs configuration option.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขีดจำกัดกระบวนการของเซิร์ฟเวอร์

เมื่อกำหนดค่ากระบวนการสำหรับ Tableau Server ใหม่อีกครั้ง คุณจะเพิ่มจำนวนอินสแตนซ์ของกระบวนการได้จำกัด ตามค่าเริ่มต้น ขีดจำกัดจะเป็นแปดรายการ หากเครื่องของคุณมี RAM และคอร์ CPU เพียงพอ รวมถึงคุณต้องการเพิ่มมากกว่าขีดจำกัดดังกล่าว คุณสามารถเปลี่ยนขีดจำกัดได้โดยใช้ตัวเลือกการกำหนดค่า `service.max_procs` สำหรับอินสแตนซ์ของกระบวนการแต่ละรายการ Tableau ขอแนะนำว่าเครื่องที่เรียกใช้กระบวนการควรมี RAM อย่างน้อย 1 GB และมีคอร์ CPU เชิงตรรกะ 1 รายการ

หากต้องการเปลี่ยนจำนวนกระบวนการสูงสุดที่จำกัด ให้ทำดังนี้

1. พิมพ์คำสั่งต่อไปนี้ โดยให้ `number` เป็นจำนวนอินสแตนซ์ของกระบวนการสูงสุดที่คุณต้องการอนุญาต:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    ตัวอย่าง:
    
    `tsm configuration set -k service.max_procs -v 10`
2. จากนั้นพิมพ์:
    
    `tsm pending-changes apply`
    
    หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/v0.0/server/th-th/cli_pending-changes.htm#pending-changes-apply)