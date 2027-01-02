---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f69883611ff8a40c442307cffd819258548344df2a0f1b4c1a67cc28b308a8
title: เผยแพร่มุมมองไปยัง Salesforce
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/online/th-th/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2133691595c76054cd04319810ec3d9e452de7e4e215ffa0c5e806590868ef1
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
  
![กล่องโต้ตอบ “เผยแพร่ไปยัง Salesforce” แสดงพร้อมรายการแอปที่คุณเลือกได้](/tableau/current/th-th/online/th-th/Img/publish-to-salesforce-dialog.png)  
9. คลิกเผยแพร่

## ใครสามารถดูมุมมองที่เผยแพร่ใน Salesforce

เมื่อคุณเผยแพร่มุมมองไปยัง Salesforce ทุกคนที่สามารถเข้าถึงแอป CRM Analytics ที่เลือกหรือหน้า Lightning จะเห็นว่ามีเนื้อหาดังกล่าว อย่างไรก็ตาม เฉพาะผู้ที่เข้าสู่ระบบด้วยสิทธิ์ Tableau ที่มีอยู่เท่านั้นจึงจะดูมุมมองได้