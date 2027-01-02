---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feeda20add449449568c821f80954d0eee33d6ff462e1392cab24e2846ba5bc2
title: เกี่ยวกับ Content Migration Tool ของ Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/cmt-intro.md
canonical_url: https://help.tableau.com/current/server/th-th/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfb86733ca824d6aa17e47d7f9c6a47230124c61c0b0734c666681e293fd1b87
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Content Migration Tool ของ Tableau

บทความชุดนี้จะแนะนำคุณตลอดการตั้งค่า การใช้งาน และการบำรุงรักษา Content Migration Tool ของ Tableau

**หมายเหตุ**: ไม่แนะนำให้ทำการย้าย Content Migration Tool ของ Tableau จาก Tableau Server ไปยัง Tableau Cloud หากต้องการย้ายจาก Tableau Server ไปยัง Tableau Cloud ให้ใช้[Tableau Migration SDK](https://help.tableau.com/current/api/migration_sdk/th-th/index.html) สำหรับกรณีการใช้งานที่แนะนำของ Content Migration Tool ของ Tableau ดู[Content Migration Tool ของ Tableau กรณีการใช้งาน](https://help.tableau.com/current/server/th-th/cmt-use-cases.htm#cmt-use-cases)

## Content Migration Tool คืออะไร

Content Migration Tool จะให้วิธีง่ายๆ ในการคัดลอกหรือย้ายเนื้อหาระหว่างไซต์ Tableau Server คุณสามารถทำได้ระหว่างไซต์ในการติดตั้ง Tableau Server ครั้งเดียว หรือหากคุณมีการให้สิทธิ์อนุญาตตามผู้ใช้ ระหว่างไซต์ในการติดตั้งแยกต่างหาก (ตัวอย่างเช่น ระหว่างอินสแตนซ์การพัฒนาของ Tableau Server และการติดตั้งที่ใช้งานจริง) อินเทอร์เฟซผู้ใช้ Content Migration Tool จะแจ้งขั้นตอนที่จำเป็นในการสร้าง "แผนการย้าย" ที่คุณสามารถใช้ได้เพียงครั้งเดียวหรือเป็นเทมเพลตสำหรับการย้ายข้อมูลหลายครั้ง

ก่อนย้ายเนื้อหา เราแนะนำให้ตรวจสอบส่วน[การกำกับดูแลเนื้อหา](https://help.tableau.com/current/blueprint/th-th/bp_governance_in_tableau.htm#content-governance-in-tableau)ใน Tableau Blueprint

## ความช่วยเหลือและการสนับสนุน

หากคุณมีปัญหาที่ไม่สามารถแก้ไขได้ด้วยเอกสารนี้ โปรดติดต่อ[ฝ่ายสนับสนุนทางเทคนิคของ Tableau](http://www.tableau.com/th-th/support/request)

## บทความอื่นๆ ในส่วนนี้