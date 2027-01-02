---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f5635e1c4fe2d9757a79c6a8aa4c7853e5a31cf92f263e8beeb15dc984df287
title: Google Analytics 4
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 402e3aee92235d8fbfe8ac71f3dce23eae5ce9fb979551e1f61473f021af90f7
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Google Analytics 4

**หมายเหตุ:** Tableau ปฏิบัติตาม[นโยบายข้อมูลผู้ใช้บริการ API ของ Google](https://developers.google.com/terms/api-services-user-data-policy) และข้อกำหนดการใช้งานที่จำกัดเมื่อใช้หรือโอนข้อมูลจาก Google API ไปยังแอปอื่นๆ

บทความนี้อธิบายวิธีการเชื่อมต่อ Tableau กับ Google Analytics 4 และตั้งค่าแหล่งข้อมูล

## ก่อนที่คุณจะเริ่มต้น

ก่อนที่คุณจะเริ่มต้น ให้รวบรวมข้อมูลการเชื่อมต่อนี้

- ที่อยู่อีเมลและรหัสผ่านของ Google Analytics

## คำแนะนำ

### ตั้งค่าไคลเอ็นต์ OAuth ที่กำหนดเองเพื่อใช้นโยบายด้าน IT ของบริษัท

คุณสามารถควบคุมการกำหนดค่า OAuth ได้อย่างสมบูรณ์ตามนโยบายด้าน IT ของคุณเองที่มีไคลเอ็นต์ OAuth แบบกำหนดเอง ตัวเลือกในการใช้ไคลเอ็นต์ OAuth ของคุณเองช่วยให้คุณไม่ต้องเชื่อมโยงกับรอบการเผยแพร่ของ Tableau และกำหนดการหมุนเวียนไคลเอ็นต์ OAuth ของ Tableau หากต้องการข้อมูลเกี่ยวกับวิธีกำหนดค่าไคลเอ็นต์ OAuth ของคุณเอง โปรดดู[กำหนดค่า OAuth ที่กำหนดเองสำหรับไซต์](https://help.tableau.com/current/server/th-th/config_oauth_google.htm#custom)

## ทำการเชื่อมต่อและตั้งค่าแหล่งข้อมูล

1. เริ่มต้น Tableau และภายใต้**เชื่อมต่อ** เลือก **Google Analytics 4** จากรายการ**ตัวเชื่อมต่อเพิ่มเติม**
2. เลือก**ติดตั้งและรีสตาร์ท Tableau** เพื่อติดตั้งตัวเชื่อมต่อ
3. หลังจากรีสตาร์ท Tableau ภายใต้**เชื่อมต่อ** เลือก **Google Analytics 4** จากรายการตัวเชื่อมต่อที่ติดตั้ง
4. เข้าสู่ระบบด้วยที่อยู่อีเมลและรหัสผ่าน Google ของคุณ
5. ทำเครื่องหมายที่ช่องสิทธิ์เพื่ออนุญาตให้ Tableau ดูและดาวน์โหลดข้อมูล Google Analytics ของคุณ
6. ทำตามขั้นตอนในหน้าต่างของกล่องโต้ตอบ Google Analytics 4 เพื่อดำเนินการเชื่อมต่อให้เสร็จสิ้น

1. เลือก**บัญชี**และ**พร็อพเพอร์ตี้**
2. ใน**ช่วงวันที่** เลือกช่วงวันที่เริ่มต้นหรือวันที่เฉพาะ

ช่วงวันที่สามารถเป็นวันที่เริ่มต้นและวันที่สิ้นสุดแบบคงที่ เทียบกับวันที่เริ่มต้นแบบคงที่หรือวันที่สัมพัทธ์กับวันที่รีเฟรช (นั่นคือวันที่ปัจจุบันที่สร้างหรือรีเฟรชการเชื่อมต่อ)

4. เพิ่มมิติข้อมูลและเมตริก (การวัดผล)
    
    **หมายเหตุ:** มิติข้อมูลและการวัดผลบางรายการไม่สามารถใช้ร่วมกันได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [คู่มืออ้างอิงมิติข้อมูลและเมตริก](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) ในเว็บไซต์นักพัฒนาของ Google
5. ตรวจสอบแอตทริบิวต์การเชื่อมต่อของคุณและเลือก**เชื่อมต่อ**

1. (ไม่บังคับ) ในหน้า**แหล่งข้อมูล** เลือกชื่อแหล่งข้อมูลเริ่มต้นที่ด้านบนของหน้า แล้วป้อนชื่อแหล่งข้อมูลที่ไม่ซ้ำกันสำหรับใช้ใน Tableau
    
    ตัวอย่างเช่น ใช้แบบแผนการตั้งชื่อแหล่งข้อมูลที่ช่วยให้ผู้ใช้รายอื่นๆ ของแหล่งข้อมูลทราบแหล่งข้อมูลที่จะเชื่อมต่อได้
2. เลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์ หลังจากที่คุณเลือกแท็บชีตแล้ว Tableau จะนำเข้าข้อมูลโดยการสร้างการแยกข้อมูล

**หมายเหตุ:** Tableau รองรับเฉพาะการแยกข้อมูลสำหรับ Google Analytics 4 คุณสามารถอัปเดตข้อมูลได้โดยการรีเฟรชการแยกข้อมูล หากต้องการข้อมูลเพิ่มเติม โปรดดู[แยกข้อมูลของคุณ](https://help.tableau.com/current/pro/desktop/th-th/extracting_data.htm)

## แก้ไขปัญหา Google Analytics 4

### ประเภทรายงาน

ตัวเชื่อมต่อ Google Analytics 4 ใช้ความสามารถในการรายงานหลักพื้นฐานของ Google Analytics Data API ขณะนี้ยังไม่รองรับรายงานกลุ่มประชากรตามรุ่น, Pivot, เรียลไทม์ และ Funnel

## โควต้า

การใช้ตัวเชื่อมต่อ Google Analytics 4 ขึ้นอยู่กับโควต้า API ข้อมูล Google Analytics ในหมวดหมู่โควต้าหลัก สามารถดูรายละเอียดเพิ่มเติมได้ใน[คู่มือ API ข้อมูล Google Analytics](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/public/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ

[5 เคล็ดลับเพื่อใช้ประโยชน์จาก Google Analytics ให้มากขึ้น](https://www.tableau.com/th-th/learn/whitepapers/5-tips-get-more-google-analytics) - อ่านเอกสารข้อมูลของ Tableau (ต้องลงทะเบียนหรือเข้าสู่ระบบ)