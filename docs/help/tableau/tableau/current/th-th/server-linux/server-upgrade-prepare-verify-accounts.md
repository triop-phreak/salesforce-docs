---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cad202ab558d97dd3e1ca84ba7068c79655d52c62ef75ecd21c27aed43ab2e8
title: อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b28c9f44142e89b8c7917ccdfe74352713caf5338c28088a288b595cf076da2
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี

ก่อนที่คุณจะอัปเกรด Tableau Server ให้ยืนยันว่าบัญชีที่คุณจะใช้กับการตั้งค่า Tableau Server มีสิทธิ์เข้าถึง `sudo`

หากองค์กรของคุณใช้ที่เก็บข้อมูลประจำตัวภายนอก (LDAP หรือ Active Directory) แนวทางปฏิบัติที่ดีที่สุดคือต้องมีข้อมูลเข้าสู่ระบบหรือไฟล์คีย์แท็บสำหรับบัญชีที่ใช้ผูกกับ LDAP

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-backup.htm)