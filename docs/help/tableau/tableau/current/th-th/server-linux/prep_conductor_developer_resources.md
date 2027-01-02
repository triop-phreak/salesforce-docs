---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95fe45ae43d9319d8ee70dd107ecf7e2de23e6d19040ef3ed8141dd3e3e28e29
title: แหล่งข้อมูลสำหรับนักพัฒนา - REST API
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a60cf9d3c9e782687f0d496b5c302f85301269cddece212b550c12271b676ecf
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แหล่งข้อมูลสำหรับนักพัฒนา - REST API

Tableau Server REST API อาจใช้เพื่อทำให้เป็นอัตโนมัติและรวม Tableau เข้ากับกระบวนการทำงานที่มีอยู่ของคุณ REST API ของ Tableau Server ช่วยให้คุณเข้าถึงการทำงานกับเนื้อหา ผู้ใช้ เว็บไซต์ และลำดับงานทางโปรแกรม จัดการการจัดสรร สิทธิ และการเผยแพร่ใน Tableau Server หรือ Tableau Cloud ผ่าน HTTP REST API มอบการเข้าถึงฟังก์ชันเบื้องหลังแหล่งข้อมูล โครงการ เวิร์กบุ๊ก ผู้ใช้เว็บไซต์ เว็บไซต์ และกระบวนการทำงาน คุณสามารถใช้สิทธิ์เข้าถึงนี้เพื่อสร้างแอปพลิเคชันที่กำหนดเองหรือเขียนสคริปต์การโต้ตอบกับทรัพยากรเซิร์ฟเวอร์ได้

REST API ของ Tableau รองรับฟังก์ชันลำดับงานต่อไปนี้

มีการเพิ่มจุดสิ้นสุดของลำดับงานใหม่เพื่อรองรับในการเผยแพร่ลำดับงาน กำหนดเวลาลำดับงาน และเรียกใช้ลำดับงานตามความต้องการ ตลอดจนการจัดการสิทธิและการดาวน์โหลดลำดับงาน หากต้องการข้อมูลรายการปลายทางของ REST API ใหม่ทั้งหมดสำหรับลำดับงาน โปรดดู[วิธีการของลำดับงาน](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_flow.htm)

นอกจากนี้ [จุดปลายที่มีอยู่](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref.htm)ได้รับการอัปเดตเพื่อรองรับฟังก์ชันลำดับงาน เช่น การสร้างกำหนดการใหม่สำหรับลำดับงาน การสร้างเว็บไซต์ใหม่ การอัปเดตไซต์ที่มีอยู่ และการจัดการสิทธิเริ่มต้น

**หมายเหตุ**: ต้องมีใบอนุญาต Data Management เมื่อใช้ REST API เพื่อเรียกใช้โฟลว์