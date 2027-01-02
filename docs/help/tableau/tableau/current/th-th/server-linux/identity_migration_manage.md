---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 353f105436db749f746ab59dacc037ecf8855518698d0160f516bae9cf25adf4
title: จัดการการย้ายข้อมูลประจำตัว
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4aac840ee96825b8fef87568b4cd54b44591f0bfa87edea1a21186ba2d9e895
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# จัดการการย้ายข้อมูลประจำตัว

ในฐานะผู้ดูแลระบบ คุณสามารถตรวจสอบและจัดการย้ายข้อมูลประจำตัว รวมถึงการเปลี่ยนแปลงเมื่องานการย้ายทำงาน ผ่านหน้าการย้ายข้อมูลประจำตัวเฉพาะที่อยู่ในหน้าผู้ใช้ของ Tableau Server หน้านี้พร้อมใช้งานตลอดระยะเวลาของกระบวนการย้าย

![หน้าภาพรวมการย้ายข้อมูลประจำตัว](/tableau/current/th-th/server-linux/th-th/Img/id_mig_main.png)

งานการย้ายได้รับการออกแบบมาให้ทำงานในเบื้องหลังโดยไม่ขัดจังหวะหรือรบกวนการใช้ Tableau Server อย่างไรก็ตาม หากจำเป็น คุณสามารถปรับเปลี่ยนตัวเลือกต่างๆ ที่ส่งผลต่อความถี่ในการเรียกใช้การย้าย เมื่องานการย้ายทำงาน และระยะเวลาที่งานการย้ายสามารถทำงานได้

โดยทั่วไป การย้ายอาจใช้เวลาตั้งแต่ 3 นาทีถึง 10 วัน ขึ้นอยู่กับขนาดของการปรับใช้ Tableau Server และการเปลี่ยนแปลงการตั้งค่าตามค่าเริ่มต้นในระหว่างที่คุณทำการย้าย ตัวอย่างเช่น หากคุณมีผู้ใช้ 10,000 คน การย้ายอาจใช้เวลาประมาณ 30 นาที

**หมายเหตุ:** ระหว่างที่งานการย้ายกำลังทำงาน การตรวจสอบสิทธิ์ทั้งหมดและความสามารถที่เกี่ยวข้องกับผู้ใช้จะทำงานตามปกติ

## จัดการงานการย้ายข้อมูลประจำตัว

คุณสามารถจัดการแง่มุมต่อไปนี้ของการย้ายข้อมูลประจำตัวได้

แก้ไขความขัดแย้งของข้อมูลประจำตัว

หากต้องการตรวจสอบความขัดแย้งของข้อมูลประจำตัวที่คุณอาจพบระหว่างการย้าย ให้ดู[แก้ไขข้อขัดแย้งเกี่ยวกับการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_conflicts.htm)

เปลี่ยนกำหนดเวลางานย้ายประจำวัน

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากบานหน้าต่างนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือเว็บไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายเว็บไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัว

1. ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกปุ่มแก้ไขกำหนดการ
2. ในกล้องโต้ตอบ “แก้ไขกำหนดการ” ให้เปลี่ยนเวลาและความถี่ที่งานสามารถทำงานได้
    
    **หมายเหตุ:** คุณสามารถเว้นตัวเลือกลำดับความสำคัญและการดำเนินการในกล่องโต้ตอบนี้ได้
    
    ![แก้ไขกล่องโต้ตอบกำหนดการพร้อมตัวเลือกสำหรับการแก้ไขความถี่ของการย้าย](/tableau/current/th-th/server-linux/th-th/Img/id_mig_schedule.png)
3. เมื่อเสร็จสิ้น คลิกอัปเดต

เริ่มงานการย้าย

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากบานหน้าต่างนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือเว็บไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายเว็บไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัว

1. จากแท็บใดก็ได้ ให้เลือกผู้ใช้หรือผู้ใช้หลายราย
2. จากเมนูการดำเนินการ ให้เลือกลองย้ายอีกครั้งหรือรับทราบ ขึ้นอยู่กับว่าคุณต้องการทำอะไร
    
    ![เมนูดรอปดาวน์การดำเนินการย้ายข้อมูลประจำตัวพร้อมตัวเลือกให้ลองย้ายใหม่หรือรับทราบ](/tableau/current/th-th/server-linux/th-th/Img/id_mig_actions.png)
3. ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกลูกศรดรอปดาวน์ "แก้ไขกำหนดการ"
4. เลือกเรียกใช้เลย
    
    ![เมนูดรอปดาวน์สำหรับแก้ไขกำหนดการย้ายข้อมูลพร้อมตัวเลือกในการเรียกใช้ที่ไฮไลต์ในขณะนี้](/tableau/current/th-th/server-linux/th-th/Img/id_mig_runnow.png)

พักการย้ายข้อมูลประจำตัวชั่วคราว

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากบานหน้าต่างนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือเว็บไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายเว็บไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัว

1. ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกลูกศรดรอปดาวน์ "แก้ไขกำหนดการ"
2. เลือกปิดใช้งาน

รีสตาร์ทการย้ายข้อมูลประจำตัว

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากบานหน้าต่างนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือเว็บไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายเว็บไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัว

1. ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกลูกศรดรอปดาวน์ "แก้ไขกำหนดการ"
2. เลือกเปิดใช้งาน

## เปลี่ยนการตั้งค่าการย้ายข้อมูลประจำตัว

หากต้องการลดความตึงเครียดที่อาจเกิดขึ้นในการย้ายข้อมูลประจำตัวบน Tableau Server ของคุณ การย้ายได้รับการกำหนดค่าให้ทำงานโดยใช้การตั้งค่าเริ่มต้นตามที่ระบุด้านล่าง

### การตั้งค่าการย้าย

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">ประเภท</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">คำสั่ง tsm</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">ค่าเริ่มต้น</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ขั้นตอน</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">กำหนดเวลาของงาน</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ไม่ระบุ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3:00 น. ทุกวันจนกว่าจะเสร็จ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สามารถกำหนดค่าได้จากหน้า “การย้ายข้อมูลประจำตัว” โปรดดู<a href="#schedule" class="xref">เปลี่ยนกำหนดเวลางานย้ายประจำวัน</a>ด้านบน</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำขอข้อมูลประจำตัวผู้ใช้ต่อนาที (อัตรา)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สูงสุด 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>หากต้องการ คุณสามารถใช้คำสั่ง <code>tsm authentication identity-migration</code> เพื่อเปลี่ยนการตั้งค่าการย้ายตามที่ระบุด้านบนโดยใช้ขั้นตอนด้านล่างนี้</p><ol><li value="1">เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (ที่ติดตั้ง TSM) ในคลัสเตอร์</li><li value="2"><p>เรียกใช้คำสั่งหนึ่งหรือสองคำสั่งที่อธิบายใน <a href="https://help.tableau.com/current/server-linux/th-th/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a></p><p>ตัวอย่างเช่น หากต้องการเปลี่ยนรันไทม์และอัตราของงานแต่ละรายการจากค่าเริ่มต้น คุณสามารถเรียกใช้คำสั่งต่อไปนี้</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">รันไทม์ของงานแต่ละรายการ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 นาที</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>เปิดใช้งานการย้ายข้อมูลประจำตัว</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Tableau Server สามารถใช้บริการข้อมูลประจำตัวเพื่อจัดเก็บและจัดการข้อมูลประจำตัวของผู้ใช้ด้วยการเปิดใช้งานการย้ายข้อมูลประจำตัว</p><ol><li value="1"><p>เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลบนโหนดเริ่มต้น (ที่ติดตั้ง TSM) ในคลัสเตอร์</p></li><li value="2"><p>เรียกใช้คำสั่งต่อไปนี้</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>หมายเหตุ:</b> การย้ายข้อมูลประจำตัวและบริการข้อมูลประจำตัวเป็นข้อกำหนดเบื้องต้นสำหรับความสามารถบางอย่าง เช่น <a href="https://help.tableau.com/current/server-linux/th-th/identity_pools.htm" target="_blank">พูลข้อมูลประจำตัว</a> หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่ง tsm โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a></p></td></tr></tbody></table>

### ปิดใช้งานการย้ายข้อมูลประจำตัว

หากคุณอัปเกรดเป็น Tableau Server เวอร์ชัน 2021.4.21, 2022.1.17, 2022.3.9 และ 2023.1.5 คุณอาจต้องปิดใช้งานการย้ายข้อมูลประจำตัว เมื่อปิดการใช้งานการย้ายข้อมูลประจำตัว Tableau Server จะไม่สามารถใช้บริการข้อมูลประจำตัวเพื่อจัดเก็บและจัดการข้อมูลประจำตัวผู้ใช้ได้

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลบนโหนดเริ่มต้น (ที่ติดตั้ง TSM) ในคลัสเตอร์
2. เรียกใช้คำสั่งต่อไปนี้:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**หมายเหตุ:** การย้ายข้อมูลประจำตัวและบริการข้อมูลประจำตัวเป็นข้อกำหนดเบื้องต้นสำหรับความสามารถบางอย่าง เช่น [พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_pools.htm)

## ดำเนินการย้ายข้อมูลประจำตัวและกำหนดค่าบริการข้อมูลประจำตัว

หลังจากที่แก้ไขหรือแก้ปัญหาความขัดแย้งของผู้ใช้ทั้งหมดและเรียกใช้งานการย้าย คุณจะต้องกำหนดค่า Tableau Server ให้ใช้บริการข้อมูลประจำตัวเพื่อดำเนินกระบวนการย้ายข้อมูลประจำตัว

