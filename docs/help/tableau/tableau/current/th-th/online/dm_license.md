---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f76994bf3647a59fa8a8e523a1d038a99d9d957b921274a929931de2356b1232
title: สิทธิ์อนุญาต Data Management
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/th-th/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9970e4d9a461283ec1705323af703a5e8ced2da3d9485b9cb567cfdca6335159
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สิทธิ์อนุญาต Data Management

**สำคัญ:** ตั้งแต่ 16 กันยายน 2024 เป็นต้นไป Data Management จะไม่พร้อมใช้งานเป็นตัวเลือกเสริมอิสระอีกต่อไป ความสามารถ Data Management จะใช้งานได้เฉพาะในกรณีที่คุณซื้อ Data Management ไว้ก่อนหน้านี้ หรือหากคุณซื้อใบอนุญาตบางรายการ ไม่ว่าจะเป็น Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle (มีให้สำหรับ Tableau Cloud) หรือ Tableau Enterprise หรือ Tableau Server+ (มีให้สำหรับ Tableau Server)

Data Management จะมี Tableau Catalog Tableau Prep Conductor, การเชื่อมต่อแบบเสมือน และนโยบายข้อมูลรวมไว้ด้วยโดยรวมอยู่ในรุ่นต่อไปนี้

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

ติดต่อผู้จัดการบัญชีของคุณ (หรือไปที่หน้า[การกำหนดราคา](https://www.tableau.com/th-th/pricing/teams-orgs)ของ Tableau) สำหรับข้อมูลเพิ่มเติม

## Tableau Prep Conductor

เมื่อคุณซื้อใบอนุญาต Enterprise, Cloud+ หรือ Tableau+ Bundle จะมีการเปิดใช้งาน Prep Conductor บนไซต์ Tableau Cloud โดยอัตโนมัติหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน Tableau Prep Conductor บนเว็บไซต์ Tableau Cloud ของคุณ](https://help.tableau.com/current/online/th-th/prep_conductor_configure_online.htm)

- จำเป็นต้องปิดกั้นทรัพยากรอย่างน้อยหนึ่งรายการเพื่อใช้ Tableau Prep Conductor ใน Tableau Cloudหากต้องการดูเพิ่มเติมเกี่ยวกับการปิดกั้นทรัพยากรโปรดดู [การปิดกั้นทรัพยากร](https://help.tableau.com/current/online/th-th/to_resource_blocks.htm)
- เมื่อ Data Management ทำงานและเปิดใช้งาน คุณสามารถจัดกำหนดการโฟลว์ใน Tableau Server หรือ Tableau Cloud และติดตามโฟลว์ได้
- เมื่อ Data Management ถูกลบออกหรือปิดใช้งาน หรือหากใบอนุญาตของ Data Management หมดอายุ จะส่งผลให้ความสามารถในการจัดกำหนดการโฟลว์ถูกปิดใช้งานไปด้วย
- หากใบอนุญาต Tableau Server หรือ Tableau Cloud ยังคงทำงานอยู่อย่างถูกต้อง คุณจะสามารถดาวน์โหลดโฟลว์ด้วย REST API ของ Tableau Server ได้หากต้องการข้อมูลเพิ่มเติม โปรดดู[วิธีการของโฟลว์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_flow.htm)

## Tableau Catalog

เมื่อคุณซื้อใบอนุญาต Enterprise, Cloud+ หรือ Tableau+ Bundle แล้ว Catalog จะเปิดใช้งานโดยอัตโนมัติหากไซต์ของคุณอัปเกรดมาจาก Standard ผู้ดูแลไซต์ต้องเปิดใช้งาน Catalog หนึ่งครั้งหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน Tableau Catalog](https://help.tableau.com/current/online/th-th/dm_catalog_enable.htm)

เมื่อ Data Management เปิดใช้งานและทำงานอยู่ คุณสามารถใช้ Tableau Catalog เพื่อสำรวจข้อมูล คัดเลือกเนื้อหาข้อมูล สื่อสารเกี่ยวกับคุณภาพของข้อมูล ดำเนินการประเมินผลกระทบ และติดตามความเกี่ยวพันของข้อมูลที่ใช้ได้ในเนื้อหาของ Tableau

เมื่อ Data Management ถูกลบออก ปิดใช้งาน หรือใบอนุญาตหมดอายุ ข้อมูลเฉพาะของ Catalog จะถูกลบ และการเข้าถึง API เมตาดาต้าจะถูกลบออก

## การเชื่อมต่อแบบเสมือนและนโยบายข้อมูล

เมื่อคุณซื้อใบอนุญาต Enterprise, Cloud+ หรือ Tableau+ Bundle การเชื่อมต่อแบบเสมือนและนโยบายข้อมูลจะเปิดใช้งานบนไซต์ Tableau Cloud โดยอัตโนมัติ

- เมื่อ Data Management เปิดใช้งานและทำงานอยู่ คุณสามารถใช้การเชื่อมต่อแบบเสมือนเพื่อสร้างทรัพยากรที่แชร์ได้ซึ่งทำให้มีจุดเข้าถึงข้อมูลศูนย์กลางเกิดขึ้นนอกจากนี้คุณสามารถสร้างนโยบายข้อมูลที่ช่วยให้คุณกรองข้อมูลสำหรับผู้ใช้ด้วยการรักษาความปลอดภัยระดับแถวแบบรวมศูนย์
- เมื่อ Data Management ถูกลบออก ถูกปิดใช้งาน หรือใบอนุญาตหมดอายุ ข้อมูลจะยังคงอยู่ในเซิร์ฟเวอร์แต่ไม่สามารถเข้าถึงได้
- เมื่อ Data Management เปิดใช้งานอีกครั้ง ข้อมูลบนเซิร์ฟเวอร์จะได้รับการกู้คืนและสามารถเข้าถึงได้

## บทความอื่นๆ ในส่วนนี้