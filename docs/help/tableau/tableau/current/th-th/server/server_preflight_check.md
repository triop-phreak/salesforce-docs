---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f2af241004371de150578245cf3b290ff2b1145d2b7998f7952d484a65bd424
title: การตรวจสอบก่อนการติดตั้งของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/th-th/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fbb13402be2e08138603b03708b73dbf680414ea873d086bbe331a4dd1bc1b3
description: Run the Tableau Server pre-flight check before upgrades.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตรวจสอบก่อนการติดตั้งของ Tableau Server

เราแนะนำการตรวจสอบก่อนการติดตั้ง (PFC) ใน Tableau Server บน Windows เวอร์ชัน 2020.3.0 ซึ่งจะทำการทดสอบพื้นฐานการกำหนดค่าระบบหลักเพื่อช่วยหลีกเลี่ยงปัญหาที่พบทั่วไปในการติดตั้งและอัปเกรด

- ติดตั้ง—ระหว่างการติดตั้ง Tableau Server บน Windows การตรวจสอบสิทธิ์บนไดเรกทอรีการติดตั้งและไดเรกทอรีข้อมูลจะเสร็จสิ้น หากการตรวจสอบนี้ระบุว่ามีสิทธิ์ไม่เพียงพอสำหรับ Tableau Server ที่จะทำงานได้สำเร็จ การติดตั้งจะดำเนินต่อไป แต่ระบบจะบันทึกข้อผิดพลาดเอาไว้ในบันทึกของตัวควบคุมการดูแลระบบ
- อัปเกรด—ระหว่างการอัปเกรด Tableau Server บน Windows เมื่อคุณเรียกใช้สคริปต์ `upgrade-tsm.cmd` การตรวจสอบสิทธิ์ในไดเรกทอรีการติดตั้งและไดเรกทอรีข้อมูลจะเสร็จสิ้น พร้อมกับตรวจสอบว่าพอร์ตที่จำเป็นสำหรับบริการเฉพาะนั้นพร้อมใช้งาน ระบบจะบันทึกปัญหาที่เกี่ยวกับสิทธิ์ไปที่ `app-upgrade.log` แต่จะไม่ขัดขวางการอัปเกรด ปัญหาขัดแย้งของพอร์ตจะหยุดกระบวนการอัปเกรดก่อนที่จะเริ่มทำงาน คุณจึงสามารถแก้ปัญหาได้ เพราะการหยุดกระบวนการนี้จะเกิดขึ้น_ก่อน_เริ่มเวอร์ชันใหม่ คุณจึงใช้เวอร์ชันที่คุณมีต่อไปได้ในขณะที่คุณตรวจสอบปัญหา จากนั้นให้เรียกใช้สคริปต์ `upgrade-tsm` อีกครั้ง

## คำสั่ง tsm pre-flight check

คำสั่ง tsm ทั้งสองคำสั่งนี้จะช่วยให้คุณตรวจสอบสิทธิ์และพอร์ตต่างๆ ก่อนทำการอัปเกรด และแก้ไขปัญหาได้:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/th-th/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/th-th/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`