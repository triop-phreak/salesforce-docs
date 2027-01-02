---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f5c8c871f18800485f12a60e3dd52701bf89bc8a23cb5b9c14095c6a531f510
title: อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23701fbc96a16f5fd1d172a6711ab791af42299571ca387f7001dda30b15dc89
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี

ก่อนที่คุณจะอัปเกรด Tableau Server ให้ยืนยันว่าบัญชีที่คุณจะใช้กับการตั้งค่า Tableau Server มีสิทธิ์เข้าถึง `sudo`

หากองค์กรของคุณใช้ที่เก็บข้อมูลประจำตัวภายนอก (LDAP หรือ Active Directory) แนวทางปฏิบัติที่ดีที่สุดคือต้องมีข้อมูลเข้าสู่ระบบหรือไฟล์คีย์แท็บสำหรับบัญชีที่ใช้ผูกกับ LDAP

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - สำรองข้อมูล Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-prepare-backup.htm)