---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df945d8c7d845cf22144ad3e2ee3e88a63d810103effd5b7d59bfff2683fa9f3
title: "ขั้นตอนที่ 6: เชื่อมต่อ แปลง และประสานข้อมูลใน Data Cloud"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74b740c401da0543c99210f4a10054c40e4ba3a3d977f0d37e1cc7b45b4cbab9
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 6: เชื่อมต่อ แปลง และประสานข้อมูลใน Data Cloud

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**ใครจะทำขั้นตอนนี้** ผู้ใช้ที่มีสิทธิ์ Data Cloud Architect ตั้งค่าไว้

**เกี่ยวกับขั้นตอนนี้:** Tableau Next อาศัยข้อมูลใน Data Cloud ก่อนที่คุณจะสามารถใช้ฟังก์ชันทั้งหมดใน Tableau Next ได้ คุณต้องมีข้อมูลจึงจะใช้งานได้ อย่างไรก็ตาม คุณไม่จำเป็นต้องดำเนินการตามขั้นตอนเหล่านี้เป็นส่วนหนึ่งของการตั้งค่า

**หมายเหตุ:** Data Cloud เป็นผลิตภัณฑ์ที่ซับซ้อนและทรงพลังในตัวของมันเอง เนื่องจาก Data Cloud และ Tableau Next ไม่สามารถทำงานได้หากไม่มีข้อมูลใน Data Cloud ขั้นตอนทั่วไปในการเพิ่มข้อมูลไปยัง Data Cloud จึงแสดงไว้ ข้อมูลในหน้านี้จัดทำขึ้นในระดับสูงและไม่ได้มีวัตถุประสงค์เพื่อให้เพียงพอสำหรับการนำไปใช้ โปรดดูเอกสารโดยละเอียดเพิ่มเติมสำหรับรายละเอียดและขั้นตอนทั้งหมด

### นำเข้าข้อมูลลงใน Data Cloud

**เหตุผล:** หากต้องการเริ่มต้นใช้งาน Data Cloud คุณจะต้องเชื่อมต่อแหล่งข้อมูล ในระหว่างการนำเข้าข้อมูล ข้อมูลจะถูกนำเข้าสู่ Data Cloud ในรูปแบบเดิมและจัดเก็บไว้ในออบเจ็กต์ดาต้าเลค (DLO)

วิธีการ

1. [วางแผนกลยุทธ์ Data Cloud ของคุณ](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm)
2. [เชื่อมต่อข้อมูล](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)

