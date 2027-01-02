---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc08060efa21ac8fed43594a3dc1ef7874070556f4f556064e75a054387b76a0
title: คำสั่ง Tableau Services Manager (TSM) หมดเวลา
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ef6a6854101706050fbbe86137a370df774f29cb201f03bee931f7f14fb9632
description: Understand TSM command timeouts caused by repository failover.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# คำสั่ง Tableau Services Manager (TSM) หมดเวลา

เมื่อกำหนดค่า Tableau Server ด้วยสองอินสแตนซ์ของที่เก็บและเกิดข้อผิดพลาดกับที่เก็บสำรอง TSM จะพยายามรีสตาร์ทที่เก็บเดิมเพื่อให้พร้อมใช้งานเป็นข้อมูลสำรอง หากไม่สามารถทำได้ไม่ว่าด้วยเหตุผลใดก็ตาม ผลที่ตามมาคือคำสั่ง TSM ล้มเหลวเนื่องจากหมดเวลาขณะรอการกู้คืนที่เก็บเดิม

คำสั่งที่ได้รับผลกระทบมีดังนี้:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

หากคำสั่งใดๆ เหล่านี้ล้มเหลว และคุณมีที่เก็บที่ไม่ได้กู้คืน ให้ลบที่เก็บออกจากโทโพโลยีเซิร์ฟเวอร์ และใช้การเปลี่ยนแปลงที่รอดำเนินการแล้วเพิ่มใหม่อีกครั้ง