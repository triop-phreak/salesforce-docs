---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e45925913bb56d826059cf2d3c9376d5f6fb4bec8576556fd238cfff903f0de4
title: เกี่ยวกับ Data Management
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79ccf1d5103298b81c467b10c8b1c077613196b5a64ddce8dd592e1568bd70a7
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Data Management

**สำคัญ:** ตั้งแต่ 16 กันยายน 2024 เป็นต้นไป Data Management จะไม่พร้อมใช้งานเป็นตัวเลือกเสริมอิสระอีกต่อไป ความสามารถ Data Management จะใช้งานได้เฉพาะในกรณีที่คุณซื้อ Data Management ไว้ก่อนหน้านี้ หรือหากคุณซื้อใบอนุญาตบางรายการ ไม่ว่าจะเป็น Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle (มีให้สำหรับ Tableau Cloud) หรือ Tableau Enterprise หรือ Tableau Server+ (มีให้สำหรับ Tableau Server)

Data Management คือชุดฟีเจอร์และความสามารถที่ช่วยให้ลูกค้าจัดการเนื้อหาและข้อมูลของ Tableau ในสภาพแวดล้อม Tableau Server หรือ Tableau Cloud ได้

ตั้งแต่ Tableau Server 2019.1 และ Tableau Cloud 2019.3 เป็นต้นไป Tableau Prep Conductor พร้อมใช้งานในการกำหนดเวลาและตรวจสอบโฟลว์

ตั้งแต่ใน Tableau 2019.3 จะมีการเพิ่มTableau Catalog ไว้ใน Data Management, ทำให้มีฟีเจอร์เพิ่มเติมที่หลากหลายสำหรับคุณในพื้นที่การจัดการข้อมูลคุณสามารถใช้ Tableau Catalog เพื่อค้นหาข้อมูล ดูแลจัดการแอสเซทข้อมูล สื่อสารเรื่องคุณภาพข้อมูล ทำการวิเคราะห์ผลกระทบ และติดตามความเกี่ยวพันของข้อมูลที่ใช้ในเนื้อหา Tableau ได้

ตั้งแต่ใน Tableau 2021.4 จะมีการเพิ่มฟีเจอร์การกำกับดูแลและความปลอดภัยเพิ่มเติมใน Data Management: นโยบายการเชื่อมต่อแบบเสมือนและด้านข้อมูลคุณสามารถสร้างสิ่งนี้โดยใช้ตัวแก้ไขการเชื่อมต่อแบบเสมือนได้:

- การเชื่อมต่อแบบเสมือนที่ให้จุดเชื่อมต่อส่วนกลางไปยังข้อมูล
- นโยบายข้อมูลที่จะปรับใช้การรักษาความปลอดภัยระดับแถวที่ระดับการเชื่อมต่อ

## ฟีเจอร์ Data Management

