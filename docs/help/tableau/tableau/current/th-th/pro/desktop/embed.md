---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6ef96b9d7ae14a7b1ea3ac403532859587f97493f9886f47fc1c47c525171be
title: ฝังมุมมองลงในหน้าเว็บ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62cd0d0a37449152ba115893c2c7679a1aa303ffff66b6561db704ea8977a13c
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฝังมุมมองลงในหน้าเว็บ

> [!TIP]
> 
> โค้ดฝังสำหรับ Tableau Server 2022.3 และใหม่กว่านั้นและ Tableau Cloud ได้เปลี่ยนไปใช้ “การฝัง API v3” แล้ว หัวข้อนี้ประกอบไปด้วยข้อมูลพื้นฐานเกี่ยวกับการเริ่มต้นใช้งานการฝัง หากต้องการคำแนะนำที่ครอบคลุมเกี่ยวกับการฝังมุมมอง Tableau โปรดดูวิธีใช้[การฝัง API ของ Tableau](https://help.tableau.com/current/api/embedding_api/th-th/index.html) หากต้องการข้อมูลเกี่ยวกับการเปลี่ยนจาก “การฝัง API” เวอร์ชันเก่า โปรดดูที่[การย้ายจากการฝัง JSAPI v1 หรือ v2 ไปเป็นการฝัง API v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md)

คุณสามารถฝังมุมมองอินเทอร์แอกทีฟของ Tableau ไว้บนหน้าเว็บ บล็อก หน้า Wiki แอปพลิเคชันเว็บไซต์ และพอร์ทัลอินทราเน็ตได้ มุมมองที่ฝังไว้จะอัปเดตในฐานะการเปลี่ยนแปลงของข้อมูลเบื้องหลังหรือเมื่อเวิร์กบุ๊กได้รับการอัปเดตบน Tableau Server หรือ Tableau Cloud

มุมมองที่ฝังไว้จะเป็นไปตามการให้สิทธิ์อนุญาตและข้อกำจัดของสิทธิที่ Tableau Server และ Tableau Cloud ใช้ หากต้องการดูมุมมอง Tableau ที่ฝังไว้ในหน้าเว็บ บุคคลที่เข้าชมมุมมองจะต้องมีบัญชีบนไซต์ของ Tableau Server ที่ฝังไว้ด้วย หาดต้องการข้อมูลเพิ่มเติม โปรดดู[การเข้าถึงแป้นพิมพ์สำหรับมุมมองแบบฝัง](https://help.tableau.com/current/api/embedding_api/th-th/docs/embedding_api_auth.html)

ข้อยกเว้นสำหรับการจำกัดบัญชีคือหากองค์กรของคุณใช้สิทธิ์การใช้งานที่อิงตามคอร์บน Tableau Server ที่มีบัญชี Guest ซึ่งการทำเช่นนี้ทำให้บุคคลสามารถมองเห็นและมีปฏิสัมพันธ์กับมุมมองของ Tableau ที่ฝังไว้ในหน้าเว็บได้โดยที่ไม่เข้าสู่ระบบเซิร์ฟเวอร์ ติดต่อผู้ดูแลระบบ Tableau เพื่อรับทราบว่าได้เปิดใช้งานผู้ใช้ที่เป็นผู้เยี่ยมชมสำหรับไซต์ Tableau ของคุณ

**หมายเหตุ:** ผู้ดูแลระบบ Tableau สามารถจำกัดไซต์ที่อนุญาตการฝังหรือปิดใช้งานการฝังทั้งหมดได้ หากมุมมองที่ฝังไว้ของคุณไม่โหลด โปรดตรวจสอบกับผู้ดูแลระบบของคุณเพื่อให้แน่ใจว่าไซต์ที่คุณฝังไว้นั้นอยู่ในรายการที่อนุญาตให้มีการฝัง หากต้องการข้อมูลเพิ่มเติม โปรดดู[การตั้งค่าไซต์ Tableau สำหรับการฝัง](https://help.tableau.com/current/api/embedding_api/th-th/docs/embedding_api_site.html)

## คัดลอกโค้ดฝัง

วิธีที่ง่ายที่สุดในการฝังมุมมองคือการคัดลอกโค้ดฝังที่ได้รับจาก Tableau Server หรือ Tableau Cloud คุณสามารถเข้าถึงรหัสนี้ได้จากกล่องโต้ตอบการแชร์ในมุมมอง

1. เปิดมุมมองแล้วคลิกปุ่มแชร์ในแถบเครื่องมือ
    
    ![แถบเครื่องมือของมุมมอง](/tableau/current/th-th/pro/desktop/th-th/Img/shareview_menu.png)
2. คลิก คัดลอกโค้ดฝัง จากนั้นวางโค้ดลงบนหน้าเว็บของคุณ หากต้องการปรับแต่งมุมมองแบบฝัง ให้ใช้ตัวเลือกที่บันทึกไว้ใน[การฝัง API ของ Tableau](https://help.tableau.com/current/api/embedding_api/th-th/index.html)
    
    ![Cope r](/tableau/current/th-th/pro/desktop/th-th/Img/share_embed_code.png)

## ใช้การฝัง API

หากต้องการแก้ไขโค้ดฝังพื้นฐานที่คุณคัดลอกจากกล่องโต้ตอบการแชร์ หรือเพื่อสร้างแอปพลิเคชันฝังแบบกำหนดเอง ให้ใช้[การฝัง API ของ Tableau](https://help.tableau.com/current/api/embedding_api/th-th/index.html) คุณสามารถใช้ API เพื่อเปิดใช้งานการลงชื่อเพียงครั้งเดียว (SSO) สำหรับเนื้อหาแบบฝัง และปรับแต่งและควบคุมการเข้าถึงข้อมูลของผู้ใช้ด้วยแอปที่เชื่อมต่อกับ Tableau, ควบคุมตัวเลือกแถบเครื่องมือ, ใช้ตัวกรอง, ทริกเกอร์การดำเนินการสำหรับเหตุการณ์, เปิดใช้งานการเขียนเว็บแบบฝัง และอื่นๆ