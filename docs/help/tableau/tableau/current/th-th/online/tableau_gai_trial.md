---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5718e64e2c3750bb69f86edd56176012e11ca60a9883602fd7547294228da29f
title: ทดลองใช้งาน Tableau Agent ใน Pulse
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/th-th/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce5d0781239c174fb2e062bd6c1cf79c5c5c118d95ffdf4417a3baa589fcec42
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ทดลองใช้งาน Tableau Agent ใน Pulse

**หมายเหตุ:** Q&A เวอร์ชันปรับปรุง (Discover) ได้เปลี่ยนชื่อเป็น Tableau Agent ใน Pulseฟังก์ชันการทำงานยังคงเหมือนเดิมมีเพียงชื่อเท่านั้นที่เปลี่ยนแปลงคุณจะเห็นการเปลี่ยนชื่อในรุ่นถัดไป

ลองใช้ AI เป็นการทดลองใช้ 60 วันของฟีเจอร์ Tableau Agent บางรายการสำหรับไซต์ Tableau Cloud ที่มีอยู่Tableau Agent ใน Pulse รวมอยู่ในการทดลองใช้นี้ด้วย Tableau Agent ใน Pulse ผู้ใช้ของคุณจะมีวิธีการสนทนาเพื่อสํารวจกลุ่มเมตริกและรับข้อมูลเชิงลึกในระหว่างการทดลองใช้ จะไม่มีการจํากัดจํานวนคําถามที่ผู้ใช้ของคุณสามารถถามได้หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ใน Pulse โปรดดู[ถามคำถามและค้นพบข้อมูลเชิงลึกใน Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_ask_discover_qa.htm)

นอกเหนือจากการทดลองใช้ Tableau Agent ใน Pulse จําเป็นต้องมีรุ่นใบอนุญาต Tableau+หลังจากสิ้นสุดช่วงทดลองใช้ โปรดติดต่อตัวแทนฝ่ายขายของคุณเพื่อซื้อรุ่นใบอนุญาต Tableau+ และให้สิทธิ์เข้าถึงอย่างต่อเนื่องแก่ผู้ใช้ของคุณ