ตารางต่อไปนี้แสดงรายการฟีเจอร์สำหรับ Data Management รวมถึง Tableau Catalog, Tableau Prep Conductor, การเชื่อมต่อแบบเสมือน และนโยบายข้อมูล

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>ฟีเจอร์</strong></th><th colspan="2">คำอธิบาย</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/th-th/dm_perms_assets.htm#perms" class="xref">สิทธิ์ต่อเมตาดาต้า</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> ช่วยให้คุณควบคุมได้ว่าใครสามารถดูและจัดการแอสเซทภายนอกได้ และเมตาดาต้าใดที่จะแสดงผ่านความเกี่ยวพันโดยการตั้งค่าสิทธิ์</td></tr><tr><td>ขยายประสบการณ์การเชื่อมต่อ - การค้นหาข้อมูล</td><td colspan="2">ไม่ว่าคุณจะเขียนในเว็บหรือใน <a href="https://help.tableau.com/current/pro/desktop/th-th/examples_tableauserver.htm" target="_blank">Tableau Desktop</a> ขณะนี้คุณก็สามารถค้นหาและเชื่อมต่อกับฐานข้อมูลและตารางที่เฉพาะเจาะจงที่ใช้โดยแหล่งข้อมูลและเวิร์กบุ๊กที่เผยแพร่บนไซต์ <a href="https://help.tableau.com/current/server/th-th/creator_connect.htm" target="_blank">Tableau Server</a> หรือ <a href="https://help.tableau.com/current/online/th-th/creator_connect.htm" target="_blank">Tableau Cloud</a> ของคุณได้แล้ว</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/search.htm">การค้นหาแบบขยาย</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> จะขยายการค้นหาเพื่อรวมผลลัพธ์ตามคอลัมน์ ฐานข้อมูล และตาราง</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/tags.htm" target="_blank">แท็กแอสเซทภายนอก</a></td><td colspan="2">คุณสามารถจัดหมวดหมู่รายการบน Tableau Server และ Tableau Cloud ด้วยแท็ก ซึ่งช่วยให้ผู้ใช้สามารถกรองแอสเซทภายนอกได้ (ฐานข้อมูล ไฟล์ ตาราง และคอลัมน์)</td></tr><tr><td><a href="https://help.tableau.com/current/server/th-th/datasource_certified.htm" target="_blank">รับรองฐานข้อมูลและตาราง</a></td><td colspan="2">ช่วยให้ผู้ใช้ค้นหาข้อมูลที่เชื่อถือได้ซึ่งตรงตามมาตรฐานที่คุณกำหนดโดยการรับรองฐานข้อมูลและตาราง</td></tr><tr><td><a href="https://help.tableau.com/current/server/th-th/dm_dqw.htm">กำหนดคำเตือนเกี่ยวกับคุณภาพของข้อมูล</a></td><td colspan="2">คุณสามารถกำหนดคำเตือนเพื่อแจ้งเตือนผู้ใช้เกี่ยวกับปัญหาด้านคุณภาพของข้อมูลได้ เช่น ข้อมูลเก่าหรือข้อมูลที่เลิกใช้งานแล้ว</td></tr><tr><td><a href="https://help.tableau.com/current/server/th-th/dm_lineage.htm" target="_blank">การวิเคราะห์ความเกี่ยวพันและผลกระทบ</a></td><td colspan="2">เครื่องมือความเกี่ยวพันจะติดตามแหล่งที่มาของข้อมูลของคุณคุณสามารถใช้เครื่องมือนี้เพื่อวิเคราะห์ผลกระทบของการเปลี่ยนแปลงข้อมูลของคุณ ระบุผู้ใช้ที่อาจได้รับผลกระทบ และ<a href="https://help.tableau.com/current/server/th-th/dm_lineage.htm#email" target="_blank">ส่งอีเมลให้เจ้าของ</a>เวิร์กบุ๊ก แหล่งข้อมูล หรือโฟลว์ หรือผู้ติดต่อสำหรับฐานข้อมูลหรือตาราง เกี่ยวกับการอัปเดตที่เกี่ยวข้องกับข้อมูลได้</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">รายละเอียดข้อมูล</a></td><td colspan="2">ช่วยให้ผู้ใช้เข้าใจการแสดงเป็นภาพที่เผยแพร่ได้ดีขึ้นโดยดูข้อมูลเกี่ยวกับข้อมูลที่ใช้</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/th-th/qs_content_page.htm#add-or-edit-descriptions">เพิ่มคำอธิบายไปยังแอสเซท</a></td><td colspan="2">ช่วยให้ผู้ใช้ค้นหาข้อมูลที่กำลังมองหาโดยการเพิ่มคำอธิบายลงในฐานข้อมูล ตาราง และคอลัมน์</td></tr><tr><td rowspan="3">แหล่งข้อมูลสำหรับนักพัฒนา</td><td><a href="https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_metadata.htm" target="_blank">เมธอดของเมตาดาต้าของ Tableau REST API</a></td><td>เพิ่ม อัปเดต และลบแอสเซทภายนอกโดยการเขียนโปรแกรม และเพิ่มเมตาดาต้าเพิ่มเติมให้กับเนื้อหา Tableau และแอสเซทภายนอก เช่น คำอธิบาย</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/th-th/index.html" target="_blank">API เมตาดาต้าของ Tableau</a></td><td><p>ค้นหาเมตาดาต้าจากเนื้อหาที่เผยแพร่ไปยัง Tableau Server หรือ Tableau Cloud โดยการเขียนโปรแกรมอัปเดตเมตาดาต้าบางอย่างโดยการเขียนโปรแกรม โดยใช้ <a href="https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_metadata.htm" target="_blank">เมธอดของเมตาดาต้า</a>ใน Tableau Server REST API</p><p>(หมายเหตุ: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ต้องใช้ <span class="mc-variable Variables.DM_sku variable">Data Management</span> เพื่อเข้าถึง API เมตาดาต้า แต่ <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ไม่ต้องใช้ข้อกำหนดนี้เริ่มมีผลตั้งแต่ Tableau Cloud เดือนตุลาคม 2026หากคุณใช้ API เมตาดาต้าโดยไม่มี <span class="mc-variable Variables.DM_sku variable">Data Management</span> ในขณะนั้น คุณสามารถใช้ต่อไปได้จนถึงเดือนมิถุนายน 2027)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/th-th/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>สำรวจและทดสอบการเขียนคำสั่งค้นหากับ API เมตาดาต้าโดยใช้เครื่องมืออินเทอร์แอคทีฟบนเบราว์เซอร์ชื่อ GraphiQL</p><p>(หมายเหตุ: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ต้องใช้ <span class="mc-variable Variables.DM_sku variable">Data Management</span> เพื่อเข้าถึง GraphiQL แต่ <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ไม่ต้องใช้ข้อกำหนดนี้เริ่มมีผลตั้งแต่ Tableau Cloud เดือนตุลาคม 2026หากคุณใช้ API เมตาดาต้าโดยไม่มี <span class="mc-variable Variables.DM_sku variable">Data Management</span> ในขณะนั้น คุณสามารถใช้ต่อไปได้จนถึงเดือนมิถุนายน 2027)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| ฟีเจอร์ | คำอธิบาย |
| --- | --- |
| กำหนดเวลาทาสต์โฟลว์ในความช่วยเหลือของ [Tableau Cloud](https://help.tableau.com/current/online/th-th/prep_conductor_online_schedule_flow_task.htm) หรือ [Tableau Server](https://help.tableau.com/current/server/th-th/prep_conductor_schedule_flow_task.htm) | คุณสามารถสร้างทาสก์โฟลว์ที่กำหนดเวลาไว้เพื่อเรียกใช้โฟลว์ในเวลาที่กำหนดหรือเป็นประจำได้ |
| [เฝ้าติดตามสถานะของโฟลว์และประสิทธิภาพการทำงาน](https://help.tableau.com/current/server-linux/th-th/prep_conductor_monitor_flow.htm) | ตั้งค่าการแจ้งเตือนทางอีเมลที่ระดับไซต์หรือเซิร์ฟเวอร์เมื่อโฟลว์ล้มเหลว ดูและทำให้โฟลว์ที่ถูกระงับดำเนินการต่อ รวมถึงดูข้อผิดพลาดและการแจ้งเตือน |
| [มุมมองสำหรับการดูแลระบบสำหรับลำดับงาน](https://help.tableau.com/current/server-linux/th-th/prep_conductor_admin_views.htm) | ใช้มุมมองสำหรับการดูแลระบบเพื่อตรวจสอบกิจกรรมที่เกี่ยวข้องกับโฟลว์ ประวัติประสิทธิภาพการทำงาน และพื้นที่ดิสก์ที่ใช้ในระดับเซิร์ฟเวอร์หรือไซต์ |
| Tableau REST API - [เมธอดของโฟลว์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_flow.htm) | กำหนดเวลาโฟลว์โดยการเขียนโปรแกรม |

### การเชื่อมต่อแบบเสมือนและนโยบายข้อมูล

| ฟีเจอร์ | คำอธิบาย |
| --- | --- |
| [สร้างการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_conn.htm) | ชนิดเนื้อหา Tableau ที่ให้คุณสามารถสร้างการเชื่อมต่อที่นำกลับมาใช้ใหม่ได้แบบแชร์ได้กับข้อมูลที่ดูแลจัดการ |
| [สร้างนโยบายข้อมูลสำหรับการรักษาความปลอดภัยระดับแถว](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_rlspolicy.htm) | ใช้ตัวแก้ไขการเชื่อมต่อแบบเสมือนเพื่อสร้างนโยบายข้อมูลที่มีเงื่อนไขนโยบายที่ปรับใช้การรักษาความปลอดภัยระดับแถวกับข้อมูลที่ระดับการเชื่อมต่อ |
| [ทดสอบความปลอดภัยระดับแถวกับการดูตัวอย่างในฐานะผู้ใช้](https://help.tableau.com/current/server-linux/th-th/dm_vconn_test_preview.htm) | ทดสอบนโยบายข้อมูลกับการดูตัวอย่างในฐานะผู้ใช้ เพื่อให้แน่ใจว่าผู้ใช้จะเห็นเฉพาะข้อมูลของตนเท่านั้น |
| [กำหนดเวลาการรีเฟรชการแยกข้อมูลสำหรับการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/server-linux/th-th/dm_vconn_extract.htm) | สร้างกำหนดเวลาการรีเฟรชข้อมูลที่แยกสำหรับตารางในการเชื่อมต่อของคุณ และตรวจสอบให้แน่ใจว่าข้อมูลมีความสดใหม่สำหรับเนื้อหาใดๆ ที่ใช้การเชื่อมต่อแบบเสมือนนั้น |

## บทความอื่นๆ ในส่วนนี้