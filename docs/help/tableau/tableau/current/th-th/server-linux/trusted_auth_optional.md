---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fe328d4e4da3d77c5934f3c45f7d63301bffe0ae9c0e2ba2114d15a3e76718c
title: "ไม่บังคับ: กำหนดค่าการจับคู่ IP ไคลเอ็นต์"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0e71dda1d9abf533b647a300097161ddc43d48ef268be72f155c331e22db786
description: Configure client IP matching for trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไม่บังคับ: กำหนดค่าการจับคู่ IP ไคลเอ็นต์

Tableau Server จะไม่พิจารณาที่อยู่ IP เว็บเบราว์เซอร์ของไคลเอ็นต์เมื่อที่อยู่สร้างหรือแลกตั๋วตามค่าเริ่มต้น หากต้องการเปลี่ยนการตั้งค่า คุณต้องทำสองขั้นตอนดังนี้ ระบุที่อยู่ IP โดยใช้พารามิเตอร์ `client_ip` ในคำขอ POST ที่รับตั๋ว และทำตามขั้นตอนด่านล่างเพื่อกำหนดค่า Tableau Server เพื่อบังคับใช้การจับคู่ที่อยู่ ID ไคลเอ็นต์

1. เปิด TSM CLI และพิมพ์คำสั่งต่อไปนี้
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. จากนั้นพิมพ์คำสั่งต่อไปนี้
    
    tsm pending-changes apply 
    
    หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)