### ขั้นตอนที่ 1: ตรวจสอบและดำเนินการย้ายข้อมูลประจำตัว

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากแผงนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัวเพื่อตรวจสอบว่าการย้ายข้อมูลเริ่มต้นแล้วหรือไม่
    
    คุณสามารถตรวจสอบและจัดการกระบวนการได้โดยใช้หน้าการย้ายข้อมูลประจำตัวเฉพาะที่ใช้ได้จากหน้าของผู้ใช้ใน Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู [จัดการการย้ายข้อมูลประจำตัว](#)
3. แก้ไขหรือรับทราบข้อขัดแย้งของข้อมูลประจำตัวทั้งหมดตามที่อธิบายไว้ใน[แก้ไขข้อขัดแย้งเกี่ยวกับการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_conflicts.htm)เพื่อให้แท็บความล้มเหลวทั้งหมดแสดง "0" เหมือนในภาพด้านล่าง
    
    ![สรุปการย้ายข้อมูลประจำตัวแสดงให้เห็นว่าไม่มีความล้มเหลว](/tableau/current/th-th/server-linux/th-th/Img/id_mig_failures_acknowledge.png)
4. ทำตามขั้นตอน_อย่างใดอย่างหนึ่ง_ต่อไปนี้
    
    - ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกลูกศรดรอปดาวน์แล้วเลือกเรียกใช้ตอนนี้ หากต้องการเรียกใช้งานการย้ายข้อมูลประจำตัวตอนนี้
        
        ![เมนูดรอปดาวน์สำหรับการแก้ไขกำหนดการย้ายข้อมูลพร้อมตัวเลือกในการปิดใช้งานหรือเรียกใช้ทันที](/tableau/current/th-th/server-linux/th-th/Img/id_mig_overview_runnow.png)
    - หรือรอให้งานการย้ายข้อมูลทำงานตามเวลาที่กำหนดในครั้งถัดไป
5. หลังจากย้ายข้อมูลเสร็จแล้ว ให้ตรวจสอบว่า “ภาพรวมการย้ายข้อมูล” ในหน้าการย้ายข้อมูลประจำตัวแสดงข้อความเสร็จสมบูรณ์ 100%
    
    ![แถบความคืบหน้าการย้ายข้อมูลประจำตัวบ่งชี้ว่าเสร็จสมบูรณ์ 100%](/tableau/current/th-th/server-linux/th-th/Img/id_mig_complete.png)

### ขั้นตอนที่ 2: กำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัว

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (ที่ติดตั้ง TSM ไว้) ในคลัสเตอร์
2. เรียกใช้คำสั่งต่อไปนี้ตามเวอร์ชันของ Tableau Server ที่คุณกำลังใช้งาน:
    
    - สำหรับ Tableau Server เวอร์ชัน 2022.1.8 (และใหม่กว่า), 2022.3.10 (และใหม่กว่า), 2023.1.6 (และใหม่กว่า) และใหม่กว่า:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - สำหรับ Tableau Server เวอร์ชัน 2022.1-2022.1.7, 2022.3-2022.3.9 หรือ 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **หมายเหตุ:** หลังจากเรียกใช้งานหนึ่งในคำสั่งด้านบนแล้ว ระบบจะลบหน้าการย้ายข้อมูลประจำตัวแบบเฉพาะออกและคุณจะไม่สามารถเข้าถึงหน้านั้นได้อีกต่อไป คุณสามารถเข้าถึงหน้าดังกล่าวได้เฉพาะเมื่อ `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` เป็น `true` หรือ `tsm authentication legacy-identity-mode` เปิดใช้งานอยู่เท่านั้น

หลังจากกำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัวแล้ว Tableau Server จะค้นหาข้อมูลประจำตัวของผู้ใช้โดยใช้ตัวระบุในที่เก็บข้อมูลประจำตัวที่กำหนดค่าไว้ เมื่อผู้ใช้เข้าสู่ระบบใน Tableau Server ระบบจะแสดงตัวระบุสากลที่ไม่ซ้ำกัน (UUID) จากตัวระบุ และใช้ในการจับคู่กับข้อมูลประจำตัวของผู้ใช้ที่มีอยู่ใน Tableau Server กระบวนการนี้จะสร้างเซสชันสำหรับผู้ใช้และดำเนินกระบวนการทำงานของการตรวจสอบสิทธิ์จนเสร็จสมบูรณ์

### ขั้นตอนที่ 3: เปิดใช้งานพูลข้อมูลประจำตัว

1. เรียกใช้คำสั่งต่อไปนี้:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**หมายเหตุ:** การเรียกใช้คำสั่งเหล่านี้จะทำให้ Tableau Server รีสตาร์ท