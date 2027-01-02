---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85c808fe18a390dbfbc6febc7640d5fb9e7c279d5d093f3cc88776a16de3fa3e
title: ติดตั้งสวิตช์และพร็อพเพอร์ตี้สำหรับ tabcmd (Windows)
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/th-th/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b99edf403e3abde7e1d35160a5f158041557f4a9f8655ebf997324ff4fb482c5
description: Reference for install switches and properties for tabcmd on Windows.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้งสวิตช์และพร็อพเพอร์ตี้สำหรับ tabcmd (Windows)

**สำคัญ:** ระหว่างเดือนสิงหาคม 2024 และมีนาคม 2025 มีการย้ายไซต์ Tableau Cloud ไปยัง [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) ของ Salesforce การย้ายข้อมูลส่งผลให้ไม่รองรับ tabcmd 1.0 อีกต่อไป วางแผนการโอนย้ายเป็น tabcmd 2.0 โดยเร็วที่สุดเพื่อความมั่นใจว่าคุณจะไม่ได้รับผลกระทบ การเลิกใช้นี้ไม่ส่งผลกระทบต่อ Tableau Server

**หมายเหตุ:** ในกรณีส่วนใหญ่ คุณจะต้องใช้ยูทิลิตีบรรทัดคำสั่ง tabcmd 2.0 (tabcmd 2.0) กับ Tableau Cloud Tabcmd 2.0 พร้อมให้ใช้งานแล้วที่ [Tableau tabcmd](https://tableau.github.io/tabcmd) เวอร์ชันใหม่นี้อนุญาตให้คุณเรียกใช้คำสั่ง tabcmd บน MacOS และ Linux รวมทั้งตรวจสอบสิทธิ์โดยใช้โทเค็นการเข้าถึงส่วนบุคคล (PAT) และช่วยให้คุณปฏิบัติตามข้อกำหนดของการตรวจสอบสิทธิ์หลายปัจจัย (MFA) เวอร์ชัน 2.0 สร้างขึ้นบนปลายทางสาธารณะที่มีอยู่ใน Tableau Server Client (TSC) ที่ใช้ Python

คุณสามารถใช้สวิตช์ต่อไปนี้เมื่อติดตั้งยูทิลิตี้บรรทัดคำสั่ง Tableau Server (tabcmd) เวอร์ชัน 2019.4.0 หรือใหม่กว่าจากบรรทัดคำสั่งบน Windows

**หมายเหตุ:** ไม่มีสวิตช์ที่เทียบเท่าสำหรับตัวติดตั้ง tabcmd เวอร์ชัน Linux

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>สลับ</td><td>คำอธิบาย</td><td>ความคิดเห็น</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>”</td><td><p>เรียกใช้ “การตั้งค่า” เพื่อติดตั้ง ซ่อมแซม หรือถอนการติดตั้ง tabcmd หรือด้วย <code>/layout</code> ให้สร้างสำเนาชุดการติดตั้งทั้งหมดบนเครื่องในไดเรกทอรีที่ระบุให้เรียบร้อย</p></td><td>ค่าเริ่มต้นคือติดตั้ง รวมทั้งแสดง UI และข้อความแจ้งทั้งหมด หากไม่มีการระบุไดเรกทอรีใดสำหรับการติดตั้งใหม่ ระบบจะอนุมานว่าใช้ <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code></td></tr><tr><td><code>/passive</code></td><td><p>เรียกใช้การติดตั้งด้วย UI น้อยที่สุดและไม่ต้องมีข้อความแจ้งเลย</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>เรียกใช้การติดตั้งแบบไม่ต้องควบคุมเอง อยู่ในโหมดเงียบอย่างสมบูรณ์ ไม่มีการแสดง UI หรือข้อความแจ้ง</p></td><td><p class="note"><b>หมายเหตุ:</b> ให้ใช้ <code>/silent</code> หรือ <code>/quiet</code> อย่างใดอย่างหนึ่ง ไม่ใช่ทั้งสองอย่าง</p></td></tr><tr><td><code>/norestart</code></td><td><p>เรียกใช้การติดตั้งโดยไม่ต้องรีสตาร์ท Windows แม้จะจำเป็นต้องรีสตาร์ท</p></td><td><p class="note"><strong>หมายเหตุ:</strong>&nbsp;ในกรณีที่พบได้ยาก คุณจะยับยั้งการรีสตาร์ทไม่ได้แม้จะใช้ตัวเลือกนี้ก็ตาม ซึ่งมักจะเกิดขึ้นเมื่อข้ามการรีสตาร์ทระบบก่อนหน้า ตัวอย่างเช่น ระหว่างการติดตั้งซอฟต์แวร์อื่นๆ</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>ข้อมูลบันทึกไปยังไฟล์และเส้นทางที่เฉพาะเจาะจง</p><p>ตามค่าเริ่มต้นแล้ว ไฟล์บันทึกจะสร้างขึ้นในโฟลเดอร์ <code>%TEMP%</code> ของผู้ใช้โดยมีแบบแผนการตั้งชื่อของ <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code></p></td><td><p>หากไม่มีการระบุตำแหน่งไฟล์ ไฟล์บันทึกจะเขียนไปยังโฟลเดอร์ TEMP ของผู้ใช้ (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>) ตรวจดูไฟล์บันทึกนี้เพื่อดูข้อผิดพลาดที่เกิดขึ้นหลังจากการติดตั้ง</p><p>ตัวอย่าง: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>พร็อพเพอร์ตี้</td><td>คำอธิบาย</td><td>ความคิดเห็น</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>ยอมรับข้อตกลงใบอนุญาตผู้ใช้ปลายทาง (EULA) จำเป็นสำหรับการติดตั้งแบบไร้เสียง เงียบ และพาสซีฟ 1 = หมายถึงยอมรับ EULA 0 = หมายถึงไม่ยอมรับ EULA</td><td><p>หากไม่มีการรวมไว้ในขณะที่ใช้ <code>/passive</code>, <code>/silent</code> หรือ <code>/quiet</code> การตั้งค่าจะไม่สำเร็จโดยไม่ส่งเสียง</p><p>หากรวมไว้แต่กำหนดไว้เป็น 0 การติดตั้งจะล้มเหลว</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>ติดตั้ง tabcmd ไปยังตำแหน่งการติดตั้งที่ไม่ใช่ค่าเริ่มต้นที่ระบุ</td><td><p>ระบุตำแหน่งที่จะติดตั้ง tabcmd หากไม่ได้ใช้ tabcmd จะติดตั้งใน <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>ตัวอย่าง: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>