---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc93484c74ad03a535f140158c955208ccde1f2541db8cc10de4a1f1005bdd2e
title: ตั้งค่าส่วนเสริม Tableau สําหรับ Google Workspace
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/gworkspace_set_up.md
canonical_url: https://help.tableau.com/current/online/th-th/gworkspace_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c37ef83c14343078c8d80aec4dfddb831ee9c73fc416a735838eedf6da36a67
description: Set up and configure the Tableau add-on for Google Workspace.
products:
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตั้งค่าส่วนเสริม Tableau สําหรับ Google Workspace

ส่วนเสริม Tableau สําหรับ Google Workspace ช่วยให้คุณดูและโต้ตอบกับเนื้อหา Tableau ได้โดยตรงภายในเวิร์กโฟลว์ได้อย่างปลอดภัย คุณสามารถฝังภาพรวมรูปภาพของการแสดงเป็นภาพ Tableau และเมตริก Pulse ลงใน Google เอกสารและสไลด์ได้ คุณยังสามารถเชื่อมต่อแหล่งข้อมูล Tableau Cloud ของคุณกับ Google ชีตได้โดยตรง และส่งออกข้อมูลจาก Google ชีตไปยัง Tableau Cloud

ส่วนเสริมนี้พร้อมใช้งานสําหรับ Tableau Cloud และ Tableau Server และพร้อมใช้งานผ่าน Google Workspace Marketplace ผู้ดูแลระบบ Tableau มีหน้าที่ติดตั้งและตั้งค่าแอปเพื่อเชื่อมต่อไซต์ Tableau กับสภาพแวดล้อมของ Google Workspace

