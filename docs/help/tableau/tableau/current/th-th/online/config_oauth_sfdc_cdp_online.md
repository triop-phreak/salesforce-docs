---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 397ca92cf38697cb22e164f62eb17c0d100fa0c130fda923904d5f24b8f5f58e
title: เชื่อมต่อการเขียนเว็บของ Tableau Cloud กับ Salesforce Data Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/th-th/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cde5ad1b1603c2c6f60fc5e52f55c6fd2e0c596a4c7d55869581c6654a3ae3e0
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เชื่อมต่อการเขียนเว็บของ Tableau Cloud กับ Salesforce Data Cloud

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

ตัวเชื่อมต่อ Salesforce Data Cloud เปิดตัวใน Tableau Cloud เดือนตุลาคม 2023 ตัวเชื่อมต่อนี้เชื่อมต่อ Tableau กับ Data Cloud ได้อย่างราบรื่น และพร้อมใช้งานสำหรับ Tableau Desktop, Tableau Cloud, Tableau Server และ Tableau Prep เมื่อเปรียบเทียบกับตัวเชื่อมต่อ CDP รุ่นเก่า ตัวเชื่อมต่อ Salesforce Data Cloud เชื่อมต่อได้ง่ายกว่า แสดงป้ายกำกับออบเจ็กต์แทนชื่อ API และขับเคลื่อนด้วยการค้นหาแบบด่วน

**หมายเหตุ:** Data Cloud เดิมเรียกว่า Customer Data Platform (CDP) ตัวเชื่อมต่อ Customer Data Platform ถูกเลิกใช้งานในเดือนตุลาคม 2023 และไม่สามารถใช้กับการเชื่อมต่อใหม่ใน Tableau Cloud ในเดือนมิถุนายน 2024 และจะถูกลบออกทั้งหมดจาก Tableau Cloud ในเดือนตุลาคม 2024 เป็นต้นไป จะต้องสร้างแอสเซทที่มีอยู่ใหม่ซึ่งใช้ตัวเชื่อมต่อ CDP ด้วยตัวเชื่อมต่อ Salesforce Data Cloud

เชื่อมต่อการเขียนเว็บของ Tableau Cloud กับ Customer Data Platform โดยทำตามขั้นตอนต่อไปนี้

1. จากหน้าสำรวจ ให้เลือกใหม่ จากนั้นเลือกเวิร์กบุ๊ก หรือเลือกที่เมนูข้อมูล จากนั้นเลือกแหล่งข้อมูลใหม่
2. ในหน้าต่างเชื่อมต่อกับข้อมูล ให้เลือกแท็บตัวเชื่อมต่อ
3. เลือก Salesforce Data Cloud
4. เข้าสู่ระบบและอนุญาตให้เข้าถึงเมื่อได้รับแจ้ง
5. เลือกพื้นที่เก็บข้อมูล พื้นที่เก็บข้อมูลแสดงถึงการแยกทางตรรกะของข้อมูลใน Data Cloud ไม่มีพื้นที่เก็บข้อมูลก่อนการเปิดตัว Salesforce ในวันที่ 23 มิถุนายน
6. ใช้ออบเจ็กต์เพื่อกรองตามประเภทของออบเจ็กต์ Data Cloud หรือเลือกออบเจ็กต์ทั้งหมด