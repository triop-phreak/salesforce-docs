---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a89d89895a42ae0a9744e0f2ec8206e2307bdb6bdb2f41e82743e8abdadc9151
title: ขั้นตอนที่ 1 เชื่อมต่อกับตัวอย่างแหล่งข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3e5b81d824bcfcbff131dae7c280fa51ce97e1ee8aef8b7eb185e0b60f054b1
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 1: เชื่อมต่อกับข้อมูลของคุณ

ผู้จัดการของคุณให้คุณดูยอดขายและผลกำไรทั้งหมดของบริษัท และระบุส่วนสำคัญที่ต้องปรับปรุง คุณมีข้อมูลมากมาย แต่คุณไม่แน่ใจว่าต้องเริ่มตรงไหน คุณตัดสินใจที่จะเริ่มต้นด้วยการดาวน์โหลด Tableau Desktop Free Edition

สำหรับแหล่งข้อมูลและวิดีโอที่เกี่ยวข้อง โปรดดู[การเชื่อมต่อข้อมูลด้วย Tableau Desktop](https://www.tableau.com/th-th/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)

## เปิด Tableau Desktop และเริ่ม

สิ่งแรกที่คุณเห็นหลังจากเปิด Tableau Desktop คือ [หน้าเริ่มต้น](https://help.tableau.com/current/pro/desktop/th-th/environment_startpage.htm) ในหน้านี้ คุณจะเลือกตัวเชื่อมต่อที่ Tableau จําเป็นสําหรับเข้าถึงข้อมูลของคุณ

![หน้าเริ่มต้นของ Tableau](/tableau/current/th-th/guides/get-started-tutorial/th-th/Img/gs_Connect1.png)

หน้าเริ่มต้นมีตัวเลือกมากมายให้คุณเลือก ดังนี้

**1.** **ไอคอน Tableau** คลิก ![ไอคอนโลโก้ Tableau](/tableau/current/th-th/guides/get-started-tutorial/th-th/Img/gs_Connect2.png) ที่ด้านซ้ายบนของหน้าใดก็ได้เพื่อสลับระหว่างหน้าเริ่มต้นและพื้นที่ทำงานการเขียน

**2.** **แผงเชื่อมต่อ**

- เชื่อมต่อกับข้อมูลที่เก็บไว้ในไฟล์ เช่น Microsoft Excel, PDF, ไฟล์เชิงพื้นที่ และอื่นๆ
- เชื่อมต่อกับข้อมูลในแพลตฟอร์มที่อยู่บนเซิร์ฟเวอร์ เช่น Google ไดรฟ์, Amazon Redshift, Oracle หรือแหล่งข้อมูลที่เผยแพร่ใน Tableau Cloud หรือ Tableau Server
- เชื่อมต่อกับแหล่งข้อมูลที่คุณเคยเชื่อมต่อก่อนหน้านี้

Tableau รองรับความสามารถในการเชื่อมต่อกับข้อมูลหลากหลายประเภทที่จัดเก็บไว้ในพื้นที่ที่หลากหลาย แผง เชื่อมต่อ แสดงรายการสถานที่ที่พบบ่อยที่สุด ที่คุณอาจต้องการเชื่อมต่อ หรือคลิกลิงก์ เพิ่มเติม เพื่อดูตัวเลือกเพิ่มเติม สำหรับข้อมูลเพิ่มเติมในการเชื่อมต่อแหล่งข้อมูล โปรดดู [ไลบรารีการเรียนรู้](https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-next.htm) สำหรับแบบฝึกสอน

**3.** เริ่มต้นใช้งาน**แดชบอร์ดแบบด่วน**: เทมเพลตที่สร้างไว้ล่วงหน้าที่คุณสามารถเชื่อมต่อกับข้อมูลของคุณเองได้

**4.** เริ่มต้นใช้งาน**ตัวอย่างเวิร์กบุ๊ก**: ตัวอย่างเวิร์กบุ๊กที่มาพร้อมกับ Tableau Desktop

**5.** **เปิด**: เวิร์กบุ๊กที่เปิดล่าสุด

**6.** **ค้นพบ**: แหล่งข้อมูลเพิ่มเติม

ในแผงเชื่อมต่อในส่วนแหล่งข้อมูลที่บันทึกไว้ ให้คลิก**ตัวอย่าง - Superstore** เพื่อเชื่อมต่อกับตัวอย่างชุดข้อมูล Superstore มีข้อมูลเกี่ยวกับผลิตภัณฑ์ ลูกค้า และยอดขายที่คุณสามารถใช้เพื่อค้นหาด้านสำคัญที่ต้องปรับปรุงภายในบริษัทค้าปลีกที่สมมติขึ้นได้

หากคุณต้องการดาวน์โหลดชุดข้อมูล Superstore ชุดข้อมูลดังกล่าวจะอยู่ในหน้า[ตัวอย่างข้อมูล Tableau Public](https://public.tableau.com/th-th/app/learn/sample-data) จากนั้นจึงใช้ตัวเชื่อมต่อ Microsoft Excel

![ตัวอย่าง - Superstore แสดงอยู่ใต้ “บันทึกแหล่งข้อมูล”](/tableau/current/th-th/guides/get-started-tutorial/th-th/Img/gs_Connect_Superstore.png)

หลังจากที่คุณเลือก **ตัวอย่าง - Superstore** แล้ว หน้าจอของคุณจะมีหน้าตาแบบนี้:

![เวิร์กชีตเปล่า](/tableau/current/th-th/guides/get-started-tutorial/th-th/Img/gs_Connect4.png)

เรียนรู้เพิ่มเติม: Tableau กำลังทำอะไรกับข้อมูลของคุณ

หลังจากที่คุณเชื่อมต่อกับข้อมูลของคุณ Tableau ทำสิ่งต่อไปนี้

- เปิดเวิร์กชีตใหม่ ซึ่งเป็นกระดานเปล่าที่คุณสามารถสร้างมุมมองแรกของคุณได้
- แสดงแหล่งข้อมูลที่คุณเชื่อมต่อ หากคุณใช้งานหลายแหล่งข้อมูล คุณจะเห็นรายการแหล่งข้อมูลที่นี่
- เพิ่มคอลัมน์จากแหล่งข้อมูลของคุณไปที่แผง **ข้อมูล** ทางด้านซ้าย คอลัมน์จะถูกเพิ่มเข้าไปเป็นฟิลด์
- จัดประเภทข้อมูลของคุณโดยอัตโนมัติ (เช่น วันที่ ตัวเลข สตริง และอื่นๆ) และบทบาท (มิติข้อมูล หรือ การวัดผล) (เราจะพูดถึงคำเหล่านี้ในภายหลัง)

หากคุณต้องการดูรายละเอียดเพิ่มเติมเกี่ยวกับข้อมูลของคุณ คุณสามารถเลือกหน้า **แหล่งข้อมูล** ได้ที่มุมด้านซ้ายล่าง ในหน้านี้ คุณสามารถดู 1,000 แถวแรกของข้อมูลของคุณได้ และนักวิเคราะห์บางคนก็ดีใจมากๆ เพราะสามารถจัดเรียงหรือซ่อนฟิลด์ แยกฟิลด์ออกเป็นหลายคอลัมน์ และเปลี่ยนชื่อส่วนหัวของคอลัมน์ได้ทั้งหมดโดยไม่ปรับเปลี่ยนข้อมูลดั้งเดิม สิ่งที่เกิดขึ้นใน Tableau จะอยู่ใน Tableau ข้อมูลของคุณยังปลอดภัย

หากคุณไปที่หน้า **แหล่งข้อมูล** เพื่อตรวจสอบรายละเอียด เพียงคลิกที่แท็บ **ชีต1** เพื่อกลับมาที่จุดเริ่มต้นของคุณ

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับหน้าแหล่งข้อมูล โปรดดู [ไลบรารีการเรียนรู้](https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-next.htm)

เรียนรู้เพิ่มเติม: เตรียมข้อมูลของคุณ

เมื่อคุณเชื่อมต่อข้อมูลของคุณ คุณอาจต้องมีการเตรียมการก่อนการเชื่อมต่อใน Tableau เพราะ Tableau ตั้งสมมติฐานเกี่ยวกับข้อมูลของคุณเพื่อให้สามารถแสดงได้อย่างเหมาะสมให้คุณทำงานได้

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับการเตรียมข้อมูลของคุณ โปรดดู [ไลบรารีการเรียนรู้](https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-next.htm)

ดำเนินการต่อไปที่ [ขั้นตอนที่ 2: ลากแล้ววางเพื่อดูการแสดงผลแรก](https://help.tableau.com/current/guides/get-started-tutorial/th-th/get-started-tutorial-drag.htm)