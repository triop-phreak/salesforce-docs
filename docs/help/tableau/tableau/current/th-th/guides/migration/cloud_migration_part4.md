---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fb10c11f02819ed363b2220309e4d62e475562496baf30c8f398c0a0079d4f0
title: สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f873c1d0c7ca617a90593c9991e0c82fe69ef39ef5b8484d816a17edc640fa20
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

## สร้างกำหนดเวลารีเฟรชใหม่สำหรับแหล่งข้อมูลสำหรับการแยกข้อมูล

- สำหรับแหล่งข้อมูลสำหรับการแยกข้อมูล ให้ไปที่แหล่งข้อมูลที่เผยแพร่หรือแบบฝังใน Tableau Cloud เลือกการรีเฟรชการแยกข้อมูล > การรีเฟรชการแยกข้อมูลใหม่ > เลือกกำหนดเวลาแยกข้อมูล
    
    สำหรับแหล่งข้อมูลที่ต้องใช้ Tableau Bridge ตรวจสอบให้แน่ใจว่าได้กำหนดค่า Bridge สำหรับการเชื่อมต่อก่อนที่จะสร้างการรีเฟรชการแยกข้อมูล โปรดดู[ใช้ Bridge สำหรับข้อมูลคลาวด์ส่วนตัว](https://help.tableau.com/current/online/th-th/to_bridge_vpc.htm)

## สร้างกำหนดการรีเฟรชใหม่สำหรับโฟลว์ของ Tableau Prep

การกำหนดเวลาโฟลว์ใช้งานได้สำหรับลูกค้าการจัดการข้อมูลเท่านั้น

- หากต้องการสร้างกำหนดเวลารีเฟรชใหม่สำหรับโฟลว์ของ Tableau Prep ให้ไปที่โฟลว์ใน Tableau Cloud เลือกทาสก์ที่กำหนดเวลา > ทาสก์ใหม่ > เลือกและกำหนดค่ากำหนดการ ดำเนินการเช่นเดียวกันกับทาสก์ที่เชื่อมโยง หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดเวลาทาสก์ของโฟลว์](https://help.tableau.com/current/online/th-th/prep_conductor_schedule_flow_task.htm)

ไม่รองรับกำหนดการที่กำหนดเองสำหรับโฟลว์ใน Tableau Cloud

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. [วางแผนการย้ายข้อมูลของคุณ](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm)
2. [สร้างและกำหนดค่าไซต์ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm)
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. **คุณอยู่ที่นี่**: สร้างกำหนดเวลารีเฟรชสำหรับ Tableau Cloud อีกครั้ง
6. [กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)
7. [เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm)
8. [รายการตรวจสอบการย้ายผู้ใช้ปลายทาง](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm)