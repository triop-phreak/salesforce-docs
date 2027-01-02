---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bf176b353c1dea45af20a6f499bba72c308b06364bdc270232ac921b924047a
title: อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54e4a0744ea14502c4612bdbacbb856a018409bce809e85bfd289bbff4f907a8
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี

ก่อนที่คุณจะอัปเกรด Tableau Server โปรดยืนยันว่าคุณมีรหัสผ่านสำหรับสองบัญชี ดังนี้

- บัญชีที่เป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน: บัญชีที่คุณใช้ในการติดตั้ง Tableau Server จะต้องเป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน
- บัญชีบริการ “เรียกใช้เป็น”: หากองค์กรของคุณใช้ Active Directory เป็นที่เก็บข้อมูลประจำตัว และ/หรือหากคุณกำหนดค่า Tableau Server ให้เชื่อมต่อกับแหล่งข้อมูลใน Active Directory แนวทางปฏิบัติที่ดีที่สุดคือเก็บข้อมูลเข้าสู่ระบบของบัญชีบริการ “เรียกใช้เป็น” ไว้ใกล้มือ เมื่อทำการอัปเกรด

การตั้งค่าเซิร์ฟเวอร์ Tableau จะไม่แก้ไขสิทธิ์ของไดเรกทอรีที่มีระหว่างกระบวนการอัปเกรด แต่เป็นแนวทางปฏิบัติที่ดีที่สุดในการยืนยันการกำหนดค่าสิทธิ์ที่ไม่ใช่ค่าเริ่มต้นก่อนที่คุณจะเรียกใช้การตั้งค่า:

- หากคุณได้ติดตั้ง Tableau Server บนไดรฟ์ที่ไม่ใช่ค่าเริ่มต้น (โดยทั่วไป ค่าเริ่มต้นคือ `C:\Program Files`) ให้ยืนยันว่าสิทธิ์สำหรับบัญชีบริการ “เรียกใช้เป็น” สอดคล้องกับสิทธิ์ที่จำเป็นซึ่งระบุไว้ใน[การติดตั้งไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้น](https://help.tableau.com/current/server/th-th/runas_confirm_read_ex.htm#Installi)
- นอกจากนี้ หากคุณมีสิทธิ์กำหนดขอบเขตบนคอมพิวเตอร์ที่ใช้ Tableau Server ให้ยืนยันว่าสิทธิ์เหล่านั้นสอดคล้องกับสิทธิ์ไดเรกทอรีที่จำเป็นตามที่ระบุไว้ใน[บัญชี Windows และสิทธิ์](https://help.tableau.com/current/server/th-th/security_windows_accounts_perms.htm)

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server/th-th/server-upgrade-prepare-backup.htm)