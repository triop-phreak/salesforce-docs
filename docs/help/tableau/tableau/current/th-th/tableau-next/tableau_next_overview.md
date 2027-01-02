---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6123e56add7ae84e8a8eb95c493d7e29f62507ace3d4c6a160f15764531045ac
title: ภาพรวม Tableau Next
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/th-th/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b16ff7b3d893d051c4738429df69d4b55bdb120b477abeeb26a90de37f785b64
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ภาพรวม Tableau Next

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

Tableau Next เป็นแพลตฟอร์มการวิเคราะห์ที่ยืดหยุ่นและเน้น API เป็นหลัก ซึ่งสร้างขึ้นด้วยเลเยอร์ข้อมูลและความหมายที่เชื่อถือได้ซึ่งรวมเป็นหนึ่งเดียว รวมถึงการผสานรวม Salesforce เข้ากับ Agentforce อยากรู้ไหมว่า Tableau Next เหมาะกับ Tableau อย่างไร โปรดดู[ผลิตภัณฑ์และฟีเจอร์ของ Tableau](https://help.tableau.com/current/tableau-next/th-th/tableau_next_tableau_product_overview.htm)

**เคล็ดลับ:** หากต้องการรายละเอียดเกี่ยวกับ Tableau Next โปรดดู[เอกสารประกอบของ Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) ในศูนย์ช่วยเหลือของ Salesforce

Tableau Next มีโครงสร้างตามแนวคิดของ[พื้นที่ทํางาน](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) โดยเป็นหน่วยขององค์กรสําหรับ[แอสเซท](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5) แอสเซทคือ "ชิ้นส่วน" ที่ใช้ในการวิเคราะห์ โดยเริ่มจากข้อมูล ซึ่งเสริมด้วยความหมาย จากนั้นจึงวิเคราะห์ด้วยการแสดงเป็นภาพและเมตริก แล้วจึงนําเสนอในแดชบอร์ดในขั้นสุดท้าย

ประเภทของแอสเซทและตําแหน่งที่สร้างและตําแหน่งที่อยู่ของแอสเซท:

- **[ข้อมูล](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)**เป็นออบเจ็กต์ Data 360 เสมอ ไม่ว่าจะเป็น DMO, DLO, CIO หรือ CSV ที่จัดเก็บเป็น DLO หากต้องการข้อมูลเพิ่มเติม โปรดดู[คำศัพท์และแนวคิดเกี่ยวกับข้อมูลที่สำคัญ](https://help.tableau.com/current/tableau-next/th-th/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)
- **[แบบจําลองเชิงความหมาย](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)**สามารถสร้างได้ใน Data 360 หรือ Tableau Next โดยสร้างขึ้นด้วย Semantic Model Builder
- **[เมตริก](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)**จะสร้างขึ้นจากแบบจําลองเชิงความหมาย ไม่ว่าจะเป็นใน Data 360 หรือ Tableau Next
- **[การแสดงเป็นภาพ](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** จะสร้างขึ้นใน Tableau Next การแสดงเป็นภาพจะสร้างขึ้นด้วย Visualization Builder
- **[แดชบอร์ด](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** จะสร้างขึ้นใน Tableau Next แดชบอร์ดจะสร้างขึ้นด้วย Dashboard Builder

![](/tableau/current/th-th/tableau-next/th-th/Img/tab_next_data.png)

การวิเคราะห์จะไม่มีประโยชน์จนกว่าจะได้เห็นและดําเนินการ [การแชร์และการฝัง](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5)แอสเซทของ Tableau Next จะดำเนินการในโฟลว์ของงาน รวมถึงใน [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm) ด้วย และด้วยการสนับสนุนของ [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) ในตัว เอเจนต์ที่จะช่วยคุณสร้างหรือใช้การวิเคราะห์จึงอยู่ใกล้แค่ปลายนิ้วสัมผัส

## พื้นที่ทํางานเพื่อจัดระเบียบ สร้าง และแชร์แอสเซทการวิเคราะห์ของคุณ

พื้นที่ทํางานสามารถมีแอสเซทเหล่านี้ได้โดยตรงหรือมีการอ้างอิงไปยังแอสเซท แอสเซทอาจอยู่ในพื้นที่ทํางานของแอสเซทนั้นเอง อยู่ในพื้นที่ทํางานอื่น หรือใน Data 360 ก็ได้ การอ้างอิงไปยังแอสเซทคือลิงก์ไปยังแอสเซทที่อยู่นอกพื้นที่ทํางาน รายการแอสเซทในพื้นที่ทํางานคือรายการของชิ้นส่วนที่เป็นไปได้ที่สามารถใช้ร่วมกันในการวิเคราะห์ได้

![พื้นที่ทํางานที่แสดงแอสเซทประเภทต่างๆ](/tableau/current/th-th/tableau-next/th-th/Img/tableau_next_workspace.png)

ตามกฎทั่วไป ให้สร้างพื้นที่ทํางานใหม่เมื่อใดก็ตามที่คุณทํางานในโปรเจ็กต์แบบแยกกันซึ่งจำเป็นต้องมีคอลเลกชันแอสเซทของตัวเอง หากต้องใช้แอสเซทเดียวกันสําหรับการวิเคราะห์ที่เกี่ยวข้อง ก็สามารถใช้พื้นที่ทํางานเดียวกันได้ ในกรณีที่คําถามในการวิเคราะห์แตกต่างออกไป แม้ว่าแอสเซทเดียวกันบางรายการอาจเกี่ยวข้องกันก็ตาม การสร้างพื้นที่ทํางานแยกจากกันอาจเป็นประโยชน์

แอสเซทต้องอยู่ในพื้นที่ทํางานเดียว ซึ่งสามารถใช้งานได้ในหลายพื้นที่ทํางานโดยการเพิ่มการอ้างอิงไปยังแอสเซทที่มีอยู่ เมื่อมีการเพิ่มแอสเซทเป็นข้อมูลอ้างอิง แอสเซทนั้นจะไม่ถูกคัดลอกไปยังพื้นที่ทํางานอื่น แต่จะถูกบุ๊กมาร์กไว้เพื่อให้เข้าถึงได้ง่าย

## ประเภทของแอสเซทในพื้นที่ทํางาน

**ข้อมูล**อาจอยู่ใน Data 360 หรืออาจเป็นข้อมูลภายนอกและมีการอ้างอิงโดยใช้ออบเจ็กต์ Data 360 ก็ได้ พื้นที่ทํางาน Tableau Next จะเก็บข้อมูลการเชื่อมต่อกับข้อมูลเท่านั้น

- Tableau Next สามารถเชื่อมต่อกับ DMO (ออบเจ็กต์แบบจำลองข้อมูล), DLO (ออบเจ็กต์ดาต้าเลค) และ CIO (ออบเจ็กต์ข้อมูลเชิงลึกที่คํานวณ) ได้จาก Data 360
- ไฟล์ CSV สามารถเชื่อมต่อกับพื้นที่ทํางานของ Tableau Next และข้อมูลที่อัปโหลดและจัดเก็บไว้ใน Data 360 ป็น DLO ได้

หากต้องการเจาะลึกข้อมูลในบริบทของ Tableau และ Tableau Next โปรดดู[คำศัพท์และแนวคิดเกี่ยวกับข้อมูลที่สำคัญ](https://help.tableau.com/current/tableau-next/th-th/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)

**แบบจําลองเชิงความหมาย**จะสร้างเลเยอร์เชิงความหมายและประกอบด้วยแบบจําลองข้อมูล (ระบุ DMO ที่ควรใช้และความเกี่ยวข้องกัน) และคําจํากัดความทางธุรกิจในข้อมูล (ชื่อฟิลด์ การรวบรวม การคํานวณ และอื่นๆ) โดยหลักแล้ว ความหมายจะเพิ่มคำนิยามโดยการให้บริบทกับข้อมูลดิบ แบบจําลองเชิงความหมายสร้างขึ้นโดยใช้ Semantic Model Builder ซึ่งอยู่ใน Tableau Next และ Data 360 เทคโนโลยีที่ขับเคลื่อนแบบจําลองเชิงความหมายคือ Tableau Semantics ซึ่งจะควบคุมการค้นหาที่จําเป็นสําหรับการวิเคราะห์ด้วย

หากต้องการเจาะลึกเกี่ยวกับแบบจําลองเชิงความหมายในบริบทของ Tableau และ Tableau Next โปรดดู[สาระสําคัญของความหมายของข้อมูล](https://help.tableau.com/current/tableau-next/th-th/tableau_next_sf_datacloud_terms.htm#semantics-essentials)

**เมตริก**สร้างขึ้นจากแบบจําลองเชิงความหมายใน Tableau Next หรือ [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) และเป็นวิธีที่คล่องตัวในการติดตามการเปลี่ยนแปลงการวัดผลตามช่วงเวลา โดยสามารถจัดกลุ่มและกรองเมตริกตามมิติข้อมูลที่ต่างกันได้ เมตริกมีรูปแบบที่สอดคล้องกันเพื่อให้ข้อมูลเชิงลึกอย่างรวดเร็วเกี่ยวกับแนวโน้มของข้อมูลที่สําคัญ ซึ่งแตกต่างจากการแสดงเป็นภาพ

**การแสดงเป็นภาพ**คือหน่วยของการวิเคราะห์ การแสดงเป็นภาพเป็นแผนภูมิหรือกราฟเดียวที่สร้างขึ้นด้วย Visualization Builder แบบลากแล้ววาง ตัวอย่างเช่น การแสดงเป็นภาพอาจเป็นแผนภูมิแท่ง กราฟเส้น หรือแผนภาพการกระจาย

**แดชบอร์ด**สามารถมีเมตริกจาก Tableau Next หรือ Data 360 ารแสดงเป็นภาพจาก Tableau Next และวิดเจ็ตเฉพาะแดชบอร์ด เช่น ข้อความ ตัวกรอง และปุ่มต่างๆ แดชบอร์ดยังสามารถดึงการดําเนินการที่ขับเคลื่อนโดยโฟลว์ของ Salesforce ได้ด้วย เนื่องจากคุณสามารถจัดรูปแบบแดชบอร์ดและเพิ่มบริบทได้มากกว่าที่ทําได้ด้วยการแสดงเป็นภาพ การวิเคราะห์ส่วนใหญ่ที่ผู้ใช้ธุรกิจใช้งานจึงควรเป็นแดชบอร์ดแทนที่จะเป็นการแสดงเป็นภาพ

## ใช้งานTableau Next

### เข้าถึงข้อมูลและความหมายของคุณได้ไม่ว่าจะอยู่ที่ใด

เนื่องจาก [Tableau Next และ Tableau](https://help.tableau.com/current/online/th-th/tableau_next_tableau_product_overview.htm) สร้างการผสานรวมที่แข็งแกร่งขึ้นอย่างต่อเนื่อง เราจึงเพิ่มความสามารถในการวิเคราะห์ในตำแหน่งที่คุณต้องการ ไม่ว่าข้อมูลของคุณจะอยู่ที่ใดก็ตาม

เหตุใดคุณจึงต้องเก็บข้อมูลไว้ที่หนึ่ง และต้องการทําการวิเคราะห์ในอีกที่หนึ่ง คุณอาจต้องการทําการวิเคราะห์ในสภาพแวดล้อมที่แตกต่างจากตําแหน่งที่ข้อมูลของคุณอยู่เนื่องจากเหตุผลหลายประการ:

- คุณต้องการทํางานในสภาพแวดล้อมที่คุ้นเคยมากกว่า
- คุณต้องใช้ฟังก์ชันที่มีเฉพาะในแพลตฟอร์มนั้นเท่านั้น
- คุณต้องการทำการวิเคราะห์ว่าผู้บริโภคของคุณอยู่ที่ไหน

### การทำงานร่วมกัน

Tableau Cloud, Tableau Server และ Tableau Desktop มี[ตัวเชื่อมต่อ Tableau Semantics](https://help.tableau.com/current/pro/desktop/th-th/examples_tableau_semantics.htm) สําหรับเข้าถึงและใช้แบบจําลองเชิงความหมายจาก Tableau Semantics

Tableau Next มีความสามารถในการสร้าง[แบบจำลองเชิงความหมายจากแหล่งข้อมูลที่เผยแพร่ (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) ในไซต์ Tableau Cloud

- **หมายเหตุ**: หากต้องการสร้างแบบจำลองเชิงความหมายจากแหล่งข้อมูลที่เผยแพร่ จะต้องมีลิงก์ระหว่างผู้ใช้ Salesforce และผู้ใช้ Tableau Cloud ดูข้อมูลเพิ่มเติมที่[ตั้งค่าความน่าเชื่อถือระหว่าง Salesforce กับ Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) ในความช่วยเหลือของ Salesforce

### Agentforce สำหรับการวิเคราะห์

Agentforce เป็นส่วนสำคัญของ Tableau Next ด้วย [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5) คุณสามารถเปลี่ยนข้อมูลให้เป็นข้อมูลเชิงลึกได้เร็วขึ้นด้วย Data Pro, Concierge และ Inspector

### การตั้งค่า Tableau Next สำหรับผู้ดูแลไซต์

Tableau Next จะผสานรวมกับ Data 360 อย่างลึกซึ้ง การนํานักวิเคราะห์และผู้บริโภคด้านการวิเคราะห์เข้าสู่ Tableau Next นั้น ต้องดําเนินการหลายขั้นตอน ดังนี้

1. ตั้งค่า Data 360 สำหรับ Tableau Next
2. ตั้งค่า Tableau Semantics
3. สร้างผู้ดูแล Tableau Next
4. เปิดใช้งาน Tableau Next
5. กําหนดชุดสิทธิ์การใช้งานใน Tableau Next ให้กับผู้ใช้

หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[ผู้ดูแล: ตั้งค่า Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) ในความช่วยเหลือของ Tableau Next หรือ[คู่มือการติดตั้ง Tableau Next](https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide.htm) ในความช่วยเหลือของ Tableau