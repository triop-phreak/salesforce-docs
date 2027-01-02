---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc6ca002bcc984b492f3279c3011a3778bf1a7eac414ee09996664174fe33ba6
title: ดูละเอียดเกี่ยวกับฟิลด์และชีตในเวิร์กบุ๊ก
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4afbdd0ff539c273561d63e4b58a631db42d1c8dfe98e79ee0b3074be1e4679
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ดูละเอียดเกี่ยวกับฟิลด์และชีตในเวิร์กบุ๊ก

เมื่อคุณต้องการดูรายละเอียดเกี่ยวกับสมาชิกที่ใช้งานในการแสดงเป็นภาพ ให้เลือกเมนู**เวิร์กชีต** จากนั้นคลิก**อธิบายชีต**

คลิก**อธิบาย**ในเมนูบริบทของฟิลด์ในแผง**ข้อมูล**สำหรับรายละเอียดเกี่ยวกับฟิลด์ (เช่น บทบาทข้อมูล ชนิดข้อมูล โดเมน การรวมข้อมูล และสูตรการคำนวณ) จากนั้นคุณสามารถแชร์รายละเอียดเหล่านั้นกับผู้อื่นได้โดยการคัดลอกข้อความสรุป

**หมายเหตุ**: ดูข้อมูลที่เกี่ยวข้องได้ในบล็อกโพสต์เหล่านี้จาก Tableau Visionaries Ryan Sleeper (PlayfairData) and Bridget Cogley (TableauFit): [3 วิธีที่ฟีเจอร์การอธิบายจะสามารถช่วยเหลือคุณในการใช้งาน Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) และ[คำแนะนำเบื้องต้น 10 อย่างเกี่ยวกับ Tableau เมื่อคุณได้รับเวิร์กบุ๊กของผู้อื่น](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/)

## แสดงรายละเอียดของชีต

คลิกเวิร์กชีต > อธิบายชีตขณะดำเนินการแก้ไขการแสดงเป็นภาพเพื่อดูคำอธิบายของเวิร์กบุ๊ก แหล่งข้อมูล ฟิลด์และเลย์เอาต์ของเวิร์กชีตปัจจุบัน การสรุปนี้จะมี “คำอธิบายภาพ” ในบรรทัดแรก แต่จะให้ข้อมูลสรุปที่สำคัญอื่นๆ จากนั้นคุณสามารถคัดลอกและวางข้อมูลนี้ลงในแอปพลิเคชันอื่นๆ ได้

![อธิบายเวิร์กชีตผ่านทางแท็บเวิร์กชีต](/tableau/current/th-th/public/desktop/th-th/Img/describesheet.gif)

**หมายเหตุ:** หากคุณเปิด “เส้นแนวโน้ม” ไว้ กล่องโต้ตอบ “อธิบายชีต” จะมีข้อมูลเกี่ยวกับรูปแบบเส้นแนวโน้มอยู่ด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู [ประเมินความสำคัญของเส้นแนวโน้ม](https://help.tableau.com/current/public/desktop/th-th/trendlines_add.htm#significance) หากคุณเปิด “การพยากรณ์ไว้” กล่องโต้ตอบ “อธิบายชีต” จะมีข้อมูลเกี่ยวกับข้อมูลโดยประมาณอยู่ด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู [คำอธิบายการพยากรณ์](https://help.tableau.com/current/public/desktop/th-th/forecast_describe.htm)

## แสดงฟิลด์ของชีต

เมื่อคุณคลิกอธิบายในเมนูบริบทของฟิลด์ในแผงข้อมูล คุณจะสามารถดูคำอธิบายของเวิร์กบุ๊ก แหล่งข้อมูล ฟิลด์และเลย์เอาต์ของเวิร์กชีตปัจจุบันได้ การสรุปนี้จะมี “คำอธิบายภาพ” ในบรรทัดแรก แต่จะให้ข้อมูลสรุปที่สำคัญอื่นๆ จากนั้นคุณสามารถคัดลอกและวางข้อมูลนี้ลงในแอปพลิเคชันอื่นๆ ได้

![อธิบายฟิลด์ในแผงข้อมูล](/tableau/current/th-th/public/desktop/th-th/Img/describefield.gif)

## ค้นหาฟิลด์ในแผงข้อมูล

จากฟิลด์ในมุมมอง คุณสามารถค้นหาฟิลด์เดียวกันในแผงข้อมูลได้อย่างง่ายดาย ซึ่งจะมีประโยชน์เมื่อคุณต้องการใช้งานฟิลด์เฉพาะเจาะจงในรายการฟิลด์จำนวนมาก หรือเมื่อฟิลด์มีชื่อคล้ายกัน

วิธีค้นหาฟิลด์ในแผงข้อมูล

1. คลิกขวาที่ฟิลด์ในมุมมองเพื่อเปิดเมนูดรอปดาวน์
2. เลือก**ค้นหาในแผงข้อมูล**

ฟิลด์ในแผงข้อมูลจะถูกไฮไลต์ เหมือนกับตอนที่คุณคลิกที่ฟิลด์นั้น

![เมนูดรอปดาวน์ของฟิลด์ “ประเภท” และฟิลด์เดียวกันที่ไฮไลต์ในแผงข้อมูล](/tableau/current/th-th/public/desktop/th-th/Img/inspectdata_find-in-data-pane.png)