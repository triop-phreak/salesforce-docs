---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb0621c7615c00d666a81c0624dea6509f0d32327fd370cd5d7acfcb1277be3e
title: ความพร้อมใช้งานของไซต์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d6afa8d23924d521eef87f74d8e827aa77355c5e80a35290fa33fc2e960d110
description: Activate or suspend a Tableau Server site.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ความพร้อมใช้งานของไซต์

เว็บไซต์อาจถูกระงับหรือล็อกเนื่องจากการนำเข้าเว็บไซต์ล้มเหลว หรือเนื่องจากผู้ดูแลระบบเซิร์ฟเวอร์เลือกที่จะระงับเว็บไซต์เป็นระยะเวลาหนึ่ง

เมื่อเว็บไซต์ถูกระงับ มีเพียงผู้ดูแลระบบเซิร์ฟเวอร์เท่านั้นที่สามารถเปิดใช้งานเว็บไซต์เพื่อให้ใช้งานได้อีกครั้ง

**หมายเหตุ**: หากเว็บไซต์ถูกล็อกและคุณไม่สามารถเข้าถึงหน้าเว็บไซต์ผ่านอินเทอร์เฟซเซิร์ฟเวอร์ได้ ให้ใช้คำสั่ง [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/th-th/cli_sites_tsm.htm#TSMUnlock) เพื่อเปลี่ยนสถานะเป็นใช้งานอยู่

## เพื่อเปิดใช้งานหรือระงับเว็บไซต์

1. ในเมนูเว็บไซต์ คลิกจัดการเว็บไซต์ทั้งหมดแล้วคลิกเว็บไซต์
2. เลือกเว็บไซต์ จากนั้นเลือกการดำเนินการ > เปิดใช้งานหรือระงับ
    
    ![รายชื่อไซต์ Tableau พร้อมเมนูแบบดรอปดาวน์เปิดอยู่ โดยมีการเลือกการดำเนินการ "เปิดใช้งาน..."](/tableau/next/th-th/server-linux/th-th/Img/sites_activate.png)