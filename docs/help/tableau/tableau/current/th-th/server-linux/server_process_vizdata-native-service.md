---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0f055da1d2eef97f1ad6edc585454099adaecb12a4aa4fa686c158c5807d5d2
title: Tableau Server VizData Native Service
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d00618d70be53de7f89016219c0f1cc3377ed59349bb641d9f7935d4acc7204
description: Understand the Tableau Server VizData Native Service.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server VizData Native Service

VizData Native Service เป็นบริการหลักที่สื่อสารกับ VizData Service และจัดการการเชื่อมต่อแหล่งข้อมูลที่เผยแพร่และเซสชันบน Tableau Server บริการจะได้รับการจัดการภายในโดย Tableau Server และผู้ดูแลระบบไม่สามารถกำหนดค่าได้ อินสแตนซ์ของ VizData Native Service จะถูกกำหนดค่าโดยอัตโนมัติบนโหนดใดก็ตามที่มีอินสแตนซ์ของ VizData Service ด้วยการแมปแบบหนึ่งต่อหนึ่ง

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  VizData Native Service จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  VizData Native Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

หาก VizData Native Service ล้มเหลว กระบวนการจะถูกรีสตาร์ทโดย Tableau Server โดยอัตโนมัติภายในไม่กี่วินาที ระบบจะเก็บข้อมูลข้อผิดพลาดหรือปัญหาใดๆ ไว้ใน `nativeapi_vizdatanativeservice_*.txt`

`control_vizdatanativeservice_node*.log` ประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน

อินสแตนซ์ของ VizData Native Service จะถูกปรับขนาดขึ้นหรือลงโดยอัตโนมัติบนแต่ละโหนดเพื่อให้ตรงกับจำนวนอินสแตนซ์ของ VizData Service และได้รับการจัดการภายในโดย Tableau ผู้ดูแลไม่สามารถกำหนดค่าอะไรที่เกี่ยวข้องกับบริการได้

เพื่อให้แน่ใจว่าการเชื่อมต่อแหล่งข้อมูลการเผยแพร่มีประสิทธิภาพ ทั้ง VizData Service และ VizData Native Service จะต้องทำงานในสถานะที่ดีเพื่อให้บริการคำขอ โดยค่าเริ่มต้น บริการทั้งสองจะถูกเพิ่มไปยังโหนดที่มีการติดตั้ง Data Server หลังจากการอัปเดตหรือการติดตั้งใหม่