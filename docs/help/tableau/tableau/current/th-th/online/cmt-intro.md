---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5655c89ce509694d863e92c71d6047117b0eb8cb9dc534862215a28a2d4398a0
title: เกี่ยวกับ Content Migration Tool ของ Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/cmt-intro.md
canonical_url: https://help.tableau.com/current/online/th-th/cmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f3486db350aced2b155cd6bd2a3e48245d68d78c5efd5bbe8a21fba53652650
description: Introduction to the Content Migration Tool for setting up and maintaining content migrations.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Content Migration Tool ของ Tableau

บทความชุดนี้จะแนะนำคุณตลอดการตั้งค่า การใช้งาน และการบำรุงรักษา Content Migration Tool ของ Tableau

**หมายเหตุ**: ไม่แนะนำให้ทำการย้าย Content Migration Tool ของ Tableau จาก Tableau Server ไปยัง Tableau Cloud หากต้องการย้ายจาก Tableau Server ไปยัง Tableau Cloud ให้ใช้[Tableau Migration SDK](https://help.tableau.com/current/api/migration_sdk/th-th/index.html) สำหรับกรณีการใช้งานที่แนะนำของ Content Migration Tool ของ Tableau ดู[Content Migration Tool ของ Tableau กรณีการใช้งาน](https://help.tableau.com/current/online/th-th/cmt-use-cases.htm#cmt-use-cases)

## Content Migration Tool คืออะไร

Content Migration Tool มอบวิธีง่ายๆ ในการคัดลอกหรือย้ายเนื้อหาระหว่างโปรเจกต์ อินเทอร์เฟซผู้ใช้ Content Migration Tool จะแจ้งขั้นตอนที่จำเป็นในการสร้าง "แผนการย้าย" ที่คุณสามารถใช้ได้เพียงครั้งเดียวหรือเป็นเทมเพลตสำหรับการย้ายข้อมูลหลายครั้ง

**หมายเหตุ:** หากคุณมีการปรับใช้ Tableau Server คุณสามารถย้ายเนื้อหาระหว่างโปรเจกต์ได้ในการติดตั้ง Tableau Server และไซต์ Tableau Cloud การปรับใช้ทั้งสองอย่างต้องมีใบอนุญาต Advanced Management ที่ถูกต้อง

ก่อนย้ายเนื้อหา เราแนะนำให้ตรวจสอบส่วน[การกำกับดูแลเนื้อหา](https://help.tableau.com/current/blueprint/th-th/bp_governance_in_tableau.htm#content-governance-in-tableau)ใน Tableau Blueprint

## ความช่วยเหลือและการสนับสนุน

หากคุณมีปัญหาที่ไม่สามารถแก้ไขได้ด้วยเอกสารนี้ โปรดติดต่อ[ฝ่ายสนับสนุนทางเทคนิคของ Tableau](http://www.tableau.com/th-th/support/request)

## บทความอื่นๆ ในส่วนนี้