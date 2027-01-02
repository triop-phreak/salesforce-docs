---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a4d7a3f1dddf436ba000d8f645624a64048ffd48a33fb9ce8f97fc9128c71a8
title: ขั้นตอนการวิเคราะห์สมัยใหม่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_modern_analytics_workflow.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_modern_analytics_workflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85679cdeb0cc22377ade308cc87842f13a6c118e6ce6409591117ec1dfd1df93
description: Blueprint explanation of the Modern Analytics Workflow for asking, answering, and sharing data questions.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนการวิเคราะห์สมัยใหม่

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

ขั้นตอนการวิเคราะห์สมัยใหม่ช่วยให้ผู้คนถามและตอบปัญหาของตนเองโดยใช้ข้อมูล จึงแชร์ข้อมูลเชิงลึกกับทีมและคนอื่นๆ ในองค์กรได้ง่าย อีกทั้งยังรับรองว่าข้อมูลที่สนับสนุนการตัดสินใจนั้นถูกต้อง เชื่อถือได้ และปลอดภัย เวิร์กโฟลว์ประกอบด้วยการดำเนินการหลักห้าประการ: สิทธิ์เข้าถึงและดู โต้ตอบ วิเคราะห์และสำรวจ แชร์ และโปรโมทและกำกับดูแล  

![แผนภาพเวิร์กโฟลว์การวิเคราะห์สมัยใหม่](/tableau/current/th-th/blueprint/th-th/Img/bp_modern_analytics_workflow_551x501.png)

ขั้นตอนการวิเคราะห์สมัยใหม่

ขั้นตอนการวิเคราะห์สมัยใหม่จะดำเนินการโดยบทบาทต่อไปนี้

- ผู้เชี่ยวชาญด้าน IT และ/หรือ BI — ผู้ดูแลระบบ Tableau Server จะติดตั้ง จัดการ ติดตามตรวจสอบ และคงรักษาการนำ Tableau ไปใช้ ผู้ดูแลระบบเซิร์ฟเวอร์หรือโดยการมอบหมายให้ผู้ดูแลไซต์ จะดำเนินการเตรียมการให้ผู้ใช้ รักษาความปลอดภัยและสิทธิ์อนุญาต รวมถึงจัดเตรียมควบคุมการกำกับดูแล สำหรับ Tableau Cloud ผู้เชี่ยวชาญด้าน IT จะผสานรวมเข้ากับการลงทุนด้านเทคโนโลยีที่คุณมี เช่น การตรวจสอบสิทธิ์และการเชื่อมต่อข้อมูล ในขณะที่ผู้ดูแลไซต์ของ Tableau Cloud จะเตรียมการให้ผู้ใช้ รักษาความปลอดภัยและสิทธิ์อนุญาต รวมถึงจัดเตรียมควบคุมการกำกับดูแล ทั้งใน Tableau Server และ Tableau Cloud สามารถกำหนดขอบเขตการบริหารจัดการไปถึงระดับโปรเจกต์โดยใช้สิทธิ์ของหัวหน้าโปรเจกต์
- Creator เนื้อหา — Creator ของ Tableau จะได้รับสิทธิ์อนุญาตใช้งาน Tableau Prep Builder, Tableau Desktop และ Tableau Server หรือ Tableau Cloud ทั้งหมดเพื่อความสามารถในการสร้าง รวมถึงการเชื่อมต่อเข้ากับข้อมูลเพื่อสร้างเนื้อหา Explorer ของ Tableau จะดำเนินการสร้างทั้งหมดภายในการเขียนเว็บด้วยเนื้อหาที่มี ผู้ดูแลไซต์และ Creator ของ Tableau หรือ Explorer ของ Tableau ที่มีสิทธิ์ที่เหมาะสมจะสามารถตรวจสอบ ส่งเสริม และรับรองเนื้อหาได้
- ผู้ใช้ข้อมูล — Viewer ของ Tableau จะมีสิทธิ์เข้าถึง ดู และโต้ตอบกับเนื้อหาใน Tableau Server หรือ Tableau Cloud รวมถึงบนเดสก์ท็อป แท็บเล็ต และโทรศัพท์ ผู้ดูแลระบบเซิร์ฟเวอร์และไซต์, Creator และ Explorer สามารถใช้เนื้อหาได้เช่นกัน

เมื่อทักษะการวิเคราะห์เพิ่มขึ้น ขอบเขตระหว่างบทบาทเหล่านี้จะมีความราบรื่นมากขึ้น เนื่องจากบางบทบาทจะสามารถเปลี่ยนจากการใช้เป็นการสร้าง เป็นการส่งเสริมเนื้อหา โดยต้องได้รับการอนุญาตใช้งานและสิทธิ์ที่เหมาะสม