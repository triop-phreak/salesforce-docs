---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b916bacb86e65807e3634d61bcedda6dfecf6171481f92c77c2dc0f1a13cbd0
title: กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 114d54e2630e88a60dbedfff8f13ea506072b0a84900f98a2ea08a481fa0bdcb
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

เมื่อคุณได้เพิ่มแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud แล้ว คุณสามารถเพิ่มผู้ใช้ของคุณได้เลย ก่อนที่เราจะดำเนินการเช่นนั้น สิ่งสำคัญคือต้องเข้าใจว่า Tableau กำหนดให้ใครสามารถเข้าถึงข้อมูลใด Tableau Cloud ให้คุณกำหนดได้ว่าใครสามารถเข้าถึงเนื้อหาและให้คุณจำกัดการเข้าถึงข้อมูลภายในแหล่งข้อมูลได้

เราจะใช้เครื่องมือการเข้าถึงเนื้อหาเพื่อจำกัดผู้ที่มีสิทธิ์เข้าถึงรายการเนื้อหา และเครื่องมือความปลอดภัยระดับแถวเพื่อจำกัดข้อมูลที่ผู้ใช้สามารถเห็นภายในแหล่งข้อมูล

## การเข้าถึงเนื้อหา

โปรเจกต์ โปรเจกต์ที่ซ้อนกัน และรายการเนื้อหาแต่ละรายการล้วนอยู่ภายใต้กฎของสิทธิ์ คุณสามารถดูวิธีใช้กฎเหล่านั้นในสภาพแวดล้อม Tableau Server ของคุณ แล้วสร้างกฎเหล่านั้นใหม่ใน Tableau Cloud โปรดดู[สิทธิ์](https://help.tableau.com/current/online/th-th/permissions.htm)

## ความปลอดภัยระดับแถว

หากคุณมีแหล่งข้อมูลหรือเวิร์กบุ๊กที่มีความปลอดภัยระดับแถว สิทธิ์ของความปลอดภัยระดับแถวและการคำนวณของคุณจะต้องได้รับการอัปเดตสำหรับ Tableau Cloud เนื่องจากชื่อผู้ใช้และชื่อกลุ่มอาจมีการเปลี่ยนแปลงระหว่างการแปลง โปรดดู[จำกัดการเข้าถึงที่ระดับแถวข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_userfilters.htm)และ[สร้างนโยบายข้อมูลสำหรับความปลอดภัยระดับแถว](https://help.tableau.com/current/online/th-th/dm_vconn_create_rlspolicy.htm)

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. [วางแผนการย้ายข้อมูลของคุณ](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm)
2. [สร้างและกำหนดค่าไซต์ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm)
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. [สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm)
6. **คุณอยู่ที่นี่**: กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย
7. [เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm)
8. [รายการตรวจสอบการย้ายผู้ใช้ปลายทาง](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm)