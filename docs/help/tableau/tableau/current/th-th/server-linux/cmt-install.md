---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d494891642d1ced27adc9285aafc078a38e6b7f2ddcf7eb1b450c533ef3a45b0
title: ติดตั้ง Content Migration Tool ของ Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49faa11180a2a57c55325f87230db4af79fef974b34bcefde1273a4dd04e5d54
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Content Migration Tool ของ Tableau

การติดตั้ง Content Migration Tool ของ Tableau นั้นง่ายและไม่ซับซ้อน

## ข้อกำหนดในการติดตั้ง

เครื่องมือ Content Migration Tool เรียกใช้จากคอมพิวเตอร์ Windows และสามารถเชื่อมต่อกับไซต์ Tableau Cloud และ Tableau Server เวอร์ชัน 19.3 และใหม่กว่าที่มีใบอนุญาต Advanced Management ที่ถูกต้องได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับเวอร์ชันที่เข้ากัน โปรดดู [เริ่มใช้งาน Content Migration Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/cmt-getting-started.htm)

คอมพิวเตอร์ที่คุณติดตั้ง Content Migration Tool ต้องเป็นไปตามข้อกำหนดด้านล่าง

- Microsoft Windows 10 หรือใหม่กว่า (x64)
- Intel Core i3 หรือ AMD Ryzen 3 (2 คอร์)
- หน่วยความจำ 4 GB หรือมากกว่า
- สามารถเชื่อมต่อกับไซต์ต้นทางและปลายทางได้ ไซต์ทั้งสองแห่งต้องมีใบอนุญาต [Advanced Management](https://help.tableau.com/current/server-linux/th-th/itm_intro.htm) ที่ถูกต้อง จึงจะย้ายเนื้อหาได้
- HDD 2 GB หรือมากกว่า ไดรฟ์ที่มีโฟลเดอร์ `\temp` อยู่ต้องมีพื้นที่ดิสก์เพียงพอเพื่อเก็บสำเนาของเนื้อหาทั้งหมดที่กำลังย้ายในการย้ายครั้งเดียว โดยระบบจะจัดเก็บเนื้อหาทั้งหมดไว้ในดิสก์และลบเมื่อการย้ายเสร็จสมบูรณ์
- มีพื้นที่ว่างในดิสก์เพียงพอเพื่อเก็บแอปพลิเคชันและบันทึกของแอปพลิเคชัน

นอกจากนี้ โปรดยืนยันว่าได้เปิดใช้งาน REST API บน Tableau Server (นี่คือค่าเริ่มต้น) โดยใช้คำสั่ง `tsm configuration get -k api.server.enabled` เพื่อยืนยันการดำเนินการนี้ ค่า `true` ที่ส่งคืนหมายความว่า REST API เปิดใช้งานอยู่ หากต้องการเปิดใช้งาน REST API ให้ใช้คำสั่ง `tsm configuration set` หากต้องการข้อมูลเพิ่มเติม โปรดดู [api.server.enabled](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#rest_api_enabled)

## ติดตั้ง Content Migration Tool

หากต้องการติดตั้ง Content Migration Tool ให้ทำดังนี้

1. ดาวน์โหลดตัวติดตั้ง Content Migration Tool (`Tabcmt-64bit-<version>.exe`) สำหรับ Tableau Server ในเวอร์ชันของคุณจากหน้าดาวน์โหลดสำหรับ[การจัดการขั้นสูงของ Tableau](https://www.tableau.com/th-th/support/releases/server-management)
2. เรียกใช้โปรแกรมตั้งค่า Content Migration Tool
    
    **หมายเหตุ:** การเรียกใช้โปรแกรมตั้งค่า Content Migration Tool จะเขียนทับเวอร์ชันก่อนหน้า
3. หลังจากอ่าน EULA แล้ว ให้เลือก I agree to the license terms and conditions แล้วคลิก Install
4. หากกล่องโต้ตอบ “การควบคุมบัญชีผู้ใช้” เปิดขึ้น ให้คลิก Yes เพื่ออนุญาตให้ตัวติดตั้งทำการเปลี่ยนแปลงได้

## อัปเกรด Content Migration Tool

การอัปเกรดเป็น Content Migration Tool เวอร์ชันล่าสุดจะช่วยให้คุณสามารถใช้งานได้อย่างเต็มประสิทธิภาพจากฟีเจอร์และการแก้ไขล่าสุดที่มาพร้อมกับเวอร์ชันใหม่แต่ละเวอร์ชัน

**สำคัญ:**

- การเรียกใช้โปรแกรมการตั้งค่า Content Migration Tool จะเขียนทับเวอร์ชันก่อนหน้า
- Content Migration Tool ไม่รองรับการติดตั้งแบบควบคู่กันของเวอร์ชันก่อนหน้า

หากต้องการอัปเกรด Content Migration Tool

1. เข้าสู่ระบบในเครื่องที่ติดตั้ง Content Migration Tool ไว้ หากเปิดอินสแตนซ์ของ Content Migration Tool ไว้ ให้บันทึกแผนการย้ายข้อมูลของคุณ แล้วออกจากแอปพลิเคชัน
2. โปรดทำตามขั้นตอนที่ระบุไว้ใน[ติดตั้ง Content Migration Tool](#install-cmt) เพื่อดาวน์โหลดตัวติดตั้งล่าสุดและทำการอัปเกรดให้เสร็จสมบูรณ์

## ติดตั้ง Content Migration Tool จากบรรทัดคำสั่ง

คุณสามารถติดตั้ง Content Migration Tool จากบรรทัดคำสั่งได้หากคุณเป็นผู้ดูแลระบบภายในเครื่อง

### ติดตั้งสวิตช์

ให้ระบุสวิตช์อย่างน้อยหนึ่งรายการในบรรทัดคำสั่งสำหรับตัวติดตั้ง ตัวอย่าง:

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>สลับ</td><td>คำอธิบาย</td><td>ความคิดเห็น</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>”</td><td><p>เรียกใช้ “การตั้งค่า” เพื่อติดตั้ง ซ่อมแซม หรือถอนการติดตั้ง <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> หรือด้วย <code>/layout</code> ให้สร้างสำเนาชุดการติดตั้งทั้งหมดบนเครื่องในไดเรกทอรีที่ระบุให้เรียบร้อย</p></td><td>ค่าเริ่มต้นคือติดตั้ง รวมทั้งแสดง UI และข้อความแจ้งทั้งหมด หากไม่มีการระบุไดเรกทอรีใดสำหรับการติดตั้งใหม่ ระบบจะอนุมานว่าใช้ <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code> หากติดตั้ง <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ไว้แล้ว ระบบจะใช้ตำแหน่งที่ตั้งเดียวกันกับการติดตั้งปัจจุบัน</td></tr><tr><td><code>/passive</code></td><td><p>เรียกใช้การติดตั้งด้วย UI น้อยที่สุดและไม่ต้องมีข้อความแจ้งเลย</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> จะไม่เริ่มทำงานโดยอัตโนมัติเมื่อติดตั้งในโหมด <code>/passive</code> หากต้องการให้ <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> เริ่มทำงาน ให้เปิดแอปพลิเคชันด้วยตนเอง</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>เรียกใช้การติดตั้งแบบไม่ต้องควบคุมเอง อยู่ในโหมดเงียบอย่างสมบูรณ์ ไม่มีการแสดง UI หรือข้อความแจ้ง</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> จะไม่เริ่มทำงานโดยอัตโนมัติเมื่อติดตั้งในโหมด <code>/silent</code> หรือ <code>/quiet</code> หากต้องการให้ <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> เริ่มทำงาน ให้เปิดแอปพลิเคชันด้วยตนเอง<p class="note"><b>หมายเหตุ:</b> ให้ใช้ <code>/silent</code> หรือ <code>/quiet</code> อย่างใดอย่างหนึ่ง ไม่ใช่ทั้งสองอย่าง</p></td></tr><tr><td><code>/norestart</code></td><td><p>เรียกใช้การติดตั้งโดยไม่ต้องรีสตาร์ท Windows แม้จะจำเป็นต้องรีสตาร์ท</p></td><td><p class="note"><strong>หมายเหตุ:</strong>&nbsp;ในกรณีที่พบได้ยาก คุณจะยับยั้งการรีสตาร์ทไม่ได้แม้จะใช้ตัวเลือกนี้ก็ตาม ซึ่งมักจะเกิดขึ้นเมื่อข้ามการรีสตาร์ทระบบก่อนหน้า ตัวอย่างเช่น ระหว่างการติดตั้งซอฟต์แวร์อื่นๆ</p></td></tr></tbody></table>

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ใช้ที่มีสิทธิ์เข้าถึงระดับผู้ดูแลระบบในเครื่อง