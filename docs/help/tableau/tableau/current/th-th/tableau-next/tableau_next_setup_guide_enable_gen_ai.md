---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bdc349aaaf4c2b4d9dfce9707274139856a51f783b898c6c100608a77aba1b3
title: "ขั้นตอนที่ 3: เปิดใช้งาน Generative AI"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 400e60800198b5e18d2f16c1e2eb385634181c10baed1ad5e89d54211438a36c
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 3: เปิดใช้งาน Generative AI

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**ใครจะทำขั้นตอนนี้** ผู้ดูแล Salesforce

**เกี่ยวกับขั้นตอนนี้:** แม้ว่าจะไม่จำเป็น แต่ฟีเจอร์ Tableau Next ที่สำคัญหลายอย่างใช้ AI ขั้นตอนนี้เป็นสิ่งที่ควรทำหากคุณวางแผนที่จะใช้เอเจนต์การวิเคราะห์, Data Pro, Concierge, การสร้างแบบจำลองโดยใช้ AI หรือหากคุณวางแผนที่จะบันทึกข้อเสนอแนะและตรวจสอบข้อมูล

**หมายเหตุ:** ขั้นตอนนี้เป็นทางเลือกเสริม แต่แนะนำเป็นอย่างยิ่งสำหรับการทำงานเต็มรูปแบบของ Tableau Next

## ตั้งค่า Einstein Generative AI

**เหตุผล:** เปิดใช้งาน Einstein เพื่อใช้ฟีเจอร์ Generative AI ทั่วทั้ง Salesforce

วิธีการ

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์การตั้งค่า Einstein และเลือกการตั้งค่า Einstein
2. เปิดใช้งานเปิดใช้งาน Einstein

**หมายเหตุ:** หากคุณไม่พบการตั้งค่า Einstein โปรดตรวจสอบให้แน่ใจว่าองค์กรของคุณเป็นไปตามข้อกำหนดเบื้องต้นสำหรับฟีเจอร์ Generative AI ที่คุณวางแผนจะใช้ หากต้องการการสนับสนุนเพิ่มเติม โปรดติดต่อผู้บริหารบัญชี Salesforce (AE) ของคุณ

เรียนรู้เพิ่มเติม: [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## ตั้งค่าเลเยอร์การพิทักษ์ของ Einstein

**เหตุผล:** เลเยอร์การพิทักษ์ของ Einstein บังคับใช้ความเป็นส่วนตัวและการรักษาความปลอดภัยสำหรับฟีเจอร์ AI

วิธีการ

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์ `Einstein`แล้วเลือกเลเยอร์การพิทักษ์ของ Einstein หน้าการตั้งค่าเลเยอร์การพิทักษ์ประกอบด้วยสองแท็บ ได้แก่ แท็บหนึ่งสำหรับการปกปิดข้อมูลจริงใน LLM และอีกแท็บสำหรับความปลอดภัยและการรักษาความปลอดภัยของเนื้อหา
2. การปกปิดข้อมูลจริงเปิดใช้งานอยู่แล้วโดยค่าเริ่มต้น บนแท็บการปกปิดข้อมูลจริง ให้เปิดใช้งานการปกปิดข้อมูลจริงหากปิดอยู่เพื่อให้เลเยอร์การพิทักษ์ของ Einstein ตรวจจับและปกปิดข้อมูลที่ละเอียดอ่อนได้ หากต้องการทำความเข้าใจตัวเลือกต่างๆ ที่มีให้สำหรับการปกปิดข้อมูลจริง ให้ตรวจสอบเนื้อหาที่ด้านบนของหน้า เอนทิตีหรือหมวดหมู่แต่ละรายการสามารถเปิดหรือปิดได้ อาจใช้เวลาสักครู่เพื่อให้การเปลี่ยนแปลงมีผล การปกปิดข้อมูลจริงปิดใช้งานอยู่สำหรับเอเจนต์

## เปิดการเก็บรวบรวมและจัดเก็บข้อมูล Einstein Generative AI

**เหตุผล:** จำเป็นสำหรับการบันทึกข้อเสนอแนะและข้อมูลการตรวจสอบ

วิธีการ

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์ `Einstein Audit` แล้วเลือกการตั้งค่าการแก้ไข การวิเคราะห์ และการตรวจสอบ Einstein
2. ในหน้าการตั้งค่าการแก้ไข การวิเคราะห์ และการตรวจสอบ Einstein ให้เปิดการตรวจสอบและข้อเสนอแนะ
3. เลือก[พื้นที่เก็บข้อมูล](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm)เป้าหมายที่จะจัดเก็บข้อมูลการตรวจสอบและข้อเสนอแนะ
4. หากคุณใช้การเชื่อมต่อ Data Cloud One ร่วมกันเพื่อเชื่อมต่อองค์กรของคุณกับ Data Cloud คุณจะเห็นเฉพาะพื้นที่เก็บข้อมูลที่แชร์กับองค์กรร่วมของคุณเท่านั้น
5. ตรวจสอบว่า[รายงานและแดชบอร์ดที่สร้างไว้ล่วงหน้าได้รับการติดตั้งและพร้อมใช้งาน](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm)แล้ว อาจใช้เวลาสักครู่เพื่อติดตั้งให้เสร็จสิ้น
6. หากคุณต้องการปกป้องการเข้าถึงข้อมูลที่รวบรวมซึ่งมีความละเอียดอ่อน โปรดดู[ใช้สิทธิ์การกำกับดูแลข้อมูลสำหรับออบเจ็กต์การตรวจสอบและข้อเสนอแนะ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5)

คุณสามารถปิดการรวบรวมและจัดเก็บข้อมูลได้ตลอดเวลา เมื่อคุณปิดการรวบรวมและจัดเก็บข้อมูล สตรีมข้อมูลที่เก็บรวบรวมข้อมูลจะหยุดชั่วคราว

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Einstein Generative AI โปรดดู[เปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm)

## เปิดใช้งาน Agentforce

**เหตุผล:** เพื่อเริ่มสร้าง ปรับแต่ง ทดสอบ และเปิดตัวเอเจนต์ AI

วิธีการ

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์ “เอเจนต์” แล้วเลือกเอเจนต์ Agentforce หากคุณไม่เห็นเอเจนต์ในการตั้งค่า ให้ตรวจสอบว่า Einstein Generative AI เปิดใช้งานสำหรับองค์กรของคุณ

1. หากต้องการเปิดใช้งาน Agentforce ให้เปิดใช้งาน Agentforce

## เรียบร้อยแล้ว!

ขอแสดงความยินดี! คุณได้กำหนดขั้นตอนสำหรับการกำหนดค่าฟีเจอร์ AI ใน Tableau Next แล้ว

_ดำเนินการต่อไปยัง_ [ขั้นตอนที่ 4: เปิดใช้งานฟีเจอร์ AI ของ Tableau Next](https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_enable_tua_ai.htm)

## ทรัพยากร

- [เปิดใช้งาน Einstein Generative AI สำหรับ Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [ตั้งค่า Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [ตั้งค่าเลเยอร์การพิทักษ์ของ Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [ตั้งค่าการตรวจสอบและข้อเสนอแนะของ Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [เปิดใช้งาน Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)