ดูข้อมูลเพิ่มเติม: [การทำความเข้าใจข้อกำหนดข้อมูลของ Salesforce](https://help.tableau.com/current/online/th-th/tableau_next_sf_datacloud_terms.htm)

### ตั้งค่าออบเจ็กต์แบบจำลองข้อมูล (DMO)

**เหตุผล:** สร้าง ดู และจัดการออบเจ็กต์แบบจำลองข้อมูล (DMO) DMO เป็นพื้นฐานของ Data Cloud ทำความคุ้นเคยกับคำจำกัดความ แนวคิด และทรัพยากรที่เกี่ยวข้องกับ DMO ก่อนที่จะสร้างหรือใช้งาน

วิธีการ

1. [จัดเตรียมและสร้างแบบจำลองข้อมูล](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm)
2. [สร้าง ดู และจัดการ DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm)

## สร้างแบบจำลองเชิงความหมาย

**เหตุผล:**อรรถศาสตร์ของ Tableau เป็นเลเยอร์ Data Cloud ใหม่ที่คุณจะกำหนด กำกับดูแล และค้นหาเมตริกทางธุรกิจทั้งหมดของคุณ อรรถศาสตร์ของ Tableau ทำงานบนแหล่งข้อมูลของ Data Cloud และขับเคลื่อนประสบการณ์การบริโภคทั้งหมดที่มาจากแหล่งข้อมูล Data Cloud ซึ่งใช้กับแหล่งข้อมูลทั้งหมดที่คุณเชื่อมต่อหรือนำเข้าไปยัง Data Cloud และทำหน้าที่เป็นแหล่งข้อมูลจริงเพียงแหล่งเดียวสำหรับเลเยอร์การบริโภคทั้งหมดของคุณ

วิธีการ

1. ใน Data Cloud บนแท็บ Semantic Layer ให้คลิก**แบบจำลองใหม่**
2. เลือก**เริ่มต้นด้วยแบบจำลองใหม่** แล้วคลิก**ถัดไป**
3. เลือกออบเจ็กต์ข้อมูลสำหรับแบบจำลองความหมายของคุณ
4. ยกเลิกการเลือกฟิลด์ใดๆ ที่คุณไม่ต้องการรวมไว้ในแบบจำลองเชิงความหมาย
5. คลิก**ถัดไป** จากนั้นป้อนข้อมูลรุ่น
6. ตั้งชื่อที่สื่อความหมายให้กับแบบจำลองและชื่อ API แล้วป้อนคำอธิบายที่ไม่บังคับ คุณไม่สามารถเปลี่ยนชื่อ API ได้หลังจากสร้างแบบจำลองแล้ว
7. คลิก**สร้าง**
8. หลังจากสร้างแบบจำลองของคุณแล้ว คุณสามารถเพิ่มออบเจ็กต์ข้อมูลและเปลี่ยนคำจำกัดความได้

เรียนรู้เพิ่มเติม: [สร้างแบบจำลองเชิงความหมายใน Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## เปิดใช้งานความพร้อมของเอเจนต์การวิเคราะห์

**เหตุผล:** ไม่บังคับ แต่จำเป็นสำหรับเจ้าหน้าที่อำนวยความสะดวก ดำเนินงานนี้เพื่อตรวจสอบความพร้อมของแบบจำลองของคุณและทำเครื่องหมายว่าแบบจำลองนั้นสมบูรณ์และพร้อมใช้งานโดยเอเจนต์การวิเคราะห์

วิธีการ

1. ใน Data Cloud บนแท็บ Semantic Layer ให้เลือกแบบจำลองเชิงความหมายที่เกี่ยวข้องโดยคลิกที่ชื่อ
2. ใน Semantic Model Builder ให้คลิกไอคอนคลิปบอร์ด ![ไอคอนคลิปบอร์ด](/tableau/current/th-th/tableau-next/th-th/Img/TabNext_Analytics_Agent_Readiness.png) หน้าจอความพร้อมของเอเจนต์การวิเคราะห์จะเปิดขึ้น
3. อ่านแต่ละรายการในรายการตรวจสอบ ขึ้นอยู่กับวิจารณญาณของคุณเอง ให้เลือกช่องสำหรับแต่ละรายการเพื่อยืนยันว่าแบบจำลองเชิงความหมายตรงตามเกณฑ์ที่แนะนำ
4. หลังจากทำเครื่องหมายในช่องทั้งหมดแล้วปุ่ม เปิดใช้งาน จะเปิดใช้งาน
5. Semantic Model Builder จะแสดงเคล็ดลับเครื่องมือที่ระบุว่าเอเจนต์การวิเคราะห์ได้รับอนุญาตให้ตอบคำถามตามแบบจำลองเชิงความหมายนี้

เรียนรู้เพิ่มเติม: [เปิดใช้งานความพร้อมของเอเจนต์การวิเคราะห์](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## เรียบร้อยแล้ว!

ขอแสดงความยินดี! คุณได้นำข้อมูลเข้าสู่ Data Cloud ตั้งค่าออบเจ็กต์แบบจำลองข้อมูล และสร้างแบบจำลองเชิงความหมายเพื่อเพิ่มบริบททางธุรกิจไปยังข้อมูลของคุณ

_ดำเนินการต่อไปยัง_ [ขั้นตอนที่ 7: สร้าง Tableau Next](https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_build.htm)

## ทรัพยากร

- [เชื่อมต่อข้อมูล](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)ใน Data Cloud
- วิดีโอ: [คู่มือการเริ่มต้น Data Cloud ฉบับย่อ](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- จุดเริ่มต้น: [การตั้งค่า Data Cloud สำหรับผู้ดูแลระบบ](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [เริ่มต้นใช้งาน Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [ขีดจำกัดและหลักเกณฑ์ของ Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [นำทางการตั้งค่า](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- เวิร์กชีต: [Data Cloud รายการตรวจสอบและข้อควรพิจารณา](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud: ตัวเชื่อมต่อและการผสานการทำงาน](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (รายการตัวเชื่อมต่อ บริการตัวเชื่อมต่อ การผสานรวม และข้อมูลองค์กรทั้งหมดที่พร้อมใช้งานในระบบ)
- [ตั้งค่าและบำรุงรักษา Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)