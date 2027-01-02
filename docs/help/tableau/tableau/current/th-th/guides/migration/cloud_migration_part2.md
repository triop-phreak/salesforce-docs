---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 259aaa7ba40997b7402015adbef467332fb81cb3516d6f00875e97d7eb3ed262
title: สร้างและกำหนดค่าไซต์ Tableau Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c487659f8dc99518f2b6a945f65bebb2ffbcef3bbd3b2d8873bc6d516bce94c
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างและกำหนดค่าไซต์ Tableau Cloud

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

ขั้นตอนการย้ายข้อมูลที่อธิบายไว้ในคู่มือนี้เริ่มต้นด้วยการทำงานร่วมกับผู้จัดการบัญชีของคุณเพื่อเปลี่ยนใบอนุญาต Tableau จาก Server เป็น Cloud หากคุณต้องการทดสอบ Tableau Cloud ก่อนทำการย้ายข้อมูล คุณสามารถ[ทดลองใช้ Tableau Cloud](https://www.tableau.com/th-th/products/trial) ได้ทุกเมื่อ

## ขั้นตอนที่ 1: ทำงานร่วมกับผู้จัดการบัญชี Tableau เพื่อเปลี่ยนการให้สิทธิ์อนุญาต

ขั้นตอนแรกในการย้ายข้อมูลคือการทำงานร่วมกับผู้จัดการบัญชีเพื่อเปลี่ยนการให้สิทธิ์อนุญาตจาก Server เป็น Cloud หลังจากดำเนินการเสร็จสิ้น คุณจะมีเวลา 60 วันในการเข้าถึงผลิตภัณฑ์ทั้งสอง ลูกค้าส่วนใหญ่ที่มีผู้ใช้ไม่เกิน 100 คนจะดำเนินการย้ายข้อมูลให้เสร็จสมบูรณ์ภายในหนึ่งสัปดาห์ ดังนั้นควรมีเวลาเพียงพอในการเข้าถึงผลิตภัณฑ์ทั้งสองเมื่อคุณทำการเปลี่ยนแปลง คุณสามารถทำงานร่วมกับผู้จัดการบัญชีของคุณได้หากต้องการเวลามากกว่านี้

## ขั้นตอนที่ 2: สร้างไซต์ Tableau Cloud เพิ่มเติม

หากคุณได้สร้างหลายไซต์บน Tableau Server คุณอาจต้องการสร้างไซต์เทียบเท่าบน Tableau Cloud โดยใช้ [Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_intro.htm) ในฐานะผู้ดูแลระบบคลาวด์ คุณสามารถ[เพิ่มไซต์](https://help.tableau.com/current/online/th-th/cloud_manager_sites.htm)เพื่อแยกสภาพแวดล้อมเนื้อหา จัดการผู้ใช้และใบอนุญาต และควบคุมสิทธิ์ จำนวนไซต์ Tableau Cloud ที่คุณสามารถสร้างได้ขึ้นอยู่กับ Tableau รุ่นที่คุณซื้อ

หลังจากสร้างไซต์เพิ่มเติมแล้ว ให้ดำเนินการตามขั้นตอนที่เหลือในหัวข้อนี้สำหรับแต่ละไซต์

## ขั้นตอนที่ 3: ระบุวิธีการตรวจสอบสิทธิ์

วิธีการตรวจสอบสิทธิ์เริ่มต้นจะเป็นชื่อผู้ใช้และรหัสผ่าน (TableauID) จำเป็นต้องมีการตรวจสอบสิทธิ์หลายปัจจัยสำหรับผู้ใช้ TableauID เพื่อให้แน่ใจว่าสามารถเข้าถึง Tableau Cloud ได้อย่างปลอดภัย เรายังรองรับตัวเลือกการลงชื่อเพียงครั้งเดียวตามมาตรฐานอุตสาหกรรมมากมายอีกด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู[การตรวจสอบสิทธิ์](https://help.tableau.com/current/online/th-th/security_auth.htm)เพื่อกำหนดวิธีการตรวจสอบสิทธิ์ที่เหมาะสมที่สุดสำหรับองค์กรของคุณ

## ขั้นตอนที่ 4: ทำความคุ้นเคยกับไซต์

สำรวจ[การตั้งค่าไซต์](https://help.tableau.com/current/online/th-th/sites_add.htm)และตรวจสอบให้แน่ใจว่ามีการกำหนดค่าอย่างเหมาะสมสำหรับความต้องการขององค์กร

## ขั้นตอนที่ 5: กำหนดค่าการเชื่อมต่อข้อมูล

วิธีที่ Tableau Cloud เชื่อมต่อกับข้อมูลจะแตกต่างกันไปตามตำแหน่งที่ตั้งในการจัดเก็บข้อมูล แต่ละวิธีอาจต้องมีการเตรียมการที่แตกต่างกันและแสดงไว้ด้านล่าง หากคุณไม่แน่ใจว่าตัวเลือกใดที่เหมาะกับคุณ โปรดติดต่อผู้จัดการบัญชีของคุณ

### ข้อมูลคลาวด์ที่เปิดเผยต่อสาธารณะ

ข้อมูลระบบคลาวด์ที่เปิดเผยต่อสาธารณะ ได้แก่ Google ไดรฟ์, Dropbox, OneDrive และ Snowflake เป็นต้น

หากการเชื่อมต่อเป็นฐานข้อมูล คุณอาจต้องเปิดใช้งาน Tableau Cloud เพื่อทำการค้นหา หากต้องการเปิดใช้งานการเชื่อมต่อ โปรดดู[อนุญาตการเข้าถึงข้อมูลบนระบบคลาวด์ที่เผยแพร่ไปยัง Tableau Cloud](https://help.tableau.com/current/pro/desktop/th-th/publish_tableau_online_ip_authorization.htm)

สำหรับไฟล์ Flat เช่น ไฟล์ Excel และ .csv เราขอแนะนำให้บันทึกไฟล์เหล่านี้ในพื้นที่จัดเก็บบนระบบคลาวด์ เช่น Google ไดรฟ์, Dropbox หรือ OneDrive จากนั้นคุณสามารถเปิดใช้งานการเชื่อมต่อโดยตรงกับข้อมูลจาก Tableau Cloud หากไม่ใช่ตัวเลือก คุณจะต้องกำหนดค่า Tableau Bridge เพื่อรักษาการเชื่อมต่อกับไฟล์ Flat ที่บันทึกไว้ในเครื่อง

### ภายในองค์กร ไฟล์ในเครื่อง หรือข้อมูลคลาวด์ส่วนตัว

ไฟล์ในเครื่อง ข้อมูลคลาวด์ส่วนตัว และข้อมูลในองค์กรอาจเป็นไฟล์ SQL, Server, Oracle หรือ Excel ในเครื่อง เป็นต้น

หากคุณมีข้อกำหนดเกี่ยวกับข้อมูลส่วนตัว คุณจะต้องติดตั้งและกำหนดค่า [Tableau Bridge](https://help.tableau.com/current/online/th-th/to_bridge_install.htm) Tableau Bridge ให้การสื่อสารที่ปลอดภัยระหว่าง Tableau Cloud และข้อมูลเบื้องหลังไฟร์วอลล์ ติดตั้ง Bridge เบื้องหลังไฟร์วอลล์ในคอมพิวเตอร์เครื่องอื่นที่สามารถเข้าถึงข้อมูลของคุณได้ โปรดดู[เกี่ยวกับไคลเอ็นต์ Bridge](https://help.tableau.com/current/online/th-th/to_bridge_client.htm)

ทางเลือก: สำหรับไฟล์ในเครื่อง (Excel, CSV และอื่นๆ) คุณสามารถบันทึกไฟล์เหล่านี้ในพื้นที่จัดเก็บบนระบบคลาวด์ เช่น Google ไดรฟ์, Dropbox, Onebox แทนการใช้ Tableau Bridge

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. [วางแผนการย้ายข้อมูลของคุณ](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm)
2. **คุณอยู่ที่นี่:** สร้างและกำหนดค่าไซต์ Tableau Cloud 00
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. [สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm)
6. [กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)
7. [เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm)
8. [รายการตรวจสอบการย้ายผู้ใช้ปลายทาง](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm)