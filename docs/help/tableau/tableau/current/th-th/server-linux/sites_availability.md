---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f102e284c4962daff95d270f0080a40ae16bb725614a69ece16797a4c1a671ef
title: ความพร้อมใช้งานของไซต์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fafbcafbabff9e5c931ff61dae3dc47f321065a5b667eafda5fdf0eb28f274ed
description: Activate or suspend a Tableau Server site.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ความพร้อมใช้งานของไซต์

เว็บไซต์อาจถูกระงับหรือล็อกเนื่องจากการนำเข้าเว็บไซต์ล้มเหลว หรือเนื่องจากผู้ดูแลระบบเซิร์ฟเวอร์เลือกที่จะระงับเว็บไซต์เป็นระยะเวลาหนึ่ง

เมื่อเว็บไซต์ถูกระงับ มีเพียงผู้ดูแลระบบเซิร์ฟเวอร์เท่านั้นที่สามารถเปิดใช้งานเว็บไซต์เพื่อให้ใช้งานได้อีกครั้ง

**หมายเหตุ**: หากเว็บไซต์ถูกล็อกและคุณไม่สามารถเข้าถึงหน้าเว็บไซต์ผ่านอินเทอร์เฟซเซิร์ฟเวอร์ได้ ให้ใช้คำสั่ง [tsm sites unlock](https://help.tableau.com/current/server-linux/th-th/cli_sites_tsm.htm#TSMUnlock) เพื่อเปลี่ยนสถานะเป็นใช้งานอยู่

## เพื่อเปิดใช้งานหรือระงับเว็บไซต์

1. ในเมนูเว็บไซต์ คลิกจัดการเว็บไซต์ทั้งหมดแล้วคลิกเว็บไซต์
2. เลือกเว็บไซต์ จากนั้นเลือกการดำเนินการ > เปิดใช้งานหรือระงับ
    
    ![รายชื่อไซต์ Tableau พร้อมเมนูแบบดรอปดาวน์เปิดอยู่ โดยมีการเลือกการดำเนินการ "เปิดใช้งาน..."](/tableau/current/th-th/server-linux/th-th/Img/sites_activate.png)