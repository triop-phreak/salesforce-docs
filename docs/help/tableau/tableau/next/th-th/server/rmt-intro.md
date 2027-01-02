---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35c354d60644255dcb4cb77f91d067daf5f727d414a205dc9ccc5c1a2385494a
title: เกี่ยวกับ Resource Monitoring Tool
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43e46f7144cdb199d6bc48b80464be9f284f492d63c54832e05665923eb08a3d
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Resource Monitoring Tool ของ Tableau

เอกสารฉบับนี้มีภาพรวมของ Resource Monitoring Tool ของ Tableau

## Resource Monitoring Tool คืออะไร

Resource Monitoring Tool เป็นเครื่องมือที่คุณสามารถใช้ตรวจสอบสภาพและประสิทธิภาพการทำงานของ Tableau Server ของคุณ โดยจะรวบรวมข้อมูลจาก Tableau Server เพื่อให้ได้ภาพรวมที่สมบูรณ์เกี่ยวกับสภาพของ Tableau Server ด้วยการใช้เครื่องมือนี้ คุณจะสามารถระบุสาเหตุของเวลาโหลดที่ช้า ความล้มเหลวของการแยกข้อมูล และปัญหาวิกฤติอื่นๆ หากต้องการใช้ Resource Monitoring Tool คุณต้องเปิดใช้งาน Advanced Management บนเซิร์ฟเวอร์ของคุณ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Advanced Management โปรดดู[เกี่ยวกับ Tableau Advanced Management ใน Tableau Server](https://help.tableau.com/v0.0/server/th-th/itm_intro.htm)

Resource Monitoring Tool มีส่วนประกอบหลักสองรายการ: เซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) และเอเจนต์

- เซิร์ฟเวอร์ RMT คือที่ที่ข้อมูลจาก Tableau Server จะถูกตรวจเทียบและแสดงผ่านอินเทอร์เฟซเว็บ และเป็นที่ที่คุณสามารถกำหนดค่า ตรวจสอบ และวิเคราะห์สภาพและประสิทธิภาพของ Tableau Server
- เอเจนต์เรียกใช้โหนดแต่ละโหนดในคลัสเตอร์ Tableau ของคุณเพื่อตรวจสอบประสิทธิภาพและกิจกรรม แผนผังต่อไปนี้จะแสดงการโต้ตอบระหว่างโหนด Tableau Server และเซิร์ฟเวอร์ RMT

![แผนภาพที่แสดงโฟลว์ข้อมูลจากเซิร์ฟเวอร์หลักไปยังโหนด](/tableau/next/th-th/server/th-th/Img/rmt-data-flow.png)

## บทความอื่นๆ ในส่วนนี้