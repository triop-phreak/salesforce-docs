---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b67a61478df7385a613fb6d155ba6d7dcbc01d26bec1efcf828e8cf93e56da5
title: ยืนยันการอัปเกรด Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7e5357810f7b99a4dbfb4a22bd6c879d4f81923fed4f108b0638786409cf284
description: Verify that a Tableau Server upgrade was successful.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ยืนยันการอัปเกรด Tableau Server

ใช้งานส่วนต่างๆ ของหัวข้อนี้เพื่อตรวจสอบว่าการอัปเกรดเซิร์ฟเวอร์สำเร็จหรือไม่

## ยืนยันกระบวนการของ Tableau Service

เริ่มกระบวนการยืนยันโดยการเข้าสู่ระบบ TSM โดยใช้บรรทัดคำสั่งและยืนยันสถานะของกระบวนการ Tableau Server

1. เปิดพร้อมท์คำสั่งโดยใช้บัญชีที่เป็นสมาชิกของกลุ่ม `tsmadmin`
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้บรรทัดคำสั่ง โปรดดู [การใช้ tsm CLI](https://help.tableau.com/current/server-linux/th-th/tsm.htm#Using)
2. เรียกใช้คำสั่งต่อไปนี้เพื่อดูสถานะของกระบวนการ Tableau Server ทั้งหมด: `tsm status -v.`

**จะเกิดอะไรขึ้นหากฉันได้รับข้อผิดพลาดการปฏิเสธการเข้าถึงเมื่อพยายามเรียกใช้คำสั่ง TSM**

บัญชีที่คุณใช้เพื่อกำหนดค่าส่วนที่เหลือของการติดตั้งจะต้องเป็นสมาชิกของกลุ่ม `tsmadmin` ที่สร้างขึ้นในช่วงการเริ่มต้นทำงาน หากต้องการดูบัญชีผู้ใช้ในกลุ่ม `tsmadmin` ให้เรียกใช้คำสั่งต่อไปนี้:

`grep tsmadmin /etc/group`

หากบัญชีผู้ใช้ไม่อยู่ในกลุ่มนั้น ให้เรียกใช้คำสั่งต่อไปนี้เพื่อเพิ่มผู้ใช้ในกลุ่ม `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

## ตรวจสอบการตั้งค่าส่วนกลางของ TSM

คุณควรถ่ายภาพหน้าจอของการตั้งค่า TSM Web UI เป็นขั้นตอนของการเตรียมการอัปเกรด [เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/th-th/sign_in_tsm.htm) และเปรียบเทียบการตั้งค่ากับภาพหน้าจอ

## เปิดใช้งานการสมัครรับข้อมูลและการกำหนดเวลา

1. [เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/sign_in_server_admin.htm) ในฐานะผู้ดูแลระบบ Tableau Server
2. ไปยังหน้ากำหนดการสำหรับทั่วทั้งเซิร์ฟเวอร์:
    
    - ใน Tableau Server ที่มีเพียงไซต์เดียว (ค่าเริ่มต้น) ให้คลิกกำหนดการที่หน้าต่างด้านซ้าย
    - ใน Tableau Server ที่มีมากกว่าหนึ่งไซต์ ให้คลิกจัดการทุกไซต์ในเมนูแบบเลื่อนลงที่ด้านบนของหน้าต่างด้านซ้าย แล้วคลิกกำหนดการ
3. ที่หน้ากำหนดการ คลิก เลือกทั้งหมด
4. บนเมนูการดำเนินการ ให้เลือกเปิดใช้งานแล้วจึงคลิกเปิดใช้งานในข้อความแจ้งผลลัพธ์

## ยืนยันการเข้าถึงของผู้ใช้

เข้าสู่ระบบ Tableau Server ด้วยบัญชีผู้ใช้จาก Tableau Desktop และเบราว์เซอร์

หากมี Tableau Server จากนอกองค์กรของคุณ ให้ยืนยันการเชื่อมต่อจากอินเทอร์เน็ต

หากองค์กรของคุณรองรับการเชื่อมต่อบนอุปกรณ์พกพากับ Tableau Server ให้เข้าสู่ระบบเซิร์ฟเวอร์โดยใช้อุปกรณ์พกพา

## ดูเวิร์กบุ๊กที่เผยแพร่

เข้าสู่ระบบ Tableau Server ด้วยบัญชีผู้ใช้และเลือกดูเวิร์กบุ๊กที่เผยแพร่ เปิดเวิร์กบุ๊กเพื่อดูในเบราว์เซอร์

## ตรวจสอบการเผยแพร่เวิร์กบุ๊กและแหล่งข้อมูล

ใช้บัญชีที่มีสิทธิ์อนุญาต Creator เพื่อยืนยันฟังก์ชันการเขียนเว็บเพื่อเชื่อมต่อกับข้อมูล รวมถึงเพื่อสร้างและเผยแพร่เวิร์กบุ๊กและแหล่งข้อมูล:

- [เชื่อมต่อกับข้อมูลในเว็บ](https://help.tableau.com/current/pro/desktop/th-th/creator_connect.htm)
- [เผยแพร่แหล่งข้อมูลบนเว็บ](https://help.tableau.com/current/pro/desktop/th-th/publish_datasource_on_web.htm)
- [อัปโหลดเวิร์กบุ๊กไปยังไซต์ Tableau](https://help.tableau.com/current/pro/desktop/th-th/upload.htm)

## ยืนยัน Tableau Prep Builder

หากองค์กรของคุณกำลังใช้ Tableau Prep Builder ให้ยืนยันว่าคุณสามารถเชื่อมต่อข้อมูล เปิดลำดับงาน และงาน Prep อื่นๆ ได้ ดู[Tableau Prep: เชื่อมต่อข้อมูล](https://help.tableau.com/current/prep/th-th/prep_connect.htm)

## ยืนยันจำนวนออบเจ็กต์ของ Tableau

ในการเตรียมการอัปเกรด คุณควรสังเกตว่ามีจำนวนของโครงการ เวิร์กบุ๊ก มุมมอง แหล่งข้อมูล ผู้ใช้ และกลุ่มเท่าใดในการปรับใช้ของคุณ ยืนยันว่าวัตถุทั้งหมดยังคงปรากฏอยู่

[เข้าสู่ระบบพื้นที่สำหรับผู้ดูแลระบบของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/sign_in_server_admin.htm) ในฐานะผู้ดูแลระบบ Tableau Server

- ตรวจสอบจำนวนโปรเจกต์ เวิร์กบุ๊ก มุมมอง แหล่งข้อมูล
- ยืนยันจำนวนของผู้ใช้และกลุ่ม

## ยืนยันการทำงานของ API

หากองค์กรของคุณปรับใช้หรือพัฒนาเนื้อหาด้วย Tableau API ให้ยืนยันว่าสิ่งเหล่านี้สามารถใช้งานได้

### REST API

ยืนยันการเข้าถึง REST API และการตรวจสอบสิทธิ์โดยเรียกใช้ cURL ตัวอย่างจาก[แบบฝึกสอนการเริ่มใช้งาน: การแนะนำและตั้งค่า](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_get_started_tutorial_intro.htm):

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

เนื้อหาของ signin.xml:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

ตัวอย่างการตอบกลับ:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### การทดสอบความเข้ากันได้

สำหรับฟีเจอร์ที่พัฒนาอื่นๆ ให้ทดสอบความเข้ากันได้เพื่อยืนยันว่า Tableau Server เวอร์ชันที่อัปเกรดจะทำงานกับโซลูชันที่คุณมีได้ตามที่คาด:

- ส่วนขยายของแดชบอร์ด
- JavaScript API สำหรับ Tableau แบบฝัง
- ตัวเชื่อมต่อ ( ตัวเชื่อมต่อข้อมูลเว็บ, Tacos)

ไปที่[การทำความสะอาดหลังอัปเกรด](https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-post-ug-cleanup.htm)