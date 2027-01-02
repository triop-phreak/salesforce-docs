---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9b15ce6c3bf4cb9c3b3d095007e4d02c4440e61ca00afc0245387300227c498
title: กำหนดค่าการรวมเวิร์กโฟลว์การดำเนินการภายนอก
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fe6946a61e5c21e66bd4afb6f1e1e0c28a1a7287de72b0a4d6922621499e9b7
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าการรวมเวิร์กโฟลว์ การดำเนินการภายนอก

**หมายเหตุ:** การดำเนินการภายนอกใน Tableau จะขึ้นอยู่กับการทำงานที่โฟลว์ของ Salesforce มีให้ ฟีเจอร์นี้จะส่งข้อมูลที่คุณเลือกไปยัง Salesforce Flow ซึ่งทำงานบนโครงสร้างพื้นฐานแบบแยกกันของ Salesforce การใช้โฟลว์ของ Salesforce ตลอดจนผลิตภัณฑ์และบริการอื่นๆ ของ Salesforce จะขึ้นอยู่กับข้อตกลงของคุณกับ Salesforce

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีใช้งาน การดำเนินการภายนอก โปรดดู [รวม การดำเนินการภายนอก](https://help.tableau.com/current/pro/desktop/th-th/external_actions.htm)

## รุ่น บทบาทในไซต์ และข้อกำหนดสิทธิ

หากต้องการกำหนดค่าและใช้งานเวิร์กโฟลว์ของ การดำเนินการภายนอก คุณและใครก็ตามที่จะใช้เวิร์กโฟลว์ต้องมีบทบาทและสิทธิในไซต์บางอย่างใน Salesforce และ Tableau รุ่นที่รองรับ การดำเนินการภายนอก

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>ผลิตภัณฑ์</th><th>รุ่น</th><th>บทบาทและสิทธิในไซต์</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/th-th/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/th-th/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> หรือ <a href="https://www.tableau.com/th-th/products/server" target="_blank">Tableau Server</a> เวอร์ชัน 2022.3 ขึ้นไป</td><td><p><b>หากต้องการสร้างหรือแก้ไขเวิร์กโฟลว์:</b> บทบาทในไซต์ <a href="https://help.tableau.com/current/blueprint/th-th/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> หรือ <a href="https://help.tableau.com/current/blueprint/th-th/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (สามารถเผยแพร่) และสิทธิในการแก้ไขและบันทึกเวิร์กบุ๊ก (<a href="https://help.tableau.com/current/server-linux/th-th/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/th-th/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>เพื่อส่งข้อมูล</b>: ดาวน์โหลดความสามารถในการอนุญาตข้อมูลสรุป <img src="https://help.tableau.com/current/server-linux/th-th/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>หากต้องการใช้เวิร์กโฟลว์:</b> บทบาทในไซต์ใดก็ได้</p></td></tr><tr><td>Salesforce</td><td>รุ่น Essentials, Professional, Enterprise, Performance, Unlimited หรือ Developer (ดู <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">รุ่นของ Salesforce</a>)</td><td><p><b>หากต้องการสร้างหรือแก้ไขโฟลว์:</b> <a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">สิทธิในการจัดการโฟลว์</a></p><p><b>หากต้องการใช้โฟลว์:</b> <a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">สิทธิในการเรียกใช้โฟลว์</a>หรือ<a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">การตั้งค่าผู้ใช้โฟลว์ในหน้ารายละเอียดผู้ใช้</a> หรือการตั้งค่า “<i>แทนที่ลักษณะการทำงานเริ่มต้นและจำกัดการเข้าถึงโปรไฟล์ที่เปิดใช้งานหรือชุดสิทธิ</i>” ในโหนดโฟลว์ (ดู<a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">วิธีการทำงานของการรักษาความปลอดภัยของโฟลว์</a>)</p></td></tr></tbody></table>

## ข้อกำหนดในการปรับใช้สำหรับ การดำเนินการภายนอก

การใช้ส่วนขยายเวิร์กโฟลว์ของ การดำเนินการภายนอก ผู้ดูแลระบบ Salesforce ต้อง[สร้างแอปที่เชื่อมต่อ](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm)ใน Salesforce สำหรับ Tableau Server

นอกจากนี้ ยังต้องเพิ่มโดเมนสำหรับไซต์ Tableau Server หรือ Tableau Cloud ที่จะปรับใช้ส่วนขยายดังกล่าวไปยัง[รายการที่อนุญาตของการแชร์ทรัพยากรข้ามโดเมน (CORS) ของ Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm)

## เปิดหรือปิด การดำเนินการภายนอก

ตั้งแต่ Tableau 2022.3 ขึ้นไป ฟีเจอร์ การดำเนินการภายนอก ของ Tableau จะเปิดใช้งานตามค่าเริ่มต้น หากต้องการปิดฟีเจอร์นี้ คุณสามารถใช้อินเทอร์เฟซบรรทัดคำสั่ง (CLI) ของ Tableau Services Manager (TSM) หรือกำหนดการตั้งค่าระดับไซต์

### ใช้ TSM CLI

[ใช้ TSM CLI](https://help.tableau.com/current/server/th-th/tsm.htm) เพื่อตั้งค่าสำหรับคีย์การกำหนดค่า `vizqlserver.workflow_objects_enabled` เป็น `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`

เมื่อเปลี่ยนค่าคีย์การกำหนดค่าแล้ว อย่าลืมปรับใช้การเปลี่ยนแปลงดังกล่าวโดยใช้คำสั่ง `tsm pending-changes apply` หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่ตัวเลือกนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server/th-th/cli_pending-changes.htm#pending-changes-apply)

### แก้ไขการตั้งค่าระดับไซต์

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีปรับแต่งการตั้งค่าระดับไซต์ใน Tableau Server โปรดดูที่[ข้อมูลอ้างอิงเกี่ยวกับการตั้งค่าไซต์](https://help.tableau.com/current/server/th-th/sites_add.htm)