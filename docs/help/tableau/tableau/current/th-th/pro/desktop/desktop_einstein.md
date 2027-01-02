---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56d244929c4f4903a8aaf50af8ff3281988577e263a0c3e11ddac25308d19d16
title: สร้างมุมมองและสำรวจข้อมูลด้วย Tableau Agent
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 242eb9f9db953358e5356cd6f3697179dd9495da5c3f25cc80c74eb9b2721c55
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างมุมมองและสำรวจข้อมูลด้วย Tableau Agent

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

_รองรับใน Tableau Desktop เวอร์ชัน 2025.1 และใหม่กว่า_

Tableau Agent เป็นฟีเจอร์ Generative AI ที่มีอยู่ใน Tableau Desktop, Tableau Cloud และ Tableau Server (เวอร์ชัน 2025.3 ขึ้นไป) ที่สามารถช่วยให้คุณค้นพบข้อมูลเชิงลึกด้วยความช่วยเหลือของผู้ช่วยแบบสนทนา

คุณสามารถดำเนินการต่อไปนี้ได้ด้วย Tableau Agent

- สำรวจข้อมูลของคุณ
- สร้างการแสดงเป็นภาพ
- สร้างและอธิบายการคำนวณ
- กำหนดการตั้งค่า Tableau Agent ในแดชบอร์ด

เชื่อมต่อกับเวิร์กบุ๊กหรือแหล่งข้อมูล และใช้ภาษาธรรมชาติเพื่อทำการวิเคราะห์การแสดงเป็นภาพใช้ Tableau Agent และ Tableau UI ร่วมกันเพื่อรับข้อมูลเชิงลึกเร็วขึ้นเมื่อใช้ Tableau Agent สำหรับ Tableau คุณไม่ต้องพบกับแคนวาสที่ว่างเปล่าอีกต่อไป

![เวิร์กชีต Tableau Desktop ที่แสดงหน้าจอต้อนรับ Tableau Agent](/tableau/current/th-th/pro/desktop/th-th/Img/tab_gai_desktop_welcome.png "แท็บ")

Tableau Agent สามารถช่วยทาสก์ต่างๆ เช่น

- **เริ่มทำการวิเคราะห์อย่างรวดเร็ว**: Tableau Agent สามารถเสนอคำถามเชิงวิเคราะห์ตามข้อมูลของคุณ
- **สร้างการแสดงเป็นภาพ**: “ผู้กำกับแต่ละคนสร้างหนังแอคชั่นกี่เรื่อง”
- **เลือกประเภทแผนภูมิที่ดีที่สุดสำหรับการวิเคราะห์**: “แสดงการแจกแจงผลการเรียนของนักเรียน”
- **ทำการวิเคราะห์อนุกรมเวลา**: “เดือนใดที่มีจำนวนผู้บริจาคเพิ่มขึ้นมากที่สุดเมื่อเทียบกับเดือนก่อน”
- **สร้างฟิลด์ที่คำนวณ**: “สร้างฟิลด์ที่คำนวณความแตกต่างระหว่างวันที่เปิดและปิดกรณีและปัญหาและปัดเศษเป็นสัปดาห์”
- **อธิบายการคำนวณ**: “อธิบายการคำนวณ “จำนวนวันจัดส่งตามจริง””
- **กรองและจัดเรียงข้อมูล**: “ดูเฉพาะน้ำเค็มแล้วแสดงปลาที่มีตัวเลือกถังที่เล็กที่สุดให้ฉันดู”

## Tableau Agent ในแดชบอร์ด

Tableau Agent ในแดชบอร์ดช่วยให้ผู้ใช้แดชบอร์ดสามารถรับข้อมูลสรุปเกี่ยวกับแดชบอร์ดหรือค้นหาข้อมูลเชิงลึกได้อย่างรวดเร็วทั้งยังสามารถถามคำถามเชิงลึกเกี่ยวกับข้อมูลของตนโดยใช้ภาษาธรรมชาติได้อีกด้วย

