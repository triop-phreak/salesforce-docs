---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f7aa2ae2d60984aabbc8f767424ef5699a1d069c94dbcc1430ee86d0d303538
title: การใช้ตัวแทนข้อความของสัปดาห์ในรูปแบบวันที่แบบกำหนดเอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc3c47bf3bb6037506a6f9d0b2e64f10823c388a73d5daf37aa6f1203a852a5d
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# จัดรูปแบบวันที่โดยใช้ ISO-8601 สำหรับสัปดาห์และปี

สำหรับภาษาที่หลากหลายในยุโรป (รายการด้านล่าง) Tableau ช่วยให้คุณสามารถจัดรูปแบบวันที่โดยใช้ ISO-8601 สำหรับสัปดาห์และปี

ขยายเพื่อดูภาษาในยุโรปที่รองรับ ISO-8601 ใน Tableau

da-DK ภาษาเดนมาร์ก (เดนมาร์ก)

se-SE ภาษาซามีเหนือ (สวีเดน)

rm-CH ภาษารูมันช์ (สวิสเซอร์แลนด์)

sms-FI ภาษาซามี-สโคลต์ (ฟินแลนด์)

is-IS ภาษาไอซ์แลนด์ (ไอซ์แลนด์)

de-DE ภาษาเยอรมัน (เยอรมนี)

km-KH ภาษาเขมร (กัมพูชา)

nl-NL ภาษาดัตช์ (เนเธอร์แลนด์)

smj-SE ภาษาซามี-ลูล (สวีเดน)

fi-FI ภาษาฟินแลนด์ (ฟินแลนด์)

nn-NO ภาษานอร์เวย์-นีนอชก์ (นอร์เวย์)

it-IT ภาษาอิตาลี (อิตาลี)

it-CH ภาษาอิตาลี (สวิตเซอร์แลนด์)

nb-NO ภาษานอร์เวย์-บูกโมล (นอร์เวย์)

pl-PL ภาษาโปแลนด์ (โปแลนด์)

sv-SE ภาษาสวีเดน (สวีเดน)

et-EE ภาษาเอสโตเนีย (เอสโตเนีย)

lv-LV ภาษาลัตเวีย (ลัตเวีย)

hsb-DE ภาษาซอร์เบียตอนบน (เยอรมนี)

kl-GL ภาษากรีนแลนด์ (กรีนแลนด์)

mk-MK ภาษามาซิโดเนีย (มาซิโดเนียเหนือ)

fo-FO ภาษาแฟโร (หมู่เกาะแฟโร)

se-NO ภาษาซามีเหนือ (นอร์เวย์)

as-IN ภาษาอัสสัม (อินเดีย)

fy-NL ภาษาฟรีเชีย (เนเธอร์แลนด์)

se-FI ภาษาซามีเหนือ (ฟินแลนด์)

PS-AF ภาษาพาชโต (อัฟกานิสถาน)

prs-AF ภาษาดารี (อัฟกานิสถาน)

de-CH ภาษาเยอรมัน (สวิตเซอร์แลนด์)

sv-FI ภาษาสวีเดน (ฟินแลนด์)

dsb-DE ภาษาซอร์เบียตอนล่าง (เยอรมนี)

de-LU ภาษาเยอรมัน (ลักเซมเบิร์ก)

fr-CH ภาษาฝรั่งเศส (สวิตเซอร์แลนด์)

smj-NO ภาษาซามี-ลูล (นอร์เวย์)

de-LI ภาษาเยอรมัน (ลิกเตนสไตน์)

sma-NO ภาษาซามีใต้ (นอร์เวย์)

sma-SE ภาษาซามีใต้ (สวีเดน)

smn-FI ภาษาซามี-อินารี (ฟินแลนด์)

การนับสัปดาห์และปีในปฏิทิน ISO-8601 แตกต่างจากปฏิทินเกรกอเรียนมาตรฐาน นี่คือรูปแบบของวันที่ 2 มกราคม 2011 ที่จะแสดง:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ระบบปฏิทิน</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>หมายเลขสัปดาห์</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>หมายเลขปี</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปฏิทินเกรกอเรียนมาตรฐาน</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

เมื่อจัดรูปแบบวันที่ สิ่งสำคัญคือต้องตรวจสอบให้แน่ใจว่าตัวเลขเดือน สัปดาห์ และปีทั้งหมดมาจากระบบปฏิทินเดียวกัน มิฉะนั้น วันที่อาจไม่สมเหตุสมผล มี 2 วิธีดังนี้:

- ให้ Tableau คาดเดาว่าระบบปฏิทินใดที่คุณต้องการใช้สำหรับแต่ละตัวแทนข้อความ ตัวอย่างเช่น หากคุณพิมพ์ `mm yyyy` (เดือนตามด้วยปี) Tableau จะใช้ปฏิทินเกรกอเรียนมาตรฐาน ในกรณีนี้ ควรใช้ปีดังกล่าวพร้อมหมายเลขเดือน
- ในสตริงรูปแบบของคุณ ให้ใส่คำอธิบายประกอบหลังตัวแทนข้อความของแต่ละสัปดาห์ (ww) หรือปี (yyyy) เพื่อระบุว่าตัวแทนข้อความควรเป็นประเภทใด:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>คำอธิบายประกอบ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ปฏิทินใช้งาน</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ตัวอย่างสตริงรูปแบบ</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ปฏิทินเกรกอเรียนมาตรฐาน</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

สำคัญ: หากต้องการนับสัปดาห์ตาม ISO-8601 ที่ถูกต้อง ตำแหน่งคอมพิวเตอร์ของคุณต้องเป็นหนึ่งในภาษา [ดังกล่าวข้างต้น](#Expand) และคุณต้องกำหนดวันแรกของสัปดาห์ของแหล่งข้อมูลเป็นวันจันทร์ (สำหรับข้อมูลเกี่ยวกับวิธีการนี้ โปรดูที่ [คุณสมบัติวันที่สำหรับแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/date_properties.htm))

มิฉะนั้น Tableau จะนับสัปดาห์โดยใช้การตั้งค่าวันแรกของสัปดาห์ของแหล่งข้อมูล ซึ่งอาจส่งผลต่อสัปดาห์บางส่วนในช่วงต้นปีและท้ายปี

**หมายเหตุ**: การนับสัปดาห์ตาม ISO อาจไม่เกิดขึ้นหากคุณใช้ปีงบประมาณที่ไม่ได้เริ่มต้นในเดือนมกราคม ไม่ว่าคุณจะเลือกภษาที่ใดก็ตาม

## ตัวอย่างสตริงรูปแบบของวันที่ 31 ธันวาคม 2013

นี่คือตัวอย่างสตริงรูปแบบของวันที่ 31 ธันวาคม 2013 โดยที่ m หมายถึงตัวแทนข้อความของเดือนหรือวันที่ของเดือนนั้นๆ ตัวแทนข้อความเวลา เช่น ชั่วโมง นาที และวินาที ไม่ได้ส่งผลว่าจะเป็นปีตามสัปดาห์หรือตามปี

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>สตริงรูปแบบ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>เอาต์พุตที่จัดรูปแบบ</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (รูปแบบไม่ชัดเจน)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>