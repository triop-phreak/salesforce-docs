---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f455d5c05da74a5b71a3919831783437f7d7ed59b54bbbf2408f03d52da3520e
title: การใช้อินเทอร์เฟซบรรทัดคำสั่งอินเทอร์เฟซบรรทัดคำสั่ง Content Migration Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13646fe6f9643bf30609af635e40ce500cac9e88c5bd3243811be2bf2eb03445
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การใช้อินเทอร์เฟซบรรทัดคำสั่งอินเทอร์เฟซบรรทัดคำสั่ง Content Migration Tool ของ Tableau

Content Migration Tool ของ Tableau จะรวมถึงอินเทอร์เฟซบรรทัดคำสั่ง `tabcmt.cmd` ซึ่งอยู่ในโฟลเดอร์การติดตั้ง โฟลเดอร์การติดตั้งเริ่มต้นคือ `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32-bit Windows) หรือ `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool` (64-bit Windows)

**หมายเหตุ:** ยูทิลิตี้ `tabcmt.cmd` ไม่เหมือนกับโปรแกรมรันคอนโซล Content Migration Tool `tabcmt-runner.exe` โปรแกรมรันคอนโซลเป็นยูทิลิตี้บรรทัดคำสั่งแยกต่างหากที่ใช้สำหรับการเรียกใช้การย้ายข้อมูลจากบรรทัดคำสั่ง หากต้องการข้อมูลเกี่ยวกับโปรแกรมรันคอนโซล Content Migration Tool โปรดดู [การใช้โปรแกรมรันคอนโซลของ Content Migration Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/cmt-deployment_console_runner.htm)

นี่คือคำสั่งที่สามารถใช้กับบรรทัดคำสั่ง `tabcmt` ได้:

- [ย้าย](#migrate)
- [ความช่วยเหลือ](#help)
- [อัปเดต](#update)
- [เวอร์ชัน](#version)

## ย้าย

เปิดไฟล์แผนการย้ายไปยังขั้นตอนการย้ายข้อมูลใน GUI

tabcmt migrate <plan file>

## ความช่วยเหลือ

แสดงวิธีใช้ทั่วไปเกี่ยวกับอินเทอร์เฟซบรรทัดคำสั่งและคำสั่งที่ใช้ได้

### ตัวอย่าง

แสดงคำสั่งทั้งหมดที่มี

tabcmt help

แสดงวิธีใช้และข้อมูลการใช้งานสำหรับคำสั่งเฉพาะ:

tabcmt help <command>

## ใบอนุญาต

เลิกใช้งานในเดือนกรกฎาคม 2022

คำสั่งนี้ใช้ได้กับใบอนุญาตดั้งเดิมเท่านั้น จัดการใบอนุญาตแอปพลิเคชันแบบเดิมสำหรับผู้ใช้ปัจจุบัน

### ตัวอย่าง

แสดงข้อมูลใบอนุญาตปัจจุบัน:

tabcmt license

ลบ/ปิดใช้งานใบอนุญาตปัจจุบัน:

edt license remove

กำหนด/เปิดใช้งานซีเรียลคีย์หรือคีย์ผลิตภัณฑ์แบบออฟไลน์:

tabcmt license <key>

กำหนด/เปิดใช้งานโดยใช้ไฟล์ใบอนุญาต:

tabcmt license <file path> \[--passphrase=<password>\]

## อัปเดต

จัดการตัวเลือกสำหรับการอัปเดตแอปพลิเคชัน

### ตัวอย่าง

แสดงการตั้งค่าการอัปเดตปัจจุบัน

tabcmt update

เปิดหรือปิดการแจ้งเตือนการอัปเดตอัตโนมัติ

tabcmt update --disabled=<true|false>

ตั้งค่า URL เพื่อตรวจหา/ดาวน์โหลดการอัปเดตจาก

tabcmt update --url=<url>

เปิดหรือปิดใช้งานการแสดงการอัปเดตเบต้า ตั้งค่าเป็น "เท็จ" เพื่อแสดงเฉพาะการอัปเดตเวอร์ชันที่เสถียร

tabcmt update --beta=<true|false>

## เวอร์ชัน

แสดงข้อมูลเวอร์ชันแอปพลิเคชันปัจจุบัน

tabcmt version

## ใครสามารถดำเนินการนี้ได้บ้าง

หากต้องการใช้อินเทอร์เฟซบรรทัดคำสั่ง คุณต้องมีรายการทั้งหมดต่อไปนี้

- สิทธิ์ของผู้ดูแลระบบบนเครื่อง Content Migration Tool
- บัญชีผู้ใช้ไซต์ Tableau ที่มีบทบาท Explorer หรือสูงกว่า
- ดูและดาวน์โหลดเวิร์กบุ๊ก/บันทึกสิทธิ์การคัดลอกบนไซต์ต้นทาง
- สิทธิ์การเผยแพร่สำหรับไซต์ปลายทาง