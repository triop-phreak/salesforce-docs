---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fe4216113bb43da0284735ff53c93ac2bfeafe117883c3f60f11b4c35ef52de
title: บริการไฟล์ไคลเอ็นต์ของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83a995ad09c8c2b09f29c8899c82bee9878126e182e040d0184fe921a9cee88c
description: Understand the Tableau Server Client File Service (CFS).
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการไฟล์ไคลเอ็นต์ของ Tableau Server

บริการไฟล์ไคลเอ็นต์ (CFS) จะจัดเก็บและแจกจ่ายไฟล์ที่ TSM ต้องการ (เช่น ใบรับรอง ไฟล์การปรับแต่ง ฯลฯ) ไฟล์ที่บริการไฟล์ไคลเอ็นต์จัดการจะมีการเปลี่ยนชื่อและปิดบังก่อนที่จะแจกจ่ายในการใช้งาน กระบวนการนี้จะสร้างพารามิเตอร์ของแอตทริบิวต์ไฟล์ที่จำเป็นต่อบริการ Tableau ด้วย ด้วยเหตุนี้ ไฟล์จะไม่ถูกแมปไปที่ตำแหน่งไฟล์เดียวบนระบบไฟล์ ตรวจสอบว่าคุณได้สำรองข้อมูลไฟล์ทั้งหมดที่ CFS จัดการไว้นอกกล่อง

CFS จัดการไฟล์ต่อไปนี้:

- ไฟล์ใบรับรอง SAML
- ไฟล์สำคัญ SAML
- ไฟล์ข้อมูลเมตา SAML IdP
- OpenID.static.file
- ไฟล์ Kerberos.keytab
- ไฟล์คีย์แท็บ LDAP Kerberos
- ไฟล์ conf ของ LDAP Kerberos
- ไฟล์ใบรับรอง SSL แบบร่วมกัน
- ไฟล์การเพิกถอน SSL แบบร่วมกัน
- ไฟล์โลโก้ส่วนหัวการปรับแต่ง
- ไฟล์โลโก้เข้าสู่ระบบการปรับแต่ง
- ไฟล์โลโก้ขนาดกะทัดรัดการปรับแต่ง

CFS ไม่ได้จัดการหรือแจกจ่ายไฟล์ต่อไปนี้:

- ไฟล์ SSL ภายนอก ไฟล์ใบรับรองและคีย์สำหรับ SSL ภายนอกได้รับการจัดเก็บและจัดการโดยบริการรวม คุณไม่จำเป็นต้องแจกจ่ายไฟล์เหล่านี้ด้วยตนเอง
- ไฟล์ SSL สำหรับที่เก็บข้อมูลประจำตัวภายนอก LDAP คุณต้องแจกจ่ายไฟล์ใบรับรอง SSL ด้วยตนเองให้กับแต่ละโหนดในคลัสเตอร์ โปรดดู[กำหนดค่าช่องทางที่เข้ารหัสไปยังที่เก็บข้อมูลประจำตัวภายนอก LDAP](https://help.tableau.com/current/server-linux/th-th/config_encrypt_ldap.htm)

บริการไฟล์ไคลเอ็นต์จะทำหน้าที่เหมือนกับที่จัดเก็บไฟล์ทำกับไฟล์ที่บริการทางธุรกิจต้องการ ตามค่าเริ่มต้น ระบบจะติดตั้ง CFS บนโหนดเริ่มต้นของการติดตั้ง Tableau Server เท่านั้น หากต้องการกำหนดค่า CFS ให้มีความพร้อมใช้งานสูง เราขอแนะนำให้คุณกำหนดค่าอินสแตนซ์ของ CFS ในแต่ละโหนดที่คุณปรับใช้บริการรวม

ในคลัสเตอร์ หากโหนดที่เรียกใช้อินสแตนซ์เดียวของ CFS ของคุณล้มเหลว ไฟล์ใดๆ ที่ได้รับการจัดการโดย CFS จะสูญหาย และคุณจะต้องสร้างไฟล์ CFS ซ้ำโดยการนำเข้าใบรับรองและภาพที่กำหนดเองอีกครั้ง และทำการเปลี่ยนแปลงการกำหนดค่าที่เกี่ยวข้อง

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Client File Service จะไม่ปรากฎในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยกระบวนการ  Client File Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนการของ CFS ดำเนินการไม่สำเร็จ ไม่มีอะไรเกิดขึ้น ตราบใดที่ยังมีกระบวนการ CFS ยังทำงานอยู่อย่างน้อยหนึ่งกระบวนการในคลัสเตอร์ ตัวควบคุมจะเปลี่ยนเส้นทางคำขอถ่ายโอนไฟล์ไปยังกระบวนการ CFS อื่นที่ทำงานอยู่

กระบวนการบริการไฟล์ไคลเอ็นต์ที่ดำเนินการไม่สำเร็จจะรีสตาร์ทโดยอัตโนมัติ ตราบใดที่คอมพิวเตอร์ยังอยู่คงทำงาน