หากต้องการข้อมูลเกี่ยวกับการใช้งานส่วนเสริม Tableau สำหรับ Google Workspace โปรดดู[การเข้าถึงเนื้อหาของ Tableau ใน Google Workspace](https://help.tableau.com/current/online/th-th/gworkspace_explore.htm)

## ข้อกำหนดเบื้องต้น

ในการตั้งค่าส่วนเสริม Tableau สำหรับ Google Workspace คุณต้องมีแอปและบัญชีเหล่านี้

- Tableau Cloud หรือ Tableau Server
- บัญชีผู้ดูแลไซต์สําหรับ Tableau Cloud หรือบัญชีผู้ดูแลเซิร์ฟเวอร์สําหรับ Tableau Server
- การสมัครใช้บริการ Google Workspace
- บัญชีผู้ดูแลระบบ Google Workspace
- ใบอนุญาตของผู้ใช้สําหรับทั้ง Tableau และ Google Workspace โดยที่ที่อยู่อีเมล Google Workspace ของผู้ใช้แต่ละรายตรงกับชื่อผู้ใช้ Tableau

## ติดตั้งส่วนเสริม Tableau

เปิด Google Workspace Marketplace และค้นหา[รายการส่วนเสริมของ Tableau](https://workspace.google.com/marketplace/app/tableau_cloud/1044537977580?flow_type=2)  
  
![](/tableau/current/th-th/online/th-th/Img/gworkspace_install.png)  

หากปุ่มติดตั้งไม่พร้อมใช้งาน ผู้ดูแลระบบ Google Workspace ของคุณอาจมีรายการส่วนเสริมที่พร้อมใช้งานที่กําหนดไว้ ตรวจสอบว่าผู้ดูแลระบบ Google Workspace ได้เพิ่มส่วนเสริม Tableau ลงในรายการที่อนุญาตแล้ว นอกจากนี้ ผู้ดูแลระบบ Google Workspace ยังสามารถ[ติดตั้งส่วนเสริมอัตโนมัติ](https://support.google.com/a/answer/172482?hl=en\&ref_topic=27380\&sjid=17199801914992583928-NA)สําหรับผู้ใช้ตามกลุ่มผู้ใช้ Google ได้อีกด้วย

หากปุ่มติดตั้งทํางานอยู่ ให้เลือกปุ่มแล้วเปิด Google เอกสารหรือสไลด์ในแท็บเบราว์เซอร์ใหม่ หลังจากติดตั้งส่วนเสริมแล้ว คุณจะเห็นไอคอน Tableau ที่แผงด้านขวา

## กําหนดค่าส่วนเสริม Tableau

ครั้งแรกที่คุณเปิดส่วนเสริม Tableau คุณจะได้รับแจ้งให้อนุญาตการเข้าถึง ส่วนเสริม Tableau จําเป็นต้องเข้าถึงไฟล์ Google ไดรฟ์ (เช่น Google เอกสารและ Google สไลด์) เพื่อนําเข้าและส่งออกเนื้อหาจาก Tableau

การคลิกปุ่มให้สิทธิ์การเข้าถึงจะเปิดใช้งานการแจ้งเตือน OAuth ซึ่งจะสรุปสิทธิ์เฉพาะที่จําเป็น

หลังจากให้สิทธิ์การเข้าถึงส่วนเสริมของ Tableau แล้ว คุณอาจได้รับข้อความแจ้งอีกครั้งที่ถามว่า Add-on สามารถเข้าถึงเอกสารเฉพาะของสไลด์นี้ได้หรือไม่ แทนที่จะขอสิทธิ์เข้าถึงไฟล์ในไดรฟ์ของผู้ใช้ทั้งหมด เราจะขอเฉพาะสิทธิ์ในไฟล์ที่คุณต้องการใช้ส่วนเสริมเท่านั้น เลือกอนุญาต  
  
![](/tableau/current/th-th/online/th-th/Img/gworkspace_access.png)

## กำหนดค่าไซต์ Tableau ของคุณ

ครั้งแรกที่คุณเปิดส่วนเสริม Tableau คุณจะได้รับข้อความแจ้งให้เพิ่มการกําหนดค่าไซต์ ใช้การตั้งค่านี้เพื่อระบุไซต์ Tableau Cloud ที่คุณต้องการผสานรวมกับ Google Workspace

เฉพาะผู้ใช้ที่มีสิทธิ์ผู้ดูแลระบบบนไซต์ Tableau Cloud เท่านั้นที่สามารถจัดการการกําหนดค่าไซต์ได้

### ขั้นตอนที่ 1: รับรายละเอียดไซต์ Tableau ของคุณ

1. หากต้องการสื่อสารกับไซต์ Tableau ของคุณ โปรดตรวจสอบให้แน่ใจว่าคุณมีแอปที่เชื่อมต่อแบบความเชื่อถือโดยตรง
2. หากไม่เป็นเช่นนั้น ผู้ดูแลระบบ Tableau ของคุณควรปฏิบัติตามคําแนะนําสําหรับ [การกําหนดค่าแอปที่เชื่อมต่อด้วยความเชื่อถือโดยตรง](https://help.tableau.com/current/online/th-th/connected_apps_direct.htm#create-a-connected-app)
3. ตั้งค่าสถานะเป็นเปิดใช้งาน คุณสามารถข้ามการตั้งค่าระดับการเข้าถึงและรายการที่อนุญาตของโดเมนได้เนื่องจากส่วนเสริมใช้ Tableau REST API
4. รวบรวม ID ไคลเอ็นต์, ID ข้อมูลลับ และค่าข้อมูลลับของแอปที่เชื่อมต่อ คุณจะต้องป้อนข้อมูลนี้เมื่อกําหนดค่าส่วนเสริม Tableau

### ขั้นตอนที่ 2: กําหนดค่าส่วนเสริม Tableau

1. เปิดส่วนเสริม Tableau ใน Google เอกสารหรือ Google สไลด์
2. เลือกเพิ่มการกําหนดค่าไซต์ใหม่ แล้วป้อนข้อมูลไซต์ Tableau และรายละเอียดแอปที่เชื่อมต่อ
3. ดําเนินการตามฟิลด์การกําหนดค่าตามที่อธิบายไว้ในตารางต่อไปนี้

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">พร็อพเพอร์ตี้</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">คำอธิบาย</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Label</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">(ไม่บังคับ): ใช้ฟิลด์นี้เพื่อสร้างป้ายกํากับที่ใช้งานง่ายสําหรับไซต์ หากคุณเว้นพร็อพเพอร์ตี้นี้ให้ว่างไว้ ส่วนเสริมจะใช้ชื่อของไซต์เป็นค่าเริ่มต้น</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">URL ฐานของ Tableau</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">นี่คือชื่อโฮสต์สําหรับไซต์ Tableau ของคุณ ตัวอย่างเช่น หากไซต์ Tableau ของคุณสามารถเข้าถึงได้ที่<span class="example"> https://us-east-1.online.tableau.com/#/site/devplatembed/home</span> ดังนั้น URL ฐานจะเป็น <span class="example">https://us-east-1.online.tableau.com</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ไซต์ Tableau</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ชื่อไซต์ Tableau ของคุณตรงตามที่ปรากฏในคําว่า URL ทุกประการ โปรดทราบว่าฟิลด์นี้คํานึงถึงตัวพิมพ์เล็กและตัวพิมพ์ใหญ่ ตัวอย่างเช่น ในตัวอย่าง URL ที่ให้ไว้ก่อนหน้านี้ ชื่อไซต์จะถูก <span class="example">devplatembed</span> โปรดทราบว่าอักขระที่จํากัดใน URL อาจทําให้ชื่อไซต์แตกต่างจากป้ายกํากับที่แสดงใน Tableau Cloud เล็กน้อย หากคุณกําลังกําหนดค่าไซต์เริ่มต้นสําหรับอินสแตนซ์ Tableau Server ฟิลด์นี้ควรว่างเปล่า</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">การแมปผู้ใช้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">การตั้งค่านี้จะกําหนดวิธีที่ส่วนเสริมใช้ในการตรวจสอบสิทธิ์ผู้ใช้ Google Workspace ภายใน Tableau<br><strong>อีเมล:</strong> เมื่อเลือกตัวเลือกนี้ ส่วนเสริมจะใช้อีเมล Google Workspace ของผู้ใช้เป็นชื่อผู้ใช้ Tableau Cloud<br><strong>แอตทริบิวต์อื่น</strong>: แอตทริบิวต์ที่กําหนดเองที่คุณสร้างขึ้นสําหรับผู้ใช้ของคุณจะแสดงที่นี่ ต้องตั้งค่าแอตทริบิวต์ที่กําหนดเองสําหรับผู้ใช้ Google แต่ละรายที่ต้องการตรวจสอบสิทธิ์เพื่อ Tableau ดู<a href="#User" class="xref">การแมปผู้ใช้</a>เพื่อดูรายละเอียดเพิ่มเติม</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ช่องทําเครื่องหมายโดเมน</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">แต่ละโดเมนที่ลงทะเบียนภายใน Google Workspace จะมีช่องทําเครื่องหมายที่เกี่ยวข้อง สําหรับข้อมูลเพิ่มเติม โปรดดูส่วนที่เกี่ยวกับ<a href="#Domains" class="xref">โดเมน</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ข้อมูลเข้าสู่ระบบแอปที่เชื่อมต่อ</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">รายละเอียดไซต์ Tableau ที่คุณรวบรวมไว้ในขั้นตอนที่ 1 ป้อน ID ไคลเอ็นต์, ID ข้อมูลลับ และค่าข้อมูลลับของแอปที่เชื่อมต่อ</td></tr></tbody></table>

1. คลิกบันทึกและรีเฟรชหน้าเว็บ

ครั้งถัดไปที่คุณเปิดส่วนเสริม Tableau เมนูดรอปดาวน์จะแสดงรายการไซต์ที่กําหนดค่า

หากต้องการเริ่มใช้ส่วนเสริม Tableau ให้เลือกปุ่มหน้าหลักที่ด้านบนขวา

หากต้องการจัดการการกําหนดค่าไซต์ของคุณ ให้เลือกการตั้งค่า จากหน้าจอหลัก

#### การแมปผู้ใช้

หากต้องการตรวจสอบสิทธิ์ส่วนเสริม Tableau กับ Tableau Cloud หรือ Server ผู้ใช้ Google จะต้องแมปกับชื่อผู้ใช้ Tableau ที่สอดคล้องกัน สําหรับ Tableau Cloud ชื่อผู้ใช้มักจะตรงกับที่อยู่อีเมล เมื่อเลือกอีเมลจากเมนูดรอปดาวน์ ส่วนเสริมจะใช้อีเมล Google Workspace หลักของผู้ใช้ในการลงชื่อเข้าใช้

อย่างไรก็ตาม หากชื่อผู้ใช้ Tableau ไม่สอดคล้องกับอีเมลหลักของ Google Workspace คุณสามารถใช้แอตทริบิวต์ที่กําหนดเองหรือรหัสภายนอกได้ ส่วนเสริมรองรับวิธีการตรวจสอบสิทธิ์ทางเลือกเหล่านี้โดยรวมแอตทริบิวต์ที่กําหนดเองที่ตรวจพบหรือ ID ภายนอกเป็นตัวเลือกในเมนูดรอปดาวน์การเลือกควบคู่ไปกับตัวเลือกอีเมลมาตรฐานโดยอัตโนมัติ

#### แอตทริบิวต์ที่กําหนดเอง

คุณสร้างแอตทริบิวต์ที่กําหนดเองได้ผ่านคอนโซลผู้ดูแลของ Google ไปที่ส่วนไดเรกทอรี > ผู้ใช้ จากนั้นจากเมนูตัวเลือกเพิ่มเติม ให้เลือกจัดการแอตทริบิวต์ที่กําหนดเอง  
  
![คอนโซลผู้ดูแล Google Workspace พร้อมตัวเลือกเพิ่มเติม จากนั้นเลือกจัดการแอตทริบิวต์ที่กําหนดเอง](/tableau/current/th-th/online/th-th/Img/gworkspace1.png)

กําหนดหมวดหมู่ (สคีมา) และชื่อแอตทริบิวต์โดยการเลือกปุ่มเพิ่มแอตทริบิวต์ที่กําหนดเอง

ตรวจสอบให้แน่ใจว่าได้เลือกการตั้งค่าต่อไปนี้จากเมนูแบบดรอปดาวน์:

ประเภท: ข้อความ

ค่า: ค่าเดี่ยวที่ส่งผล

ผู้ดูแลมีตัวเลือกในการจํากัดการมองเห็นแอตทริบิวต์ที่กําหนดเองนี้ เพื่อให้เข้าถึงได้เฉพาะตนเองและผู้ใช้แต่ละรายเท่านั้น

  
![คอนโซลผู้ดูแลระบบ Google Workspace พร้อมกล่องโต้ตอบสําหรับเพิ่มฟิลด์ที่กําหนดเอง](/tableau/current/th-th/online/th-th/Img/gworkspacecustomfield.png)

หลังจากสร้างแอตทริบิวต์ที่กําหนดเองแล้ว คุณต้องกําหนดค่าให้กับผู้ใช้ส่วนเสริม Tableau ทุกคนสําหรับ Google Workspace

สําหรับการอัปเดตแต่ละรายการ ไปที่หน้าผู้ใช้ของคอนโซลผู้ดูแลระบบของ Google เลือกผู้ใช้ แล้วป้อนค่าในส่วนข้อมูลผู้ใช้ที่ฟิลด์ใหม่ปรากฏขึ้น

หากต้องการจัดการค่าเหล่านี้ในวงกว้างหรือซิงค์กับ Active Directory เราขอแนะนําให้ใช้เครื่องมือ[การซิงค์ไดเรกทอรี](https://knowledge.workspace.google.com/admin/users/get-started-with-directory-sync) หรือคุณจะอัปเดตเหล่านี้โดยอัตโนมัติผ่าน [Google Directory API](https://developers.google.com/workspace/admin/directory/v1/guides/manage-users#update_user) ก็ได้

#### ID ภายนอก

หากคุณตั้งค่าการซิงค์ไดเรกทอรีที่เติม [ID ภายนอก](https://help.tableau.com/current/online/th-th/%3Chttps://developers.google.com/workspace/admin/directory/reference/rest/v1/users#:~:text=%2C work.-,externalIds,-value \(ค่า>) คุณสามารถใช้ซิงค์เหล่านี้ในส่วนเสริมได้ อย่างไรก็ตาม เนื่องจาก Google กําหนดประเภทรหัสภายนอกในตัวเป็นอาร์เรย์ จึงไม่สามารถมองเห็นได้ในส่วนเสริม เนื่องจากอาร์เรย์เหล่านี้อาจมีหลายค่าในลําดับที่แตกต่างกันสําหรับผู้ใช้ที่แตกต่างกัน ส่วนเสริมจึงไม่สามารถระบุได้ว่าจะเลือกค่าใด ด้วยเหตุนี้ ส่วนเสริมจึงถูกจํากัดให้รองรับ ID ภายนอกเฉพาะเมื่อจัดประเภทเป็นประเภทที่กําหนดเองเท่านั้น

#### โดเมน

ส่วนเสริมจะตรวจสอบสิทธิ์กับ Tableau ผ่านปลายทาง [/auth/signin](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_authentication.htm#sign_in) โดยการส่ง JWT โทเค็นนี้มีรายละเอียดแอปที่เชื่อมต่อและชื่อผู้ใช้ Tableau ของผู้ใช้ Google หากต้องการระบุการกําหนดค่าไซต์ที่ถูกต้องสําหรับผู้ใช้แต่ละราย ส่วนเสริมจะใช้แอตทริบิวต์ hostedDomain ที่ API ของ Google ให้มา

เมื่อบันทึกการกําหนดค่าไซต์แล้ว ระบบจะเชื่อมโยงกับโดเมนที่เฉพาะเจาะจง ตัวอย่างเช่น หากผู้ใช้เข้าสู่ระบบในฐานะ someuser@salesforce.com Google API จะบอกส่วนเสริมว่าโดเมนของผู้ใช้คือ salesforce.com จากนั้นส่วนเสริมจะค้นหาการกําหนดค่าไซต์ที่เชื่อมโยงกับโดเมนนั้นเพื่อเติมข้อมูลในเมนูแบบดรอปดาวน์ตัวเลือกไซต์ ซึ่งเป็นกระบวนการที่มีประสิทธิภาพสําหรับลูกค้าประมาณ 95%

ในบางสถานการณ์ ผู้ใช้ปลายทางภายในองค์กรเดียวอาจมีการกระจายไปตามโดเมนต่างๆ เช่น user1@salesforce.com และ user2@tableau.com Google API มาตรฐานไม่มีกลไกในการระบุผู้ใช้เหล่านี้ว่าเป็นส่วนหนึ่งของบริษัทเดียวกัน เว้นแต่จะได้รับสิทธิ์ระดับผู้ดูแลระบบ

เพื่อปรับปรุงกระบวนการนี้ ส่วนเสริมจะดึงโดเมนทั้งหมดที่เชื่อมโยงกับลูกค้าระหว่างการตั้งค่าหรืออัปเดตการกําหนดค่าไซต์ ซึ่งคุณจะสามารถให้รายละเอียดไซต์ Tableau ได้เพียงครั้งเดียวและนําไปใช้กับหลายโดเมนพร้อมกัน รายการตรวจสอบโดเมนจะแสดงเฉพาะโดเมนเพิ่มเติมหากผู้ใช้มีสิทธิ์ที่จําเป็นในการปฏิบัติการเรียก API นั้นและโดเมนเหล่านั้นได้รับการกําหนดไว้ภายใน Google Workspace

**หมายเหตุ:** เฉพาะผู้ดูแลระบบขั้นสูง หรือผู้ใช้ที่มีสิทธิ์การจัดการโดเมน ผู้ใช้มีสิทธิ์อ่านเท่านั้นที่สามารถตั้งค่าส่วนเสริมภายใน Google เอกสาร สไลด์ หรือชีตสําหรับหลายโดเมนได้ เนื่องจากเครื่องมือนี้ต้องมีขอบเขตไดเรกทอรีการดูแลระบบ

## ดูเพิ่มเติม

[Tableau Add-On FAQ บน Github](https://tableau.github.io/tableau-google-workspace-integration/#faq)

[Tableau ส่วนเสริมบน Google Marketplace](https://workspace.google.com/marketplace/app/tableau/1044537977580)

[เพิ่มแอปในรายการที่อนุญาตหรือรายการยกเว้น](https://knowledge.workspace.google.com/admin/apps/manage-the-marketplace-app-allowlist-for-your-organization?hl=en&visit_id=639099932994860105-1044754439&rd=1#add)