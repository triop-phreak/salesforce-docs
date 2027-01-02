---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cdba0fefc298a649db8d3db06a93f73348a81c26d4f88cccd51866d34577651
title: "การแก้ปัญหาการสำรองข้อมูล Tableau Services Manager (TSM) ดังนี้:"
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950f4bc21cf7e4d24511d67bdebabc21ca7619329e8d9e22b1ce37865fa9934e
description: Troubleshoot TSM backup failures on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแก้ปัญหาการสำรองข้อมูล Tableau Services Manager (TSM) ดังนี้:

## การสำรองข้อมูลไม่ทำงานเนื่องจากบริการไม่ทำงาน

เมื่อคุณสำรองข้อมูล Tableau Server หนึ่งในขั้นตอนแรกคือการยืนยันว่าบริการหลักทำงานอยู่หรือบริการเหล่านั้นไม่ทำงาน หากบริการเหล่านี้ไม่ทำงาน:

- ที่เก็บที่ใช้งานอยู่
- ที่เก็บไฟล์
- ตัวควบคุมคลัสเตอร์

ข้อผิดพลาดต่อไปนี้ทำให้ความพยายามใดๆ ในการสำรองข้อมูล Tableau Server ล้มเหลว:

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

หากต้องการสำรองข้อมูล Tableau Server ให้สำเร็จ โปรดตรวจสอบให้แน่ใจว่ากระบวนการเหล่านี้สามารถทำงานได้หรือไม่