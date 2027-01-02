---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4825fc595fa696a28fcdb961c869b24733b971e09b439aa7181882bdcbbee5e
title: ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2ab1d0dd1d9350d96db550b225907afb4f659763d576fbd682896418e10d6ed
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ดูข้อมูลการตรวจสอบข้อมูลด้วยการใช้ไฟล์แหล่งข้อมูล Tableau

Resource Monitoring Tool ของ Tableau มีแผนภูมิในตัวที่คุณสามารถใช้เพื่อตรวจสอบและวิเคราะห์สภาพและประสิทธิภาพของ Tableau Server สามารถดาวน์โหลดข้อมูลที่ Resource Monitoring Tool ของ Tableau ใช้งานได้เป็นไฟล์แหล่งข้อมูล Tableau (.tds) สำหรับการสำรวจภายใน Tableau Desktop คุณสามารถดาวน์โหลดไฟล์ .tds จากเมนู **Admin** โดยใช้อินเทอร์เฟซเว็บ Resource Monitoring Tool วิธีนี้ใช้ได้กับทั้งการกำหนดค่าที่เก็บภายในและภายนอก

![เมนูดรอปดาวน์สำหรับผู้ดูแลบน Tableau Server](/tableau/current/th-th/server/th-th/Img/rmt-tds-menu.png)

ต่อไปนี้คือรายการไฟล์แหล่งข้อมูล Tableau (.tds) ที่คุณสามารถดาวน์โหลดได้

- **งานที่ดำเนินการในพื้นหลัง**: มีข้อมูลเกี่ยวกับงานที่ดำเนินการในพท้นหลังที่กำหนดเวลาไว้ เช่น การรีเฟรชการแยกข้อมูล การสมัครใช้งาน และลำดับงาน
- **การค้นหาข้อมูล**: ข้อมูลเกี่ยวกับการค้นหาทั้งหมดที่ทำโดย Tableau Server
- **คำขอเกตเวย์**: ขอคำ HTTP ที่ทำโดย Tableau Server จะมีรายละเอียดเซสชัน VizQL Server
- **เหตุการณ์**: เหตุการณ์ที่บันทึกโดย Resource Monitoring Tool
- **ประสิทธิภาพของเซิร์ฟเวอร์**: ข้อมูลฮาร์ดแวร์และกระบวนการของ Tableau Server ที่รวบรวมโดย Resource Monitoring Tool
- **เอนทิ Tableau**: ข้อมูลเกี่ยวกับไซต์ โปรเจกต์ เวิร์กบุ๊ก และมุมมองของ Tableau Server ที่รวบรวมโดย Resource Monitoring Tool

## ข้อกำหนด

- การเข้ารหัสที่ใช้คือ SCRAM-SHA-256 ที่รองรับโดย Tableau Desktop 2020.4 และใหม่กว่า

## เปิดใช้งานการเข้าถึงฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool

ไฟล์แหล่งข้อมูลของ Tableau (.tds) มีการเชื่อมต่อกับฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool ก่อนที่คุณจะสามารถเชื่อมต่อกับไฟล์ .tds ที่ดาวน์โหลด คุณจะต้องเปิดใช้สิทธิ์การเข้าถึงให้กับผู้ใช้ `readonly` เพื่อเข้าถึงฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool เมื่อผู้ใช้ `readonly` มีสิทธิ์การเข้าถึง จากนั้นคุณสามารถใช้ชื่อผู้ใช้และรหัสผ่าน `readonly` เพื่อเชื่อมต่อกับฐานข้อมูล PostgresSQL ของ Resource Monitoring Tool จากไฟล์ .tds ใน Tableau Desktop

### Resource Monitoring Tool เวอร์ชัน 2022.3 และใหม่กว่า:

#### Resource Monitoring Tool พร้อมที่เก็บในเครื่อง:

1. บนเครื่องเซิร์ฟเวอร์ RMT ให้เปิดใช้งานฐานข้อมูล PosgreSQL ของ Resource Monitoring Tool สำหรับผู้ใช้ `readonly`:
    
    `rmtadmin data-access ReadOnly`
2. รีสตาร์ทฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool เพื่อให้การเปลี่ยนแปลงการกำหนดค่ามีผล:
    
    `rmtadmin restart --db`
3. ดึงข้อมูลรหัสผ่านสำหรับผู้ใช้ `readonly`
    
    `rmtadmin get db.readOnlyPassword`

#### Resource Monitoring Tool พร้อมที่เก็บภายนอก:

คุณต้องกำหนดค่าอินสแตนซ์ RDS เพื่ออนุญาตการเข้าถึงจาก Tableau Desktop ดึงข้อมูลชื่อผู้ใช้และรหัสผ่านสำหรับฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool และใช้เพื่อดาวน์โหลดไฟล์ .tds หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[เอกสารประกอบบนไซต์ AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html)

### Resource Monitoring Tool เวอร์ชัน 2022.2 และก่อนหน้า:

1. เปิดไฟล์ `postgresql.conf` ในเครื่องมือแก้ไขข้อความ ตามค่าเริ่มต้น ไฟล์อยู่ที่: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
2. อัปเดต `Listen_addresses = 'localhost'` เป็น `Listen_addresses = '*'`
    
    **หมายเหตุ:** คุณต้องลบ “`#`” จากบรรทัดนี้
3. เปิดไฟล์ `pg_hba.conf` ในเครื่องมือแก้ไขข้อความ ไฟล์นี้อยู่ในไดเรกทอรีเดียวกันกับไฟล์ `postresql.conf` ตามค่าเริ่มต้น ไฟล์อยู่ที่: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
4. เพิ่มสิ่งต่อไปนี้ที่ส่วนท้ายของไฟล์ `pg_hba.conf` แล้วบันทึกไฟล์:
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. รีสตาร์ทฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool เพื่อให้การเปลี่ยนแปลงการกำหนดค่ามีผล:
    
    `rmtadmin restart --db`
6. ดึงข้อมูลรหัสผ่านสำหรับผู้ใช้ `readonly`
    
    `rmtadmin get db.readOnlyPassword`

## เชื่อมต่อกับไฟล์ .tds ของ RMT จาก Tableau Desktop

หลังจากเปิดใช้การเข้าถึงฐานข้อมูล PostgreSQL ของ Resource Monitoring Tool สำหรับผู้ใช้ `readonly` จากนั้นคุณสามารถเชื่อมต่อกับไฟล์ .tds ที่ดาวน์โหลดจาก Tableau Desktop ได้

1. ใน Tableau Desktop ให้ไปที่**ไฟล์ > เปิด**และเลือกไฟล์ .tds ที่ดาวน์โหลดจากอินเทอร์เฟซเว็บ Resource Monitoring Tool
    
    **หมายเหตุ**: คุณอาจต้องติดตั้งไดรเวอร์ฐานข้อมูล PostgreSQL คุณสามารถดาวน์โหลดไดรเวอร์ได้จาก [www.tableau.com/th-th/support/drivers](http://www.tableau.com/th-th/support/drivers)
    
    หาก Tableau Desktop ไม่เชื่อมต่อกับฐานข้อมูล Postgres ของ Resource Monitoring Tool โดยอัตโนมัติหลังจากเปิดไฟล์ .tds คุณอาจต้องป้อนชื่อผู้ใช้และรหัสผ่าน `readonly` ในหน้าต่าง “แก้ไขการเชื่อมต่อ” ใน Tableau Desktop

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแล Resource Monitoring Tool หรือผู้ใช้ Resource Monitoring Tool ที่มีบทบาท**ดาวน์โหลดไฟล์ TDS**