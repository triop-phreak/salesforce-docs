---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1d3d4763f61f68c22e3ef94e62fcc5c2a78db9b283bc21488a6ec444a86a6b7
title: เผยแพร่มุมมองไปยัง Salesforce
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6601813e320e4eafdf5a4e1db817cbdb9fe3d620ff1900e1ad4478d1b3377586
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เผยแพร่มุมมองไปยัง Salesforce

นำมุมมองของคุณจาก Tableau Cloud หรือ Tableau Server ไปยังระบบนิเวศ Salesforce โดยตรงด้วยการเผยแพร่มุมมองไปยังแอป CRM Analytics หรือหน้า Salesforce Lightning

หากต้องการข้อมูลเพิ่มเติม โปรดดู[เผยแพร่เนื้อหา Tableau ไปยัง CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) ในความช่วยเหลือของ Salesforce

## ข้อกำหนดเบื้องต้น

ดูรายการทั้งหมดของ[ข้อกำหนดเบื้องต้น](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5)ในความช่วยเหลือของ Salesforce รวมถึงใบอนุญาตที่จำเป็น การตั้งค่าบัญชี และสิทธิ์

## เผยแพร่มุมมองไปยัง Salesforce

เลือกมุมมองอย่างน้อยหนึ่งรายการ รวมถึงแดชบอร์ด ชีต และเรื่องราว จากนั้นเลือกปลายทางจากรายการของแอป CRM Analytics ที่คุณสามารถเข้าถึงเพื่อแก้ไขหรือจัดการ

1. เลือกมุมมองที่ต้องการเผยแพร่ไปยัง Salesforce

**หมายเหตุ**: คุณสามารถเลือกมุมมองที่จะเผยแพร่ไปยัง Salesforce ได้สูงสุดครั้งละ 25 รายการ

3. สำหรับการดำเนินการ ให้เลือกเผยแพร่ไปยัง Salesforce
4. เลือกข้อมูลเข้าสู่ระบบ Salesforce ที่คุณต้องการใช้สำหรับการเผยแพร่
5. เลือกแอปปลายทางที่ต้องการเผยแพร่ คุณจะเห็นเฉพาะแอปที่คุณสามารถแก้ไขหรือจัดการด้วยผู้ใช้ Salesforce ที่เข้าสู่ระบบ
  
![กล่องโต้ตอบ “เผยแพร่ไปยัง Salesforce” แสดงพร้อมรายการแอปที่คุณเลือกได้](/tableau/next/th-th/server-linux/th-th/Img/publish-to-salesforce-dialog.png)  
9. คลิกเผยแพร่

## ใครสามารถดูมุมมองที่เผยแพร่ใน Salesforce

เมื่อคุณเผยแพร่มุมมองไปยัง Salesforce ทุกคนที่สามารถเข้าถึงแอป CRM Analytics ที่เลือกหรือหน้า Lightning จะเห็นว่ามีเนื้อหาดังกล่าว อย่างไรก็ตาม เฉพาะผู้ที่เข้าสู่ระบบด้วยสิทธิ์ Tableau ที่มีอยู่เท่านั้นจึงจะดูมุมมองได้