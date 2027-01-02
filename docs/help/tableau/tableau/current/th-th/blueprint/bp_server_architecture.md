---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c280cb4f65ff52d4d1ab30bf05f007aaa0c3af78564e6285b4ed93ed38667a35
title: สถาปัตยกรรมแพลตฟอร์ม Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6b975c45551f120eb7ff730351436aba2958ed50a3e0dc3931be0078ee1a47f
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สถาปัตยกรรมแพลตฟอร์ม Tableau

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

## Tableau Server

Tableau Server มอบแพลตฟอร์มการวิเคราะห์สมัยใหม่เต็มรูปแบบสำหรับผู้ใช้ของคุณ สถาปัตยกรรมของ Tableau มีความยืดหยุ่น ช่วยให้คุณใช้งานแพลตฟอร์มได้เกือบทุกที่ คุณสามารถติดตั้ง Tableau Server ในสถานที่ ในระบบคลาวด์ส่วนตัวของคุณหรือศูนย์ข้อมูล บน Amazon EC2, Google Cloud Platform, MS Azure หรือ Alibaba Cloud ได้ นอกจากนี้ Tableau Server ยังสามารถทำงานบนแพลตฟอร์มเสมือนจริงอีกด้วย

กระบวนการหลายเซิร์ฟเวอร์ทำงานร่วมกันเพื่อให้บริการในหลายระดับชั้น หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับวิธีการทำงานร่วมกันของกระบวนการ โปรดดู[กระบวนการของ Tableau Server](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) บน Tableau Public เนื่องจาก Tableau Server รวมองค์ประกอบจำนวนหนึ่งเข้ามาในโครงสร้างพื้นฐานด้าน IT ของคุณ จึงเป็นสิ่งสำคัญที่ต้องเข้าใจว่า Tableau Server รวมเข้ากับโครงสร้างพื้นฐานด้าน IT ของคุณอย่างไร สำหรับข้อมูลเพิ่มเติมเกี่ยวกับกระบวนการ โปรดดูกระบวนการของ Tableau Server ([Windows](https://help.tableau.com/current/server/th-th/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/processes.htm)) หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับกระบวนการของ Tableau Server เมื่อปรับใช้ในสถาปัตยากรรมอ้างอิงสำหรับการปรับใช้ Tableau Server ที่เหมาะกับองค์กรขนาดเล็ก โปรดดูคู่มือการปรับใช้ Tableau Server ส่วนที่ 2: [ส่วนที่ 2 - การทำความเข้าใจสถาปัตยกรรมอ้างอิงการปรับใช้เซิร์ฟเวอร์ Tableau](https://help.tableau.com/current/guides/enterprise-deployment/th-th/edg_part2.htm)

## Tableau Cloud

Tableau Cloud เป็นการปรับใช้การให้บริการด้านซอฟต์แวร์ (software-as-a-service หรือ SaaS) ที่สร้างขึ้นเพื่อขยายการบริการเว็บไซต์นับพันกับผู้ใช้ที่กระจายอยู่ทั่วทุกภูมิภาคภายในสภาพแวดล้อมผู้เช่าหลายราย (ประมวลผลร่วม) Tableau Cloud ใช้ประโยชน์จากคุณสมบัติความพร้อมใช้งานสูงที่พร้อมให้ผลิตภัณฑ์และสถาปัตยกรรมคลาวด์มีแนวทางปฏิบัติที่ดีที่สุดเพื่อส่งมอบประสบการณ์ที่วางใจได้ Tableau Cloud รองรับสถาปัตยกรรมข้อมูลแบบไฮบริดด้วยการผสมเครือข่าย ซึ่งรวมถึงการใช้งานในสถานที่ ระบบคลาวด์ส่วนตัว และระบบคลาวด์สาธารณะ แผนผังต่อไปนี้คือภาพประกอบการปรับใช้ Tableau Cloud ในระดับสูงภายใน Tableau:

![แผนภาพแสดงเส้นทางคำขอข้อมูลจากไคลเอ็นต์ผ่านฐานข้อมูลและแพลตฟอร์มคลาวด์ต่างๆ ไปยังเซิร์ฟเวอร์ Tableau Cloud](/tableau/current/th-th/blueprint/th-th/Img/bp_tol_architecture.png)

Tableau จัดการกับแหล่งข้อมูลต่างๆ จำนวนมาก ได้แก่ SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query และข้อมูลไฟล์แบบแฟลตทั่วเครือข่ายต่างๆ โดยทั่วไปแล้วการเชื่อมต่อข้อมูลบนระบบคลาวด์สาธารณะจำดำเนินการโดยตรง ส่วนการเชื่อมต่อส่วนตัว พูลของบริการ Tableau Bridge จะช่วยให้สามารถใช้งานในสถานที่จริงได้ หรือความสามารถในการค้นหาฐานข้อมูล VPC และรีเฟรชการแยกข้อมูลตามกำหนดเวลา

หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [เอกสารไว์เปเปอร์ความสามารถในการปรับขนาด Tableau Cloud](https://www.tableau.com/th-th/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [การเชื่อมต่อโดยตรงไปยังข้อมูลบนคลาวด์](https://help.tableau.com/current/online/th-th/to_connect_live_sql.htm)
- [การเริ่มใช้งาน Tableau Bridge](https://help.tableau.com/current/online/th-th/qs_refresh_local_data.htm)
- [วางแผนการปรับใช้ Bridge ของคุณ](https://help.tableau.com/current/online/th-th/to_bridge_scale.htm)