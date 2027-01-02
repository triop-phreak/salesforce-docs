---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2eab655114242a29e39a28b2c0d153efc9f1fb7f02da52043607ede2598907b2
title: การผสานรวมวิทยาศาสตร์ข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 681d5194ac3541ad766f5c66d73e60b3cb180530b1f143b315e06a910056c0d4
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การผสานรวมวิทยาศาสตร์ข้อมูล

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

ทีมวิทยาศาสตร์ข้อมูลจะใช้ชุดเครื่องมือแบบไม่สอดคล้องกันที่พัฒนาอย่างเร่งด่วนในการสร้างข้อมูลเชิงลึกจากข้อมูล เมื่อทีมสามารถผูกเครื่องมือเหล่านี้กับการแสดงภาพข้อมูลแบบอินเทอร์แอคทีฟใน Tableau โดยตรงได้แล้ว ระบบจะแสดงผลการวิเคราะห์ที่ทันสมัยและทำให้ทั่วทั้งองค์กรเกิดความเข้าใจในข้อมูล ใน Tableau เวอร์ชัน 2020.1 ขึ้นไป [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/) จะสร้างขอบเขตใหม่สำหรับการขยาย Tableau โดยการอนุญาตให้นักพัฒนาผสานรวมภาษาการเขียนโปรแกรมและซอฟต์แวร์ใหม่เข้ากับภาษาการคำนวณแบบไดนามิกของ Tableau ซึ่งจะนำผู้เกี่ยวข้องทั้งหมดในกระบวนการวิทยาศาสตร์ข้อมูลมารวมกัน

บริการภายนอก Python, R และ MATLAB ที่มีอยู่ของ Tableau ได้เป็นที่รู้จักในชื่อ "Analytics Extensions" พร้อมกับการเปิดตัว API Analytics Extensions API ยึดหลักจาก [TabPy External Services API](https://github.com/tableau/TabPy) ดั้งเดิม และอาจถือได้ว่า TabPy เป็นการนำ API อ้างอิงของ Tableau มาใช้งาน ผู้ใช้สามารถเชื่อมต่อกับบริการของตนเองผ่านทางการเชื่อมต่อประเภท TabPy/API ภายนอกใน Tableau ที่รองรับการส่งต่อข้อมูลเข้าสู่ระบบผ่านทางการตรวจสอบสิทธิ์พื้นฐานและ SSL

หนึ่งในสถานการณ์หลักของ Analytics Extensions คือการผสานรวมโมเดลการคาดการณ์เข้ากับการแสดงภาพข้อมูลของ Tableau การผสานรวมแบบไดนามิกทำให้สามารถคาดการณ์แบบเรียลไทม์จากข้อมูลล่าสุด ทดสอบสถานการณ์ได้อย่างยืดหยุ่น และคาดการณ์จากชุดข้อมูลที่กรองซึ่งมักจะมีขนาดใหญ่เกินกว่าที่จะประมวลผลล่วงหน้าได้ การผสมผสานการวิเคราะห์เชิงสถิติขั้นสูงกับ Tableau จะทำให้คุณสามารถสนับสนุนผู้ใช้ทุกระดับทักษะให้สามารถใช้ประโยชน์ได้โดยไม่ต้องมีความรู้อย่างลึกซึ้งเกี่ยวกับแพ็กเกจและฟังก์ชันเชิงสถิติพื้นฐาน จำเป็นต้องมีการกำหนดค่าเพิ่มเติมใน Tableau Server เพื่อเปิดใช้งานการวิเคราะห์ขั้นสูงภายนอก

สำหรับรายละเอียดเพิ่มเติมเกี่ยวกับ Analytics Extensions API โปรดเข้าร่วม[โปรแกรมนักพัฒนาของ Tableau](https://www.tableau.com/th-th/developer)