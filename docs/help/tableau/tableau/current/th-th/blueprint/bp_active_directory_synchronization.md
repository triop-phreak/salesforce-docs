---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55d07c965e033115a343ce0eb7d663c6e3b80e7f64bf92c9cd4c39f98e8673a1
title: การกำหนดสิทธิ์แก่ผู้ใช้และการซิงโครไนซ์กลุ่ม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e874c96c793fd2f5130aae39c2e75653a83544e52cbb2960dd96b3cbb0e4046f
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การกำหนดสิทธิ์แก่ผู้ใช้และการซิงโครไนซ์กลุ่ม

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

## Tableau Server

หากคุณใช้การตรวจสอบสิทธิ์ของ Active Directory คุณควรซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดตามกำหนดเวลาปกติ โดยใช้แท็บ "ทั่วไป" ในหน้า "การตั้งค่า" ของเซิร์ฟเวอร์ หากคุณเรียกใช้ Tableau Server บน Linux การสื่อสารกับไดเรกทอรีภายนอกจะได้รับการกำหนดค่าและจัดการโดยร้านค้าที่มีที่เก็บข้อมูลประจำตัว LDAP ในบริบทของการซิงโครไนซ์ผู้ใช้และกลุ่ม Tableau Server ที่กำหนดค่าด้วยร้านค้าที่มีที่เก็บข้อมูลประจำตัว LDAP จะเทียบเท่ากับ Active Directory คุณลักษณะการซิงโครไนซ์ Active Directory ใน Tableau Server ทำงานได้อย่างราบรื่นร่วมกับโซลูชันไดเรกทอรี LDAP ที่ได้รับการกำหนดค่าอย่างเหมาะสม ([Windows](https://help.tableau.com/current/server/th-th/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/groups_globalsync.htm))

## Tableau Cloud

คุณสามารถใช้ตัวให้บริการข้อมูลประจำตัว (IdP) ในการเพิ่มหรือนำผู้ใช้ออกจาก Tableau Cloud รวมทั้งเพิ่มหรือนำสมาชิกออกจากกลุ่มได้โดยอัตโนมัติ การจัดการผู้ใช้ IdP ของ Tableau Cloud ใช้ระบบสำหรับมาตรฐานการจัดการข้อมูลประจำตัวข้ามโดเมน (SCIM) ซึ่งเป็นมาตรฐานเปิดสำหรับการทำให้การแลกเปลี่ยนข้อมูลประจำตัวของผู้ใช้เป็นระบบอัตโนมัติ ปัจจุบัน SCIM รองรับ Okta และ OneLogin IdP หากต้องการข้อมูลเพิ่มเติม โปรดดู[ดำเนินการเตรียมใช้งานผู้ใช้และซิงโครไนซ์กลุ่มโดยอัตโนมัติผ่านผู้ให้บริการระบุตัวตนภายนอก](https://help.tableau.com/current/online/th-th/scim_config_online.htm)