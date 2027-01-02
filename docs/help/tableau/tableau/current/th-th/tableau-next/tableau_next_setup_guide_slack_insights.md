---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85fbde716aab5abbc8f856b058ddf6c64e9fcfc4760bba498fe1ea2b4f95b8eb
title: "ขั้นตอนที่ 5: ตั้งค่าและจัดการ Slack และสรุปข้อมูลเชิงลึกของเมตริก"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94080422447be74b8e16f726ec0f37a147cda1b8fdcab6889f26b7fd4f270b91
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 5: ตั้งค่าและจัดการ Slack และสรุปข้อมูลเชิงลึกของเมตริก

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**ใครจะทำขั้นตอนนี้** ผู้ดูแล Tableau Next, ผู้ดูแล Salesforce, ผู้ดูแล Slack หรือเจ้าขององค์กร Slack

**เกี่ยวกับขั้นตอนนี้:** แม้ว่าจะไม่ใช่ขั้นตอนบังคับ แต่การเชื่อมต่อ Slack และสรุปข้อมูลเชิงลึกของเมตริกจะช่วยให้ผู้ใช้แชร์ลิงก์พร้อมตัวอย่างเมตริก Tableau Next ใน Slack ได้

## เปิดใช้งานการผสานรวม Slack สำหรับ Tableau Next

**เหตุผล:** สำหรับการแชร์แดชบอร์ดและเมตริกผ่าน Slack

**หมายเหตุ:** การเชื่อมต่อ Slack กับ Salesforce กำหนดให้เจ้าของหรือผู้ดูแลองค์กร Slack ต้องประสานงานกับผู้ดูแล Salesforce

วิธีการ

1. [เชื่อมต่อ Slack กับ Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)
    
    1. ใน Slack: ส่งคำขอการเชื่อมต่อ Salesforce ใน Slack
    2. ใน Salesforce: อนุมัติคำขอใน Salesforce
    3. ใน Slack: เปิดใช้งานการเชื่อมต่อใน Slack
2. ใน Tableau Next ให้คลิกการดูแลระบบ แล้วคลิกการตั้งค่า
3. ในหน้าทั่วไป ให้ยืนยันว่าจะทำงานร่วมกับ Slack และ Tableau Next เปิดใช้งานอยู่

เรียนรู้เพิ่มเติม: [เปิดใช้งานการผสานรวม Slack สำหรับ Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## เปิดใช้งานสรุปข้อมูลเชิงลึกของเมตริก

**เหตุผล:** สรุปข้อมูลเชิงลึกของเมตริกให้ข้อมูลเชิงลึกแก่ผู้ใช้เกี่ยวกับเมตริก Tableau Next ที่ผู้ใช้ติดตาม

วิธีการ

1. เปิดใช้งานสรุปข้อมูลเชิงลึกของเมตริก
    
    1. ใน Tableau Next ให้คลิกการดูแลระบบ แล้วคลิกการตั้งค่า
    2. ในหน้าทั่วไป ให้เปิดใช้งานสรุปข้อมูลเชิงลึกของเมตริก
2. กำหนดสิทธิ์ของผู้ใช้ในการติดตามเมตริก Tableau Next
    
    1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้ป้อน “ผู้ใช้” และเลือกผู้ใช้
    2. เลือกผู้ใช้
    3. คลิกแก้ไข
    4. เปิดใช้งานสิทธิ์ของผู้ใช้ติดตามเมตริก Tableau Next
    5. คลิกบันทึก

เรียนรู้เพิ่มเติม: [เปิดใช้งานสรุปข้อมูลเชิงลึกของเมตริก](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## เรียบร้อยแล้ว!

ขอแสดงความยินดี! คุณได้เชื่อมต่อ Tableau Next กับ Slack เพื่อให้ผู้ใช้ดูและแชร์เมตริกและสรุปเมตริกในโฟลว์การทำงานได้

_ดำเนินการต่อใน_[ขั้นตอนที่ 6: เชื่อมต่อ แปลง และประสานข้อมูลใน Data Cloud](https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_data_cloud.htm)

## ทรัพยากร

- [เปิดใช้งานสรุปข้อมูลเชิงลึกของเมตริก](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [เปิดใช้งานการผสานรวม Slack สำหรับ Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [เชื่อมต่อ Slack กับ Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)