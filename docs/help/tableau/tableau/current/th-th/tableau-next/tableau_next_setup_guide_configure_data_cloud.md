---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da2f6da40bfc5147cdb4addf3e62a6e5c17a00c506ff401a87a5dd7617ed8c37
title: "ขั้นตอนที่ 2: กำหนดค่า Data Cloud และเปิดใช้งาน Tableau Next"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9544fb4ae8db4beef68d56108814671f660bfce5e752f2bbf02c4717ed2b97f
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 2: กำหนดค่า Data Cloud และเปิดใช้งาน Tableau Next

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

**ใครจะทำขั้นตอนนี้** ผู้ดูแล Salesforce หรือผู้ใช้ที่มีชุดสิทธิ์การใช้งานของผู้ดูแล Tableau Next

**เกี่ยวกับขั้นตอนนี้:** Tableau Next ใช้ Data 360 เพื่อโฮสต์และจัดการข้อมูลทั้งหมด หลังจากที่เปิดใช้งานและกำหนดค่าแล้ว ทั้ง Data 360 และ Tableau Next จะต้องมีชุดสิทธิ์ที่มอบให้กับผู้ใช้

**หมายเหตุ:** ขั้นตอนนี้จะกำหนดค่า Data 360 เท่านั้น แต่จะไม่เพิ่มข้อมูลใดๆ ข้อมูลมีความจำเป็นต่อการใช้ Tableau Next และจะมีการเพิ่มเข้ามาในภายหลังในคู่มือนี้

## เปิดใช้งาน Tableau Next ในการตั้งค่า Salesforce

**เหตุผล:** ขั้นตอนนี้จะเปิด Tableau Next ซึ่งจำเป็นก่อนที่คุณจะสามารถเพิ่มสิทธิ์ ฟีเจอร์ และข้อมูล Tableau Next ได้

วิธีการ

1. ในช่องค้นหาด่วนในการตั้งค่า ให้พิมพ์ `Tableau Next` แล้วเลือกการตั้งค่า Tableau Next
2. เปิด Tableau Next
3. จาก Tableau Next ให้เลือกการดูแลระบบจากมุมล่างซ้าย
4. คลิกการตั้งค่า
5. สลับเปิดสวิตช์สำหรับตัวเชื่อมต่อเบต้า

หากเปิดใช้งาน Tableau Next แล้ว อาจเป็นไปได้ว่ามีคนในองค์กรของคุณได้ตั้งค่าประสิทธิภาพทางการตลาดสำหรับ Marketing Cloud แล้ว

## กำหนดชุดสิทธิ์การใช้งาน Data 360 และ Tableau Next ให้กับผู้ใช้

**เหตุผล:** ผู้ใช้ต้องใช้สิทธิ์ทั้ง Data 360 และ Tableau Next เพื่อเข้าถึงข้อมูลใน Tableau Next ชุดสิทธิ์การใช้งาน Tableau Next ที่แตกต่างกันจะแมปกับชุดสิทธิ์ Data 360 ที่จำเป็น และควบคุมสิ่งที่ผู้ใช้สามารถทำได้ใน Tableau Next และ Data 360 ในขั้นตอนนี้ คุณจะต้องกำหนดผู้ใช้ทั้งชุดสิทธิ์การใช้งาน Tableau Next และ Data 360

หากต้องการข้อมูลเกี่ยวกับใบอนุญาตที่จำเป็นสำหรับชุดสิทธิ์เหล่านี้ โปรดดู [ชุดสิทธิ์การใช้งาน Tableau Next และใบอนุญาต](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5)

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">ชุดสิทธิ์การใช้งาน <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">คำอธิบายชุดสิทธิ์การใช้งาน <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">ข้อกำหนดชุดสิทธิ์ Data 360</td></tr><tr><td>ผู้ดูแล Tableau แบบไม่จำกัด</td><td>อนุญาตให้เข้าถึงการตั้งค่า <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> และแก้ไขสิทธิ์เข้าถึงฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ในสภาพแวดล้อมการใช้งานจริง สิทธิ์เข้าถึงประกอบด้วยข้อมูลวิเคราะห์เชิงลึกและปริมาณงานการวิเคราะห์เชิงเอเจนต์แบบไม่จำกัด</td><td>สถาปนิก Data Cloud</td></tr><tr><td>นักวิเคราะห์แพลตฟอร์ม Tableau แบบไม่จำกัด</td><td>อนุญาตให้แก้ไขการเข้าถึงฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ในองค์กรที่ใช้งานจริง สิทธิ์เข้าถึงประกอบด้วยข้อมูลวิเคราะห์เชิงลึกและปริมาณงานการวิเคราะห์เชิงเอเจนต์แบบไม่จำกัด</td><td>สถาปนิก Data Cloud</td></tr><tr><td>นักวิเคราะห์แบบ Self-service ของ Tableau แบบไม่จำกัด</td><td>อนุญาตให้แก้ไขการเข้าถึงฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ในองค์กรส่วนบุคคลและการเข้าถึงแบบดูอย่างเดียวในองค์กรที่ใช้งานจริง สิทธิ์เข้าถึงประกอบด้วยข้อมูลวิเคราะห์เชิงลึกและปริมาณงานการวิเคราะห์เชิงเอเจนต์แบบไม่จำกัด</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>ผู้ใช้แบบ Self-service ของ Tableau แบบไม่จำกัด</td><td>อนุญาตให้เข้าถึงฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> แบบดูอย่างเดียว สิทธิ์เข้าถึงประกอบด้วยข้อมูลวิเคราะห์เชิงลึกและปริมาณงานการวิเคราะห์เชิงเอเจนต์แบบไม่จำกัด</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>ผู้ใช้ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> (ไม่จำกัด)</td><td>ผู้ใช้สามารถดูแดชบอร์ด พื้นที่ทำงาน และเมตริก <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ได้ สิทธิ์เข้าถึงประกอบด้วยข้อมูลวิเคราะห์เชิงลึกและปริมาณงานการวิเคราะห์เชิงเอเจนต์แบบไม่จำกัด</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>ผู้ดูแล <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>ผู้ใช้สามารถตั้งค่า <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> และกำหนดสิทธิ์ของผู้ใช้ และมีสิทธิ์แก้ไขไปยังฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ในสภาพแวดล้อมการใช้งานจริง</td><td>สถาปนิก Data Cloud</td></tr><tr><td>นักวิเคราะห์แพลตฟอร์ม <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>ผู้ใช้มีสิทธิ์แก้ไขฟีเจอร์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ในสภาพแวดล้อมการใช้งานจริง</td><td>สถาปนิก Data Cloud</td></tr><tr><td>นักวิเคราะห์แบบ Self-Service <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>ผู้ใช้สามารถดูแดชบอร์ด พื้นที่ทำงาน และเมตริก <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ได้</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>ผู้ใช้ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>ผู้ใช้สามารถดูแดชบอร์ด พื้นที่ทำงาน และเมตริก <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ได้</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>ผู้ใช้แบบจำกัด <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>ผู้ใช้มีสิทธิ์เข้าถึงแอปอัจฉริยะของ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> แบบอ่านอย่างเดียว</td><td>ผู้ใช้ Data Cloud</td></tr><tr><td>แอปที่รวม <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>. ผู้ใช้สามารถดูการวิเคราะห์ <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> ที่รวมชุดไว้ล่วงหน้าได้</td><td>ผู้ใช้ Data Cloud</td></tr></tbody></table>