ลองใช้ AI เป็นวิธีเดียวที่จะทดสอบ Tableau Agent ใน Pulse บนไซต์ Tableau ที่มีอยู่ลองใช้ AI ไม่ได้ให้สิทธิ์เข้าถึงฟีเจอร์ AI ใน Tableau อื่นๆ เช่น Tableau Agent ในการเขียนเว็บ หรือ Tableau Agent ในแดชบอร์ดวิธีเดียวที่จะทดสอบฟีเจอร์ AI เหล่านั้นใน Tableau ได้คือการทดลองใช้งานไซต์ใหม่ของ Tableau Cloudไม่มีวิธีทดสอบฟีเจอร์เหล่านั้นบนไซต์ Tableau ที่มีอยู่หากต้องการข้อมูลเพิ่มเติม โปรดดู [เปิดใช้งาน AI ใน Tableau ด้วยการทดลองใช้งานไซต์ใหม่ของ Tableau Cloud](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm#GenAI_trial)

ฟีเจอร์ AI ใน Tableau เพิ่มเติมสองอย่างสําหรับ Tableau Pulse คือการสรุปข้อมูลเชิงลึกและการจับคู่ความหมายเมื่อถามคําถามฟีเจอร์เหล่านี้มีให้ใช้งานโดยไม่มีรุ่นใบอนุญาต Tableau+ ดังนั้นคุณจึงไม่จําเป็นต้องลองใช้ AI เพื่อเปิดใช้งาน

## AI ใน Tableau ปกป้องข้อมูลของคุณอย่างไร

Tableau Agent ใน Pulse สร้างขึ้นบน Salesforce Einstein Trust Layer ซึ่งช่วยให้ข้อมูลของคุณปลอดภัยนอกจากนี้ Tableau Agent ใน Pulse ยังใช้ Azure OpenAI เพื่อให้แน่ใจว่าข้อมูลมีถิ่นที่อยู่และการปรับขนาดทางภูมิศาสตร์Einstein Trust Layer จะตรวจจับข้อมูลที่ละเอียดอ่อน เช่น ข้อมูลที่ระบุตัวตนของบุคคลได้ (PII) และปิดบังข้อมูล PII นั้นโดยอัตโนมัติก่อนที่จะส่งพรอมต์ไปยังแบบจำลองภาษาขนาดใหญ่ (LLM)ข้อมูลของคุณจะไม่ถูกเก็บรักษาโดยผู้ให้บริการ LLM หรือใช้ในการฝึก LLMหากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับวิธีที่ AI ใน Tableau รักษาความปลอดภัยข้อมูลของคุณ โปรดดู [AI ใน Tableau และการใช้ข้อมูล](https://help.tableau.com/current/tableau/th-th/tableau_gai_data.htm), [AI ใน Tableau และ Trust](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust.htm) และ [AI ใน Tableau และ Einstein Trust Layer](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust_layer.htm)

Einstein Trust Layer จะเก็บรวบรวมข้อมูลพรอมต์และข้อความตอบกลับ รวมถึงข้อมูลข้อเสนอแนะต่างๆข้อมูลนี้จะได้รับการจัดเก็บไว้อย่างปลอดภัยใน Salesforce Data 360 เพื่อวัตถุประสงค์ในการตรวจสอบ แต่จะไม่แชร์กับผู้ให้บริการ LLMหากต้องการเรียนรู้เกี่ยวกับข้อมูลที่ Einstein Trust Layer รวบรวม โปรดดู[เกี่ยวกับข้อมูลการตรวจสอบและข้อเสนอแนะของ Generative AI](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5)

## เริ่มทดลองใช้ Tableau Agent ใน Pulse

ก่อนเริ่มการทดลองใช้ ตรวจสอบว่า Tableau Pulse ได้รับการตั้งค่าบนไซต์ของคุณแล้วหากต้องการเรียนรู้วิธีเปิดใช้งาน Tableau Pulse โปรดดู [ตั้งค่าไซต์ของคุณสำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm)

ไม่มีทางหยุดการทดลองใช้ชั่วคราวได้หลังจากเริ่มต้นแล้วแม้ว่าคุณจะปิด Tableau Agent ใน Pulse แล้วหรือปิด Tableau Pulse ทั้งหมด การทดลองใช้ยังคงทํางานต่อไป

1. ในหน้าต่างนำทางของ Tableau Cloud ให้เลือกการตั้งค่า
2. ภายใต้ AI ใน Tableau >ลองใช้ AI ให้เลือก เริ่มทดลองใช้ฟรีการเริ่มการทดลองใช้จะเปิดใช้งาน Tableau Agent ใน Pulse รวมถึง Tableau Agent ใน Tableau Prep สำหรับไซต์ของคุณหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Agent ใน Tableau Prep โปรดดู[เริ่มใช้งาน Tableau Agent](https://help.tableau.com/current/prep/th-th/prep_einstein.htm#launch-tableau-agent)
3. ที่ด้านบนของหน้าการตั้งค่า ให้เลือกบันทึก

ไม่จําเป็นต้องกําหนดค่าเพิ่มเติมสําหรับการทดลองใช้AI ใน Tableau ขับเคลื่อนโดย Generative AI Einstein ใน Salesforce แต่คุณไม่จําเป็นต้องเชื่อมต่อไซต์ Tableau กับ Salesforce ตลอดระยะเวลาการทดลองใช้การทดลองใช้จะเชื่อมต่อกับองค์กร Salesforce ที่ใช้ร่วมกันโดยอัตโนมัติ ซึ่งเป็นวิธีเดียวกันกับที่ขับเคลื่อนระบบสรุปข้อมูลเชิงลึกของ Tableau Pulse

### ขั้นตอนถัดไปหลังจากสิ้นสุดช่วงทดลองใช้

ผู้ใช้จะสูญเสียการเข้าถึง Tableau Agent ใน Pulse เมื่อการทดลองใช้สิ้นสุดลงหากผู้ใช้โต้ตอบกับข้อมูลสรุปอีเมลเก่าที่มีลิงก์ไปยัง Tableau Agent ใน Pulse ลิงก์เหล่านั้นจะไม่สามารถเปิดใช้งานระบบ Tableau Agent ใน Pulse ได้อีกต่อไปในระหว่างช่วงทดลองใช้ เมื่อ Tableau Agent ใน Pulse ได้ตอบคําถามแล้ว ระบบจะสร้างเมตริกโดยอัตโนมัติและแนะนําให้ผู้ใช้ติดตามเมตริกเหล่านั้นผู้ใช้จะยังคงมีสิทธิ์เข้าถึงเมตริกที่สร้างขึ้นในระหว่างการทดลองใช้อยู่

คุณสามารถซื้อรุ่นใบอนุญาต Tableau+ เพื่อให้ผู้ใช้ของคุณสามารถเข้าถึง Tableau Agent ใน Pulse ได้อย่างต่อเนื่องหากคุณซื้อรุ่นใบอนุญาต Tableau+ คุณจะได้รับการจัดสรรด้วยองค์กร Salesforce เฉพาะเพื่อเพิ่มประสิทธิภาพใน Tableau Agent ใน Pulseเมื่อถึงจุดนั้น คุณจะเชื่อมต่อไซต์ Tableau ของคุณกับองค์กร Salesforce โดยเฉพาะหากต้องการข้อมูลเกี่ยวกับการตั้งค่าองค์กร Salesforce ของคุณและการเชื่อมต่อกับ Tableau หลังการทดลองใช้ โปรดดู [กำหนดค่าไซต์ Tableau Cloud สำหรับ AI](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab)

## จํากัดการทดลองใช้เฉพาะกลุ่มผู้ใช้เฉพาะ (ไม่บังคับ)

ตามค่าเริ่มต้น Tableau Agent ใน Pulse จะพร้อมใช้งานสําหรับผู้ใช้ทุกคนในไซต์ของคุณหากคุณต้องการให้ผู้ใช้เพียงบางส่วนเท่านั้นที่สามารถทดสอบ Tableau Agent ใน Pulse ได้ ให้จํากัดการเข้าถึงเฉพาะกลุ่มผู้ใช้เฉพาะ

1. ในหน้าต่างนำทางของ Tableau Cloud ให้เลือกการตั้งค่า
2. ภายใต้หัวข้อ AI ใน Tableau > การตั้งค่า AI แยกตามฟีเจอร์ ให้เลือกเมนูการดำเนินการ (...) สำหรับ Tableau Agent ใน Pulse: ค้นพบข้อมูลเชิงลึกยิ่งขึ้นด้วยการวิเคราะห์แบบสนทนา
3. เลือกการเข้าถึงของผู้ใช้
4. เลือกกลุ่มผู้ใช้ที่จะจํากัดสิทธิ์เข้าถึง จากนั้นเลือก นําไปใช้
5. ที่ด้านบนของหน้าการตั้งค่า ให้เลือกบันทึก

## เตรียมความพร้อมให้ผู้ใช้ของคุณ

เพื่อให้ผู้ใช้ของคุณได้รับประโยชน์สูงสุดจาก Tableau Agent ใน Pulse ตรวจสอบให้แน่ใจว่าพวกเขากําลังติดตามเมตริกที่สามารถสํารวจได้ และช่วยให้พวกเขาเข้าใจประเภทของคําถามที่สามารถถามได้

- หากต้องการข้อมูลเกี่ยวกับการสร้างนิยามเมตริกและตัวเมตริก โปรดดูหัวข้อ [สร้างเมตริกด้วย Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_create_metrics.htm)
- หากต้องการข้อมูลเกี่ยวกับการเพิ่มผู้ติดตามลงในเมตริก โปรดดู [จัดการผู้ติดตาม](https://help.tableau.com/current/online/th-th/pulse_create_metrics.htm#Manage)
- หากต้องการข้อมูลเกี่ยวกับการเข้าถึง Tableau Agent ใน Pulse โปรดดู [สำรวจกลุ่มเมตริกด้วย Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/pulse_ask_discover_qa.htm#Explore)
- หากต้องการข้อมูลเกี่ยวกับประเภทของคำถามที่ Tableau Agent ใน Pulse สามารถตอบได้ โปรดดู [ตัวอย่างคำถามสำหรับ Tableau Agent ใน Pulse](https://help.tableau.com/current/online/th-th/pulse_ask_discover_qa.htm#example-questions)