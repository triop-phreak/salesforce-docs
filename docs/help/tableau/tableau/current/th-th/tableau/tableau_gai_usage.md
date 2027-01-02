---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e3132722abfea1711cbc523d7ce93cc9de523f72f8304606b7ee26e0bc4bc12
title: การใช้งาน AI ใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/th-th/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: defaf6650888316e452b8e0e4e02e0306de748f31ba4c91d7d759a987c1777a1
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การใช้งาน AI ใน Tableau

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**หมายเหตุ**: ตั้งแต่เดือนตุลาคม 2025 เป็นต้นไป AI ใน Tableau จะไม่ใช้เครดิตคำขอ Einstein สำหรับการใช้งาน AI อีกต่อไป บริการอื่นๆ เช่น บริการ Data 360 ยังคงสามารถใช้เครดิตประเภทอื่นได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[คำถามที่พบบ่อยเกี่ยวกับการอัปเดตการ์ดอัตรา Einstein Request & Flex Credit](https://help.salesforce.com/s/articleView?id=005197697&type=1) และ[ข้อควรพิจารณาในการเรียกเก็บเงินสําหรับการตรวจสอบและข้อเสนอแนะ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)

AI ใน Tableau ขับเคลื่อนโดย Einstein Generative AI หากต้องการใช้ประโยชน์จาก Generative AI ใน Tableau อย่างเต็มที่และเข้าถึงเลเยอร์การพิทักษ์ของ Einstein มีหลายขั้นตอนที่คุณต้องดำเนินการให้เสร็จสิ้นทั้งในองค์กร Salesforce และในไซต์ Tableau Cloud ของคุณ

ระหว่างการตั้งค่าองค์กร Salesforce คุณสามารถเปิดใช้งานการรวบรวมและจัดเก็บข้อมูล Einstein (หรือที่เรียกว่าเส้นทางการตรวจสอบ) เพื่อจัดเก็บข้อมูลการตรวจสอบและข้อเสนอแนะ Einstein Generative AI ของคุณใน Data 360 ฟีเจอร์เสริมนี้ช่วยให้คุณติดตามการใช้งาน Generative AI ในไซต์ Tableau และองค์กร Salesforce ของคุณ หากคุณเปิดฟีเจอร์นี้ ฟีเจอร์จะใช้เครดิต Data 360 ประเภทและจํานวนเครดิตที่ใช้ขึ้นอยู่กับใบอนุญาตที่องค์กรของคุณซื้อ

## เครดิต Data 360

เครดิต Data 360 จะไม่ถูกใช้โดยตรงจากการใช้ฟีเจอร์ AI ใน Tableau แต่เครดิตเหล่านี้ถูกใช้โดยเลเยอร์การพิทักษ์ของ Einstein ซึ่ง AI ใน Tableau สร้างขึ้นจากฟีเจอร์ข้อมูลการตรวจสอบ Generative AI (หรือที่เรียกว่า เส้นทางการตรวจสอบ)

เส้นทางการตรวจสอบช่วยให้ทีมรักษาความปลอดภัยของข้อมูลสามารถตรวจสอบฟีเจอร์เลเยอร์การพิทักษ์ของ Einstein รวมถึงการปกปิดข้อมูลจริงโดยอิงตามรูปแบบและการตรวจจับความผิดพลาดเชิงระบบ ฟีเจอร์นี้จะใช้เครดิต Data 360 (จัดสรรระหว่างการซื้อ AI ใน Tableau) สําหรับการนําเข้า การจัดเก็บ และการประมวลผลข้อมูลการใช้งาน AI

เส้นทางการตรวจสอบจะช่วยรักษาความปลอดภัยและความแม่นยำของการตอบกลับที่ AI สร้างขึ้น โดยจะจัดเก็บพรอมต์และการตอบกลับสําหรับทุกการเรียกใช้ API ของ LLM พร้อมกับข้อมูลการตรวจสอบอื่นๆ เป็นเวลาสูงสุด 30 วันในอินสแตนซ์ Salesforce Data 360 ของคุณ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับประเภทของข้อมูลที่เก็บรวบรวมโดยฟีเจอร์การตรวจสอบและการให้ข้อเสนอแนะของ Generative AI โปรดดู[ข้อมูลการตรวจสอบและการให้ข้อเสนอแนะของ Generative AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) ในความช่วยเหลือของ Salesforce

เครดิต Data Services จะใช้เมื่อเส้นทางการตรวจสอบนําเข้าข้อมูลระหว่างการเรียกใช้ API ของ LLM การเรียกใช้ API ของ LLM หนึ่งครั้งจะนำเข้าข้อมูลเส้นทางการตรวจสอบ 24 แถวลงใน Data 360 และใช้ประเภทการใช้งานไปป์ไลน์ข้อมูลแบบกลุ่ม

**หมายเหตุ**: การใช้เครดิต Data 360 ยังมาจากพูลเครดิตที่ได้รับการจัดสรรอีกด้วย ตัวอย่างเช่น หากคุณสร้างรายงานข้อมูลการตรวจสอบและการให้ข้อเสนอแนะของ Einstein Generative AI ระบบจะใช้ประเภทการใช้งานการค้นหาข้อมูลและใช้เครดิต Data 360 หากคุณมีฟีเจอร์อื่นๆ ของ Salesforce Cloud ที่ใช้เครดิต Data 360 ก็อาจส่งผลต่อเครดิตที่มีอยู่ในพูลของคุณด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู[ประเภทการใช้งานที่เรียกเก็บเงินของ Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) และ[การเข้าถึงรายงานและแดชบอร์ดข้อมูลการตรวจสอบและการให้ข้อเสนอแนะของ Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) ในความช่วยเหลือของ Salesforce

หากต้องการประมาณจํานวนเครดิต Data 360 โปรดดู[ตัวคูณ Data Cloud](https://www.salesforce.com/data/rates/multipliers/) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับประเภทการใช้งานสําหรับการตรวจสอบและการให้ข้อเสนอแนะ โปรดดู[ข้อควรพิจารณาในการเรียกเก็บเงินสําหรับการตรวจสอบและการให้ข้อเสนอแนะ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)ในความช่วยเหลือของ Salesforce

คุณยังสามารถใช้ Tableau เพื่อค้นหา Data 360 และสร้างการแสดงภาพเกี่ยวกับข้อมูลการตรวจสอบและการให้ข้อเสนอแนะของ AI หากต้องการข้อมูลเพิ่มเติม โปรดดู[ดูการใช้เครดิต](https://help.tableau.com/current/tableau/th-th/tableau_gai_usage_view.htm)

## ข้อควรพิจารณาในการเรียกเก็บเงินสําหรับ AI ใน Tableau

**หมายเหตุ**: หากคุณต้องการรายละเอียดเกี่ยวกับการใช้ AI ใน Tableau Next โปรดดู[ข้อควรพิจารณาในการเรียกเก็บเงินสำหรับ Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) ในศูนย์ช่วยเหลือของ Salesforce

AI ใน Tableau ใช้ประเภทการใช้งานดังต่อไปนี้ เพื่อช่วยคุณติดตามการใช้งานของคุณ คุณสามารถใช้ Digital Wallet ซึ่งเป็นเครื่องมือจัดการบัญชีฟรีใน Salesforce Data 360 ที่ให้ข้อมูลการใช้งานแบบเกือบเรียลไทม์สําหรับผลิตภัณฑ์ที่เปิดใช้งาน

คุณสามารถดูจํานวนเครดิต Data 360 ทั้งหมดที่ใช้ไป รวมถึงยอดคงเหลือของคุณ คุณอาจยังคงเห็นยอดคงเหลือสำหรับคำขอ Einstein ใน Digital Wallet ของคุณ อย่างไรก็ตาม คำขอ Einstein จะไม่ถูกใช้โดยฟีเจอร์ AI ใน Tableau อีกต่อไป โดยมีผลตั้งแต่เดือนตุลาคม 2025

Digital Wallet ยังมีแดชบอร์ดที่สร้างไว้ล่วงหน้าซึ่งแสดงจํานวนผู้ใช้ จํานวนคําขอ และรายละเอียดอื่นๆ อีกด้วย คุณยังสามารถเชื่อมต่อกับตาราง Digital Wallet ใน Data 360 จาก Tableau และสร้างการแสดงเป็นภาพสำหรับข้อมูลการใช้งานของคุณได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ดูการใช้เครดิต](https://help.tableau.com/current/tableau/th-th/tableau_gai_usage_view.htm)

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>บัตร Digital Wallet</b></td><td><b>ประเภทการใช้งาน </b></td><td><b>คําอธิบายประเภทการใช้งาน</b></td><td><b>หมายเหตุ</b></td></tr><tr><td>บริการข้อมูล</td><td>ไปป์ไลน์ข้อมูลแบบกลุ่ม</td><td><p>การใช้งานจะคํานวณตามจํานวนแถวที่ประมวลผลข้อมูลแบบกลุ่มโดยสตรีมข้อมูล Data 360 ในตัวเชื่อมต่อทั้งหมด ยกเว้นข้อมูลที่มีโครงสร้างที่นําเข้าผ่านไปป์ไลน์ข้อมูลภายใน</p><p>หากต้องการดูข้อมูลเพิ่มเติม โปรดดู<a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">ข้อควรพิจารณาในการเรียกเก็บเงินสําหรับการตรวจสอบและการให้ข้อเสนอแนะ</a>ในความช่วยเหลือของ Salesforce</p></td><td><p>ข้อมูลการตรวจสอบและการให้ข้อเสนอแนะจะถูกนําเข้ามาในสตรีมข้อมูล Data 360 และการใช้งานจะขึ้นอยู่กับปริมาณข้อมูลที่นําเข้า</p><p>โดยเฉลี่ยแล้ว การส่งไปและกลับจากโมเดลภาษาขนาดใหญ่ (LLM) แต่ละครั้งจะส่งผลให้มีระเบียน 24 รายการถูกนําเข้ามาใน Data 360</p><p>ปริมาณข้อมูลที่นําเข้าเป็นองค์ประกอบหลักในการใช้เครดิตในการใช้งานทั้งสามประเภท</p></td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้