**หมายเหตุ**: ตั้งแต่เวอร์ชัน 2026.3 เป็นต้นไป ใน Tableau Desktop คุณสามารถกำหนดการตั้งค่า Tableau Agent ในแดชบอร์ดได้เท่านั้นหากต้องการเข้าถึงความสามารถนี้ คุณจะต้องเชื่อมต่อกับไซต์ Tableau Cloud ที่ Tableau Cloud+ หรือ Tableau+ (หรือไซต์ทดลองใช้ Tableau Cloud) ที่เปิดใช้งาน Tableau Agent ในแดชบอร์ดTableau Agent ในแดชบอร์ดไม่พร้อมใช้งานเมื่อเชื่อมต่อกับไซต์ Tableau Serverหากต้องการใช้ความสามารถของ Tableau Agent ในแดชบอร์ดอย่างเต็มรูปแบบ ให้เปิดแดชบอร์ดของคุณบนเว็บหากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Agent ในแดชบอร์ด](https://help.tableau.com/current/pro/desktop/th-th/dashboard_narratives_overview.htm)

### กำหนดค่า Tableau Agent ในแดชบอร์ด

หากต้องการอนุญาตให้ผู้ใช้แดชบอร์ดของคุณเข้าถึงภาพรวมแดชบอร์ด ข้อมูลเชิงลึกของแดชบอร์ด และความสามารถของ Q&A บนแดชบอร์ด คุณสามารถเปิดหรือปิดความสามารถแต่ละรายการได้

**หมายเหตุ**: คุณจะต้องให้สิทธิ์การเข้าถึง AI และการค้นหาข้อมูลทั้งหมดด้วยด้วยการให้สิทธิ์เหล่านี้กับผู้ใช้ของคุณ ความสามารถทั้งหมดจะถูกเปิดใช้งานตามค่าเริ่มต้นและพร้อมใช้งานบนแดชบอร์ดตั้งแต่เวอร์ชัน 2026.3.1 เป็นต้นไป ผู้ใช้ยังสามารถขอสิทธิ์ได้โดยตรงใน Tableau Agentหากต้องการข้อมูลเพิ่มเติม โปรดดู[สิทธิ์](https://help.tableau.com/current/online/th-th/permissions.htm#DashboardAgent)

Tableau Agent ในแดชบอร์ดรองรับความสามารถต่อไปนี้

- **Q&A บนแดชบอร์ด**: ผู้ใช้สามารถถามคำถาม “อะไร” และ “ทำไม” โดยใช้ภาษาธรรมชาติตัวอย่างเช่น “สถานพยาบาลใดในแคลิฟอร์เนียที่จัดประเภทเป็นการดูแลเร่งด่วนที่มีเวลารอเฉลี่ย > 90 นาที”“ทำไม “ลูกค้า A” จึงมีผลกำไรติดลบมาก”ความสามารถนี้ทำให้ผู้ใช้สามารถเจาะลึกรายละเอียดข้อมูลในแดชบอร์ดรวมถึงแหล่งข้อมูลเบื้องหลังได้ หากได้รับสิทธิ์ในการค้นหาข้อมูลทั้งหมด
- **ภาพรวมของแดชบอร์ด**: สแกนการแสดงเป็นภาพในแดชบอร์ด และแสดงสรุปเพื่อบอกผู้ชมว่าแดชบอร์ดเกี่ยวกับอะไรซึ่งจะช่วยให้ทราบบริบทเกี่ยวกับแดชบอร์ดได้อย่างรวดเร็วและรู้ว่าเป็นแดชบอร์ดที่ตนเองต้องการ
- **ข้อมูลเชิงลึกของแดชบอร์ด**: สร้างชุดสรุปข้อมูลเชิงลึกตามการแสดงเป็นภาพในแดชบอร์ดเมื่อใช้ข้อมูลเชิงลึกของแดชบอร์ด ผู้ใช้แดชบอร์ดจะสามารถมุ่งเน้นไปที่ข้อมูลเชิงลึกที่สำคัญที่สุดได้อย่างรวดเร็วจากการแสดงเป็นภาพทีละรายการ
    
    ![แผงการตั้งค่าการกำหนดค่า Tableau Agent](/tableau/current/th-th/pro/desktop/th-th/Img/tab_gai_dashboard_config_desktop_264.png)

ในฐานะผู้เขียนแดชบอร์ด คุณยังสามารถแก้ไขการตั้งค่าข้อมูลเชิงลึกเพื่อรวมเฉพาะการแสดงเป็นภาพที่คุณต้องการให้ความสามารถข้อมูลเชิงลึกของแดชบอร์ดพิจารณาได้

![แผงการตั้งค่าการกำหนดค่า Tableau Agent ที่แสดงตัวเลือกในการรวมหรือยกเว้นการแสดงเป็นภาพ](/tableau/current/th-th/pro/desktop/th-th/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

หากต้องการข้อมูลเพิ่มเติม โปรดดูสำรวจแดชบอร์ดของเราด้วย Tableau Agent (เบต้า)

## Tableau Agent และความน่าเชื่อถือ

Tableau Agent (ใน Tableau Cloud) สร้างขึ้นบน[เลเยอร์การพิทักษ์ของ Einstein](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust_layer.htm) และรับค่าความสามารถทางด้านการรักษาความปลอดภัย การกำกับดูแล และความน่าเชื่อถือทั้งหมดมาด้วยเมื่อคุณโต้ตอบกับ Tableau Agent ข้อมูลและการสนทนาที่ส่งไปยังโมเดลภาษาขนาดใหญ่ (LLM) จะไม่ได้บันทึกลงใน LLMไม่มีการใช้ข้อมูลลูกค้าในการฝึกโมเดลเลยหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ AI ใน Tableau, Einstein Trust Layer โปรดดู[AI ใน Tableau](https://help.tableau.com/current/tableau/th-th/about_tableau_gai.htm)

Tableau Agent ใน Tableau Server (เวอร์ชัน 2025.3 ขึ้นไป) ไม่มีการใช้เลเยอร์การพิทักษ์ของ Einsteinคุณจะเชื่อมต่อโดยตรงกับผู้ให้บริการโมเดลภาษาขนาดใหญ่แทนหากต้องการข้อมูลเพิ่มเติม โปรดดู [AI ใน Tableau และความน่าเชื่อถือ](https://help.tableau.com/current/tableau/th-th/tableau_gai_einstein_trust.htm) และ[เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ](https://help.tableau.com/current/server/th-th/sites_gai_server.htm)

## ข้อควรพิจารณาในการเรียกเก็บเงินของ Tableau Agent

**หมายเหตุ**: ตั้งแต่เดือนตุลาคม 2025 เป็นต้นไป AI ใน Tableau จะไม่ใช้เครดิตคำขอ Einstein สำหรับการใช้งาน AI อีกต่อไป บริการอื่นๆ เช่น บริการ Data 360 ยังคงสามารถใช้เครดิตประเภทอื่นได้ เครดิต Data 360 ประกอบด้วยเครดิต Data Service และเครดิต Flex ประเภทและจำนวนเครดิตที่ใช้จะแตกต่างกันไปตามรูปแบบเครดิตที่คุณเลือกสำหรับองค์กร Salesforce ของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[โปรดดูคำถามที่พบบ่อยเกี่ยวกับคำขอ Einstein และข้อมูลอัปเดตการ์ดอัตราเครดิต Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) และ[ข้อควรพิจารณาในการเรียกเก็บเงินสำหรับการตรวจสอบและข้อเสนอแนะ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)ในศูนย์ช่วยเหลือของ Salesforce

เมื่อคุณใช้ฟีเจอร์ Generative AI เมื่อเชื่อมต่อกับ Tableau Cloud ระบบอาจใช้เครดิต Data 360 หากคุณใช้ฟีเจอร์การรวบรวมและจัดเก็บข้อมูล Einstein (หรือที่เรียกว่าเส้นทางการตรวจสอบ) เป็นส่วนหนึ่งของการตั้งค่า AI ใน Tableau หากต้องการข้อมูลเพิ่มเติม โปรดดู[การใช้งาน AI ใน Tableau](https://help.tableau.com/current/tableau/th-th/tableau_gai_usage.htm)

หากคุณกำลังใช้ฟีเจอร์ Generative AI เมื่อเชื่อมต่อกับ Tableau Server คุณจะเชื่อมต่อกับผู้ให้บริการ LLM ขององค์กรคุณเองคำขอจะไม่ส่งผ่านเลเยอร์การพิทักษ์ของ Einstein และไม่มีการเรียกเก็บเงินที่เกี่ยวข้องการใช้งานของคุณจะถูกเรียกเก็บเงินโดยตรงตามข้อตกลงผู้ให้บริการ LLM เฉพาะของคุณหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ](https://help.tableau.com/current/server/th-th/sites_gai_server.htm)

## เริ่มต้นใช้งาน Tableau Agent

คุณสามารถเปิดใช้ Tableau Agent ได้โดยเลือกไอคอน Agent ![ไอคอน Tableau Agent](/tableau/current/th-th/pro/desktop/th-th/Img/tab_gai_desktop_agent_icon.png) ในแถบเครื่องมือถัดจากรูปแบบอัจฉริยะหรือจากแถบด้านบนในเครื่องมือแก้ไขการคำนวณ

ไอคอนจะแสดงหรือใช้งานได้เฉพาะในกรณีที่ตรงตามเงื่อนไขต่อไปนี้

- **Tableau Cloud**: คุณมีการเชื่อมต่ออินเทอร์เน็ตที่ใช้งานอยู่และ[เข้าสู่ระบบ](https://help.tableau.com/current/pro/desktop/th-th/sign_in_server.htm#tableau-cloud)ไซต์ Tableau Cloud โดยเปิดใช้งาน Tableau Cloud+ หรือ Tableau+ และ AI ใน Tableau สำหรับการเขียนเว็บคุณต้องมีสิทธิ์ในการเข้าถึง Tableau Agent ด้วยหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน AI ใน Tableau สำหรับไซต์ของคุณ](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm)
    
    - หากคุณไม่มีไซต์ Tableau Cloud ที่มี Tableau Cloud+ หรือ Tableau+ แต่ต้องการทดลองใช้แอตทริบิวต์ของ Tableau Agent คุณสามารถสมัครทดลองใช้ Tableau Cloud ฟรี ซึ่งมีฟีเจอร์ Tableau Agent รวมอยู่ด้วยหากต้องการเริ่มทดลองใช้งาน โปรดกรอกข้อมูลนี้ [รูปร่าง](https://www.tableau.com/th-th/products/trial)หรือติดต่อผู้บริหารบัญชีของคุณ
- **Tableau Server** (เวอร์ชัน 2025.3 ขึ้นไป): คุณเข้าสู่ระบบไซต์ Tableau Server ด้วย AI ใน Tableau ซึ่งกําหนดค่าและเปิดใช้งานไว้สําหรับการเขียนเว็บหากต้องการข้อมูลเพิ่มเติม โปรดดู[เปิดใช้งาน AI ในไซต์ Tableau Server ของคุณ](https://help.tableau.com/current/server/th-th/sites_gai_server.htm)
- คุณอยู่บนแท็บเวิร์กชีตและเชื่อมต่อกับแหล่งข้อมูล
- Tableau Agent ไม่พร้อมใช้งานสำหรับเรื่องราวตั้งแต่เวอร์ชัน 2026.3 เป็นต้นไป หากคุณเชื่อมต่อกับ Tableau Cloud คุณจะสามารถกำหนดการตั้งค่า Tableau Agent ในแดชบอร์ดได้ แต่จะไม่มีความสามารถอื่นๆTableau Agent ในแดชบอร์ดไม่พร้อมใช้งานเมื่อเชื่อมต่อกับไซต์ Tableau Serverหากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Agent ในแดชบอร์ด](https://help.tableau.com/current/pro/desktop/th-th/dashboard_narratives_overview.htm)

แนะนำให้ใช้ Tableau Agent ในการแยกข้อมูลหรือข้อมูลแบบไฟล์เพื่อประสิทธิภาพที่ดีขึ้นTableau Agent สําหรับการเขียนการแสดงเป็นภาพยังใช้งานได้กับการเชื่อมต่อแบบเรียลไทม์หรือไฟล์ที่อัปโหลดด้วยไฟล์ประเภท .hyper, .csv, .txt และ .xlsxขณะนี้ไม่รองรับคิวบ์

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับสิ่งที่ Tableau Agent ทำได้และวิธีรับผลลัพธ์ที่ดีที่สุด โปรดดู[สำรวจข้อมูลของคุณด้วย Tableau Agent](https://help.tableau.com/current/online/th-th/web_author_einstein.htm) และ[คำถามที่พบบ่อยเกี่ยวกับ Tableau Agent](https://help.tableau.com/current/online/th-th/web_author_einstein_faq.htm)