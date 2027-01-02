---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 675dbeeec843c62aa68a1af5179a0cbe9f3e49ed62790937826d288b745ff25f
title: การอัปเกรด Tableau Server (Linux)
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/sug_plan.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/sug_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ea70ceb8c5806bd2488f19a49319c804490e120e966d5b12222db6a029e8f2f
description: Plan an in-place upgrade of Tableau Server on Windows.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรด Tableau Server (Linux)

ทำตามแผนภูมิลำดับงานด้านล่างและหัวข้อที่เชื่อมโยงเพื่อดำเนินการอัปเกรด Tableau Server ในตัว

ก่อนที่คุณจะเริ่มการอัปเกรด ตรวจสอบให้แน่ใจว่าคุณได้เตรียมพร้อมอัปเกรดเรียบร้อยแล้ว หากต้องการรายละเอียดเพิ่มเติม โปรดดู [การเตรียมอัปเกรด](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-prepare.htm)

หากคุณกำลังย้าย Tableau Server ไปยังฮาร์ดแวร์ใหม่โดยเป็นส่วนหนึ่งของการอัปเกรด โปรดดู [ย้ายข้อมูลไปยังฮาร์ดแวร์ใหม่](https://help.tableau.com/v0.0/server-linux/th-th/upgrade_migrate.htm)

![แผนผังงานของกระบวนการอัปเกรด Tableau Server](/tableau/next/th-th/server-linux/th-th/Img/upgrade_tsmtotsm.png)

## การสนับสนุนและบริการเพื่อช่วยในการอัปเกรด Tableau Server

การอัปเกรด Tableau Server จำเป็นต้องมีการวางแผนและการทดสอบ โดยทั่วไปการอัปเกรดจะทำในช่วงเวลาที่ผู้ใช้ไม่ได้อยู่บน Tableau Server หากคุณวางแผนอัปเกรดในช่วงสุดสัปดาห์และคาดว่าจะต้องการการสนับสนุนทางเทคนิคของ Tableau โปรดดูข้อมูล[โปรแกรมการสนับสนุนทางเทคนิค](https://www.tableau.com/th-th/support/services)บนเว็บไซต์ Tableau ความพร้อมใช้งานขึ้นอยู่กับระดับของการสนับสนุนที่คุณมี หากคุณต้องการให้ Tableau ช่วยในการวางแผนและอัปเกรดการติดตั้ง Tableau Server ของคุณ โปรดดูรายละเอียดที่หน้า[อัปเกรดเซิร์ฟเวอร์ Tableau Global Service](https://www.tableau.com/th-th/support/consulting/server-upgrade)

## บทความอื่นๆ ในส่วนนี้