วิธีการ

ก่อนที่คุณจะมอบหมายสิทธิ์ ให้สร้างรายชื่อผู้ใช้และใช้ตารางด้านบนเพื่อกำหนดว่าชุดสิทธิ์การใช้งาน Tableau Next ใดและชุดสิทธิ์การใช้งาน Data Cloud ที่สอดคล้องกันที่ผู้ใช้แต่ละรายต้องการ

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์ `Users` aและเลือกผู้ใช้
2. เลือกผู้ใช้แล้วคลิกการมอบหมายชุดสิทธิ์
3. คลิกแก้ไขการมอบหมาย
4. เลือกชุดสิทธิ์การใช้งาน Tableau Next สำหรับผู้ใช้นั้นจากตารางด้านบน
5. เลือกชุดสิทธิ์ Data Cloud สถาปนิก แล้วคลิกเพิ่ม
6. เลือกชุดสิทธิ์การใช้งานผู้ดูแล Tableau Next หรือ ผู้ดูแล Tableau Next แบบไม่จำกัด แล้วคลิกเพิ่ม
7. บันทึกงานของคุณ

ทำซ้ำขั้นตอนนี้สำหรับผู้ใช้แต่ละคนในรายการของคุณ

### เพิ่มผู้ใช้ตามชุดสิทธิ์

หากคุณต้องการกำหนดสิทธิ์ให้กับผู้ใช้จำนวนมาก คุณสามารถเพิ่มผู้ใช้หลายคนในชุดสิทธิ์พร้อมกันได้ ในการดำเนินการนี้ คุณต้องจัดกลุ่มผู้ใช้ตามชุดสิทธิ์ที่พวกเขาต้องการใน Tableau Next และ Data 360 จากนั้นเพิ่มผู้ใช้เหล่านั้นลงในทั้งชุดสิทธิ์การใช้งานของนักวิเคราะห์แพลตฟอร์ม Tableau Next และสถาปนิก Data Cloud

1. จากส่วนการตั้งค่า ในช่องค้นหาด่วน ให้พิมพ์ `Permission`แล้วเลือกชุดสิทธิ์
2. เลือกชุดสิทธิ์การใช้งาน Tableau Next ที่เหมาะสม
3. คลิกจัดการการมอบหมาย
4. คลิกเพิ่มการมอบหมาย
5. เลือกผู้ใช้อย่างน้อยหนึ่งรายโดยทำเครื่องหมายที่ช่องถัดจากชื่อผู้ใช้
6. คลิกมอบหมาย
7. ทำตามขั้นตอนเหล่านี้อีกครั้งสำหรับผู้ใช้รายเดิม โดยเลือกชุดสิทธิ์ Data Cloud ที่เหมาะสม

## เรียบร้อยแล้ว!

ขอแสดงความยินดี! ตอนนี้คุณมี Data Cloud และ Tableau Next ในองค์กร Salesforce และผู้ใช้ที่มีสิทธิ์ Data Cloud และ Tableau Next แล้ว คุณจะต้องเพิ่มข้อมูลไปยัง Data Cloud ในขั้นตอนถัดไป ดำเนินการต่อในขั้นตอนถัดไปเพื่อกำหนดค่าฟีเจอร์ที่ทำให้ Tableau Next โดดเด่น

_ดำเนินการต่อไปยัง_ [ขั้นตอนที่ 3: เปิดใช้งาน Generative AI](https://help.tableau.com/current/tableau-next/th-th/tableau_next_setup_guide_enable_gen_ai.htm)

## ทรัพยากร

- [Data Cloud ชุดสิทธิ์](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [การกำหนดค่าแหล่งข้อมูลใน Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [ชุดสิทธิ์การใช้งานและใบอนุญาต Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) และ[กำหนดชุดสิทธิ์การใช้งาน Tableau Next ให้กับผู้ใช้](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- วิดีโอ: [การตั้งค่าผู้ดูแล Tableau Next](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)