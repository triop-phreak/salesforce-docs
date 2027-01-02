---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14ba876d7df1bf81be24c24d693b4cd2171cc0a3414132e3d5baac4f232b1cc2
title: ผสานรวมการคาดการณ์ Einstein Discovery ใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3573e1ba35f48ba312c2fee22166638c66e4e34124574d974574e3d38d5e92dd
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ผสานรวมการคาดการณ์ Einstein Discovery ใน Tableau

แสดงการคาดการณ์แบบไดนามิกจาก Einstein Discovery ในมุมมองและแดชบอร์ดใน Tableau ของคุณ ใน Tableau 2021.1 หรือใหม่กว่า คุณสามารถเข้าถึงพลังการคาดการณ์ Einstein Discovery ได้ด้วยวิธีการเหล่านี้:

- เชื่อมต่อกับ[ส่วนขยายการวิเคราะห์ Einstein Discovery](#Analytic) เพื่อตอบโต้กับแบบจำลองแบบคาดการณ์ที่ขับเคลื่อนด้วย Einstein Discovery จาก Tableau
- ฝังการคาดการณ์ในเวิร์กบุ๊กของ Tableau โดยการวาง[สคริปต์การคำนวณตารางจาก Einstein Discovery](#Access) ที่สร้างไว้ลงในฟิลด์ที่คำนวณใน Tableau
- มอบการคาดการณ์แบบไดนามิกออนดีมานด์แก่ผู้ใช้โดยอิงจากข้อมูล Tableau ของผู้ใช้ที่ใช้[ส่วนขยายของแดชบอร์ด Einstein Discovery](#Einstein)
- ใน Tableau Prep [ให้เพิ่มขั้นตอนการคาดการณ์ Einstein Discovery ไปยังโฟลว์](https://help.tableau.com/current/prep/th-th/prep_predictions.htm) เพื่อช่วยให้ผลลัพธ์โฟลว์ของคุณสมบูรณ์ยิ่งขึ้นด้วยการคาดการณ์ โดยสามารถเลือกใช้การปรับปรุงและปัจจัยสำคัญได้

**หมายเหตุ**: โปรดดูข้อมูลเบื้องต้นเกี่ยวกับ Einstein Discovery ใน Tableau ที่หน้า [Einstein Discovery ใน Tableau](https://www.tableau.com/th-th/products/add-ons/einstein-discovery) และ[การสาธิต](https://www.tableau.com/th-th/learn/webinars/einstein-discovery-tableau-demo)บน[tableau.com](https://www.tableau.com/th-th/)

## Einstein Discovery คืออะไร

Einstein Discovery คือเครื่องมือวิเคราะห์ที่เสริมการวิเคราะห์ข้อมูลด้วยความสามารถของปัญญาประดิษฐ์โดยใช้แบบจำลองการเรียนรู้ของเครื่องและการวิเคราะห์สถิติที่ครอบคลุม Einstein Discovery จะค้นหาข้อมูลหลายล้านแถวอย่างรวดเร็วเพื่อดูความสัมพันธ์ที่สำคัญ คาดการณ์ผลลัพธ์ และแนะนำวิธีปรับปรุงผลลัพธ์ที่คาดการณ์เหล่านั้น

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Einstein Discovery โปรดดูเส้นทาง[รับข้อมูลเชิงลึกเกี่ยวกับ Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) ใน [จุดเริ่มต้น](https://trailhead.salesforce.com/en/home)

**หมายเหตุ**: Einstein Discovery ใน Tableau ขับเคลื่อนโดย [salesforce.com](Https://www.salesforce.com/) หากต้องการทราบข้อกำหนดที่เกี่ยวข้อง โปรดศึกษาข้อตกลงของคุณกับ [salesforce.com](Https://www.salesforce.com/)

## ข้อกำหนดสำหรับการเข้าถึง

หากต้องการกำหนดค่าและใช้การคาดการณ์ของ Einstein Discovery ใน Tableau คุณและทุกคนที่จะดูการคาดการณ์ในเวิร์กบุ๊ก Tableau จะต้องมีใบอนุญาต สิทธิ์การเข้าถึง และสิทธิ์บางรายการใน Salesforce และ Tableau

#### ข้อกำหนดของ Salesforce

รองรับการผสานรวม Tableau กับ Einstein Discovery ใน Tableau เวอร์ชัน 21.1 หรือใหม่กว่า การผสานรวมจำเป็นต้องมี:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">ข้อกำหนด</th><th class="table--plain" style="text-align: left;">คำอธิบาย</th></tr></thead><tbody><tr><td class="table--plain"><p><b>ใบอนุญาต Salesforce</b></p></td><td class="table--plain"><p>ใบอนุญาตรายการใดรายการหนึ่งต่อไปนี้</p><ul><li>Einstein Discovery ในใบอนุญาต Tableau</li><li>ใบอนุญาต Tableau CRM Plus</li><li>ใบอนุญาต Einstein Predictions</li></ul><p>ใบอนุญาตเหล่านี้พร้อมให้บริการโดยมีค่าใช้จ่ายเพิ่มเติม</p></td></tr><tr><td class="table--plain"><p><b>บัญชีผู้ใช้ Salesforce</b></p></td><td class="table--plain"><p>บัญชีที่มีการกำหนดค่าให้เข้าถึง Einstein Discovery</p><p>หากคุณใช้ Einstein Discovery ในใบอนุญาต Tableau บัญชีผู้ใช้ของคุณต้องได้รับมอบหมายสิทธิ์ระบบ<b>ดูคำแนะนำของ Einstein Discovery ผ่าน Connect API</b></p><p>หากใช้ใบอนุญาต Tableau CRM Plus หรือใบอนุญาต Einstein Predictions</p><ul><li>หากต้องการรับการคาดการณ์โดยใช้การคาดการณ์ Einstein Discovery ที่ปรับใช้แล้ว บัญชีต้องได้รับมอบหมายสิทธิ์ระบบ<b>ดูคำแนะนำ Einstein Discovery</b></li><li>หากต้องการสร้าง ปรับใช้ และจัดการการคาดการณ์ใน Einstein Discovery บัญชีต้องได้รับมอบหมาย<b>สิทธิ์จัดการ Einstein Discovery</b></li></ul><p>หากต้องการกำหนดค่าบัญชีผู้ใช้ โปรดดูหัวข้อ<a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="ลิงก์ไปยังหัวข้อความช่วยเหลือเกี่ยวกับการตั้งค่า Einstein Discovery ในความช่วยเหลือเกี่ยวกับ Salesforce" alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">ตั้งค่า Einstein Discovery</a> ในความช่วยเหลือเกี่ยวกับ Salesforce</p></td></tr><tr><td class="table--plain"><p><b>การตั้งค่าผู้ดูแลระบบ</b></p></td><td class="table--plain"><p>ผู้ดูแลระบบ Salesforce จะต้องทำสิ่งต่อไปนี้</p><ul><li><b>ส่วนขยายการวิเคราะห์</b>: กำหนดค่า Salesforce เพื่อ <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">สร้างแอปที่เชื่อมต่อ</a> สำหรับ Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">พื้นฐาน</a>) จำเป็นสำหรับ Tableau Server เท่านั้น</li><li><b>ส่วนขยายของแดชบอร์ด</b>: เพิ่ม Tableau Server หรือโดเมนเว็บไซต์ Tableau Cloud ไปยังรายการที่อนุญาตสำหรับกลไกการแชร์ทรัพยากรข้ามโดเมน (CORS) ของ Salesforce</li></ul></td></tr></tbody></table>

#### ข้อกำหนดของ Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">ข้อกำหนด</th><th class="table--plain" style="text-align: left;">คำอธิบาย</th></tr></thead><tbody><tr><td class="table--plain"><p><b>ใบอนุญาตและสิทธิ์ของ Tableau</b></p></td><td class="table--plain"><p>ผู้เขียนที่ต้องกำหนดค่าส่วนขยายของแดชบอร์ด Einstein Discovery จำเป็นต้องมีใบอนุญาตและสิทธิ์ Creator หรือ Explorer ที่อนุญาตให้ผู้เขียนแก้ไขและบันทึกเวิร์กบุ๊กได้</p><p>Creator, Explorer และ Viewer จำเป็นต้องเข้าสู่ระบบบัญชีองค์กรของ Salesforce เพื่อเข้าถึงการคาดการณ์ในส่วนขยายของแดชบอร์ด Einstein Discovery ใน Tableau</p></td></tr><tr><td class="table--plain"><p><b>บัญชีผู้ใช้ Tableau</b></p></td><td class="table--plain"><p>ใน Tableau Cloud และ Tableau Server ผู้ใช้สามารถบันทึกข้อมูลเข้าสู่ระบบบัญชีผู้ใช้ Salesforce รวมถึงบัญชีผู้ใช้ Tableau</p></td></tr><tr><td class="table--plain"><p><b>การตั้งค่าผู้ดูแลระบบ</b></p></td><td class="table--plain"><p>ผู้ดูแลระบบ Tableau Server จำเป็นต้องกำหนดค่า Tableau Server สำหรับ Oauth (เปิดใช้งานการเข้าถึงการคาดการณ์จาก Tableau) หากต้องการข้อมูลเพิ่มเติม โปรดดู <a href="https://help.tableau.com/current/server/th-th/config_einstein_extensions.htm" target="_blank">กำหนดค่าการผสานรวม Einstein Discovery</a> ในส่วนความช่วยเหลือของ Tableau Server</p><p>หากต้องการให้ผู้ใช้เห็นการคาดการณ์ในการคำนวณตารางที่เผยแพร่ ผู้ดูแลระบบ Tableau Server ต้องเปิดใช้งานส่วนขยายการวิเคราะห์สำหรับไซต์ หากต้องการข้อมูลเพิ่มเติม โปรดดู <a href="https://help.tableau.com/current/server/th-th/config_r_tabpy.htm" target="_blank">กำหนดค่าการเชื่อมต่อกับส่วนขยายการวิเคราะห์</a>ในส่วนความช่วยเหลือของ Tableau Server</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่า Tableau Server ที่<a href="https://help.tableau.com/current/server/th-th/config_einstein_extensions.htm" target="_blank">กำหนดค่าการผสานรวม Einstein Discovery (Tableau Server)</a></p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่า Tableau Cloud ที่<a href="https://help.tableau.com/current/online/th-th/config_einstein_extensions.htm" target="_blank">กำหนดค่าการผสานรวม Einstein Discovery (Tableau Cloud)</a></p></td></tr></tbody></table>

## การสนับสนุนส่วนขยายการวิเคราะห์สำหรับการคาดการณ์ Einstein Discovery

Einstein Discovery ใน Tableau มอบการคาดการณ์ที่น่าเชื่อถือและใช้งานง่าย รวมถึงการพัฒนาต่างๆ จาก Einstein Discovery ให้แก่ผู้ใช้ Tableau ทุกคนทั่วทั้งองค์กรของคุณ ผู้เขียนเวิร์กบุ๊กสามารถสร้างและแชร์การแสดงเป็นภาพและแดชบอร์ดที่ผสานรวมการคาดการณ์แบบไดนามิกจากแบบจำลองแบบคาดการณ์ที่ปรับใช้ใน [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) ของ Salesforce ได้

ผู้เขียนตั้งค่าส่วนขยายการวิเคราะห์ Einstein Discovery สำหรับการใช้ในเวิร์กบุ๊ก จากนั้นสามารถฝังการคาดการณ์ที่ขับเคลื่อนด้วย Einstein Discovery ได้โดยตรงใน Tableau โดยใช้ฟิลด์ที่คำนวณ

![กล่องโต้ตอบพร้อมข้อความเพื่อเชื่อมต่อกับ Einstein Discovery](/tableau/current/th-th/pro/desktop/th-th/Img/external_analytics_05.png)

### การเข้าถึงการคาดการณ์ Einstein Discovery ในฟิลด์ที่คำนวณของ Tableau

ด้วย Tableau ที่เชื่อมต่อกับส่วนขยายการวิเคราะห์ Einstein Discovery คุณจึงฝังการคาดการณ์โดยตรงในฟิลด์ที่คำนวณได้ ใน Salesforce ให้ใช้ Model Manager เพื่อสร้างสคริปต์การคำนวณตาราง Tableau อัตโนมัติ แล้ววางสคริปต์ดังกล่าวลงในฟิลด์ที่คำนวณเพื่อใช้ในเวิร์กบุ๊ก Tableau สคริปต์การคำนวณตารางจะเข้าถึงแบบจำลองแบบคาดการณ์ที่ปรับใช้ใน Salesforce โดยการเรียก ID การคาดการณ์และส่งผ่านข้อมูลที่จำเป็นสำหรับแบบจำลองดังกล่าว

![ตัวอย่างโค้ดที่แสดงสคริปต์ซึ่งกำหนดแบบจำลองการทำนายสำหรับการส่งมอบตรงเวลา](/tableau/current/th-th/pro/desktop/th-th/Img/EDpredictions_calcfieldscript.png)

คุณสามารถสร้างการแสดงเป็นภาพที่มีประสิทธิภาพการคาดการณ์มากขึ้นใน Tableau Desktop, Tableau Cloud หรือ Tableau Server หรือเผยแพร่ไปยังเว็บได้

โปรดดูรายละเอียดเพิ่มเติมที่ [Einstein Discovery](https://help.tableau.com/current/pro/desktop/th-th/r_connection_manage.htm#Einstein2) ในส่วน[ส่งนิพจน์ด้วยส่วนขยายการวิเคราะห์](https://help.tableau.com/current/pro/desktop/th-th/r_connection_manage.htm)

## ส่วนขยายของแดชบอร์ด Einstein Discovery ใน Tableau

ผสานรวมการคาดการณ์แบบออนดีมานด์ที่ตีความได้จาก Einstein Discovery ในแดชบอร์ด Tableau ผู้เขียนสร้างเวิร์กชีตและแดชบอร์ด แล้วจากนั้นกำหนดค่าส่วนขยายของแดชบอร์ด Einstein Discovery เพื่อใช้คำจำกัดความการคาดการณ์ Einstein Discovery ที่เลือกไว้ ซึ่งใช้ข้อมูลต้นทางที่พร้อมใช้งานในแดชบอร์ดที่ได้มาจากการคาดการณ์ Viewer และผู้ใช้แดชบอร์ดสามารถคลิกเครื่องหมายที่แตกต่างกันในการแสดงเป็นภาพของ Tableau เพื่อค้นหาการคาดการณ์ได้

![ตัวอย่างแดชบอร์ดที่มีการคาดการณ์จาก Einstein Discovery](/tableau/current/th-th/pro/desktop/th-th/Img/EDpredictions_dashext_intro.gif)

หากต้องการข้อมูลเพิ่มเติม โปรดดู [สำรวจการคาดการณ์ใน Tableau ด้วยส่วนขยายของแดชบอร์ด Einstein Discovery](https://help.tableau.com/current/pro/desktop/th-th/einstein_discovery_dashboard_extension.htm)

## บทความอื่นๆ ในส่วนนี้