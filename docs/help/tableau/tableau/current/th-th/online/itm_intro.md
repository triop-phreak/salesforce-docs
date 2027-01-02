---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98b2cfede7713979b0131d55c99a50c9b4ac02477b0f44845a77a39bfca69e9d
title: เกี่ยวกับ Advanced Management
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/th-th/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6e11bfb4b096efe5c026f81c4e54237cf395977f2e5551676527291952a7868
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับ Tableau Advanced Management ใน Tableau Cloud

**สำคัญ:** ตั้งแต่ 16 กันยายน 2024 เป็นต้นไป Advanced Management จะไม่พร้อมใช้งานเป็นตัวเลือกเสริมอิสระอีกต่อไป ความสามารถ Advanced Management จะใช้งานได้เฉพาะในกรณีที่คุณซื้อ Advanced Management ไว้ก่อนหน้านี้ หรือหากคุณซื้อใบอนุญาตบางรายการ ไม่ว่าจะเป็น Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle (มีให้สำหรับ Tableau Cloud) หรือ Tableau Enterprise หรือ Tableau Server+ (มีให้สำหรับ Tableau Server)

Tableau Advanced Management คือชุดของฟีเจอร์ที่ออกแบบมาเพื่อเพิ่มความสามารถด้านการดูแลความปลอดภัย การบริหารจัดการ และการขยายขนาดให้กับการใช้งาน Tableau Cloud ของคุณ

## การให้สิทธิ์อนุญาต Advanced Management

Advanced Management ได้รับใบอนุญาตตามการปรับใช้แต่ละครั้งใน Tableau Cloud ซึ่งเป็นส่วนหนึ่งของ Tableau Enterprise, Tableau Cloud+ หรือ Tableau+ Bundle

- Advanced Management สามารถใช้ได้กับการปรับใช้งาน Tableau Cloud เท่านั้น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีซื้อ Advanced Management สำหรับการปรับใช้งาน Tableau Cloud ที่มีอยู่ โปรดติดต่อผู้จัดการบัญชีของคุณ
- หาก Advanced Management ถูกลบหรือปิดใช้งานสำหรับการปรับใช้งานของคุณ คุณจะไม่สามารถใช้ฟีเจอร์ที่เกี่ยวข้องกับ Advanced Management ได้อีก

## ตารางฟีเจอร์

ตารางต่อไปนี้แสดงรายการฟีเจอร์ที่มีอยู่ใน Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>ฟีเจอร์</th><th>คำอธิบาย</th><th>ข้อกำหนดในการใช้ฟีเจอร์</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> เป็นวิธีที่ง่ายในการคัดลอกหรือย้ายเนื้อหาระหว่างโปรเจค Tableau ในการปรับใช้ <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> ของคุณ<p>หากต้องการข้อมูลเพิ่มเติม โปรดดู <a href="https://help.tableau.com/current/online/th-th/cmt-intro.htm" class="xref">เกี่ยวกับ Content Migration Tool ของ Tableau</a></p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ต้องติดตั้งบน Microsoft Windows เวอร์ชันที่รองรับ .NET 4.6.1 (Windows 7 ขึ้นไป, Windows Server 2008R2 หรือใหม่กว่า)</li></ul></td></tr><tr><td>บันทึกกิจกรรม</td><td>บันทึกกิจกรรมจะบันทึกเหตุการณ์ระดับกลุ่มผู้ใช้และระดับไซต์สําหรับการตรวจสอบและการวิเคราะห์เพิ่มเติม คุณสามารถเข้าถึงข้อมูลบันทึกได้โดยใช้ Tableau Cloud Manager (TCM) REST API หรือ Amazon Simple Storage Service (S3) ทั้งนี้ขึ้นอยู่กับเหตุการณ์ที่คุณต้องการตรวจสอบ ข้อมูลจะอัปเดตในเวลาไม่เกิน 15 นาทีและจะเก็บรักษาไว้สูงสุด 365 วัน<p>หากต้องการข้อมูลเพิ่มเติม โปรดดู <a href="https://help.tableau.com/current/online/th-th/activity_log_overview.htm" class="xref">บันทึกกิจกรรม</a></p></td><td><ul><li><p>TCM REST API: ต้องมีผู้ใช้ Tableau ที่มีบทบาทผู้ดูแลระบบคลาวด์และไคลเอ็นต์ที่สามารถเรียก API ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/api/cloud-manager/th-th/index.html" target="_blank">ภาพรวม TCM REST API</a></p></li><li><p>Amazon S3: ต้องมีบัญชี Amazon Web Services (AWS), บักเก็ต Amazon S3 เพื่อรับข้อมูล และคีย์ AWS Key Management Service หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/online/th-th/activity_log_setup.htm" class="xref">ตั้งค่าบันทึกกิจกรรม</a></p></li></ul></td></tr><tr><td>การเก็บรักษาข้อมูลเชิงลึกของผู้ดูแลระบบ</td><td>แหล่งข้อมูลเชิงลึกของผู้ดูแลระบบจะเก็บข้อมูลไซต์สูงสุด 365 วัน<p>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/online/th-th/adminview_insights.htm" class="xref">ใช้ข้อมูลเชิงลึกของผู้ดูแลเพื่อสร้างมุมมองที่กำหนดเอง</a></p></td><td>&nbsp;</td></tr><tr><td>คีย์การเข้ารหัสที่จัดการโดยลูกค้า</td><td>คีย์การเข้ารหัสที่จัดการโดยลูกค้าให้ความปลอดภัยเพิ่มขึ้นอีกระดับโดยช่วยให้คุณเข้ารหัสการแยกข้อมูลไซต์ของคุณด้วยคีย์การเข้ารหัสที่จัดการโดยลูกค้า หากต้องการข้อมูลเพิ่มเติม โปรดดู <a href="https://help.tableau.com/current/online/th-th/to_customer_managed_encryption_keys.htm" class="xref">คีย์การเข้ารหัสที่จัดการโดยลูกค้า</a></td><td>&nbsp;</td></tr><tr><td>ความจุไซต์ที่เพิ่มขึ้น</td><td>ด้วย <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> คุณจะได้รับความจุเพิ่มขึ้นสำหรับไซต์ที่มีใบอนุญาตของคุณดังต่อไปนี้:<ul><li>พื้นที่จัดเก็บสูงสุด 5 เทราไบต์ (TB)</li><li>ขนาดไฟล์ที่แนะนำที่ 25 กิกะไบต์ (GB)</li></ul><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับความจุของไซต์ โปรดดู<a href="https://help.tableau.com/current/online/th-th/to_site_capacity.htm" class="xref">ความจุ Tableau Cloud</a></p></td><td>&nbsp;</td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้