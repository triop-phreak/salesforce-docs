---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e734fc7a7981a6524cc5ddc82c04e6e53af39302c6e3eaba80a09f6e1fd9bc88
title: Application Server ของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 878358f283c9cd7cfd67505c6a8509b57d5e3f92b0f62cb9359a50f88f50500c
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Application Server ของ Tableau Server

Application Server (Vizportal) จะจัดการกับเว็บแอปลิเคชันและการเรียก REST API Application Server ยังรองรับการเรียกดูข้อมูลและการค้นหาด้วย หากต้องการรับรองว่า Application Server มีความพร้อมใช้งานสูง ให้กำหนดค่าอินสแตนซ์บนโหนดแต่ละโหนดในคลัสเตอร์ของ Tableau Server

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Application Server จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Application Server จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนการของ Application Server ดำเนินการไม่สำเร็จ คำขอที่อินสแตนซ์นั้นดำเนินการจะไม่สำเร็จ แต่คำขอที่ตามมาจะถูกส่งไปยังกระบวนการอื่นๆ ของ Application Server ที่ทำงานอยู่ สมมติว่าโหนดที่มี Application Server ที่ดำเนินการไม่สำเร็จยังคงทำงานอยู่ กระบวนการที่ดำเนินการไม่สำเร็จจะรีสตาร์ทโดยอัตโนมัติภายในไม่กี่วินาที

## การแก้ไขปัญหาเกี่ยวกับเซิร์ฟเวอร์แอปพลิเคชัน

ตั้งแต่เวอร์ชัน 2024.2.0 เป็นต้นไป ผู้ดูแลสามารถเปิดใช้งานข้อมูลกิจกรรมและการติดตามทรัพยากร (ART) เพื่อแก้ไขปัญหาเกี่ยวกับเซิร์ฟเวอร์แอปพลิเคชันได้ ข้อมูล ART ที่บันทึกไว้จะให้ข้อมูลเชิงลึกโดยละเอียดเกี่ยวกับหน่วยความจำและการใช้งาน CPU สิ่งนี้มีประโยชน์หากเซิร์ฟเวอร์ของคุณกำลังประสบปัญหา [Server Resource Manager (SRM)](https://help.tableau.com/current/server-linux/th-th/perf_guidelines.htm#SRM) รีสตาร์ทเนื่องจากความอิ่มตัวของหน่วยความจำดั้งเดิมด้วยเซิร์ฟเวอร์แอปพลิเคชัน (VizPortal)

**สำคัญ:** เมื่อคุณเปิดใช้งาน ART รายการเพิ่มเติมจะถูกเขียนลงในบันทึก vizportal java และ cpp คุณไม่ควรเปิดใช้งาน ART ทิ้งไว้หลังจากตรวจสอบเสร็จแล้ว อย่าลืมปิดใช้งาน ART เพื่อหลีกเลี่ยงการใช้พื้นที่ดิสก์เพิ่มเติม

### เปิดใช้งานข้อมูล ART บน Tableau Server

วิธีเปิดใช้งานข้อมูล ART

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (โหนดที่ติดตั้ง TSM)
2. เรียกใช้คำสั่ง tsm ต่อไปนี้
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

บันทึกของเซิร์ฟเวอร์แอปพลิเคชันจะพบได้ที่นี่ตามค่าเริ่มต้น

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### ปิดใช้งาน ART

ปิดใช้งานข้อมูล ART หลังจากเสร็จสิ้นการตรวจสอบของคุณ หากต้องการปิดใช้งาน ART ให้เรียกใช้คำสั่งต่อไปนี้ที่ข้อความแจ้งคำสั่ง

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart