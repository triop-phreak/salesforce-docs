---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f64bca4b8a2e908c20cb2a0dcfc2ee3954681e629724b603e886537ae0b2cad
title: ดูเวอร์ชันเซิร์ฟเวอร์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/version_server_view.md
canonical_url: https://help.tableau.com/current/server/th-th/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6355a10ee29d0eb9376156161cdef0dc6ed7711bebb718dc0e2b3fa12a01942
description: View the Tableau Server and TSM version numbers.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ดูเวอร์ชันเซิร์ฟเวอร์

เวอร์ชันของ Tableau Server ที่คุณใช้งานอยู่ถือว่ามีความสำคัญ ซึ่งจะเป็นตัวกำหนดฟังก์ชันและความสามารถที่คุณสามารถเข้าถึงได้ นอกจากนี้เวอร์ชันก็ยังถือว่ามีความสำคัญเมื่อคุณทำการอัปเกรดอีกด้วย เนื่องจากว่าในบางกรณี วิธีการอัปเกรดจะขึ้นอยู่กับเวอร์ชันตั้งต้นที่คุณกำลังทำการอัปเกรด และเวอร์ชันที่คุณกำลังจะอัปเกรดให้เป็นเวอร์ชันใหม่ การรู้จักเวอร์ชันของคุณนั้นไม่ใช่เรื่องยากหากคุณรู้วิธีในการดูเวอร์ชันของตนเอง

- การดูเวอร์ชันใน Tableau Server - ผู้ใช้เซิร์ฟเวอร์ทั้งหมดสามารถดูเวอร์ชันของ Tableau Server ได้จากเมนู “ความช่วยเหลือ” ในเว็บ UI ของเซิร์ฟเวอร์
- การดูเวอร์ชันใน Tableau Services Manager (TSM) - ผู้ดูแลระบบ TSM สามารถดูเวอร์ชันของ TSM และ Tableau Server ได้จากบรรทัดคำสั่ง TSM (CLI)

## การดูเวอร์ชันเซิร์ฟเวอร์จาก Tableau Server เว็บ UI

- ในขณะที่ลงชื่อเข้าใช้ Tableau Server ให้คลิกไอคอนข้อมูล (![ไอคอนข้อมูล](/tableau/current/th-th/server/th-th/Img/icon_info.png)) และเกี่ยวกับ Tableau Server
    
    ![เมนูดรอปดาวน์ที่มีตัวเลือกสำหรับค้นหาความช่วยเหลือ, ความช่วยเหลือเซิร์ฟเวอร์, การสนับสนุน และเกี่ยวกับ Tableau Server](/tableau/current/th-th/server/th-th/Img/help_menu.png)
    
    เวอร์ชันของ Tableau Server จะแสดงอยู่ในกล่องโต้ตอบ “เกี่ยวกับ Tableau Server”:
    
    ![กล่องโต้ตอบพร้อมข้อมูลเกี่ยวกับเวอร์ชันและลิขสิทธิ์ของ Tableau Server](/tableau/current/th-th/server/th-th/Img/about_server_windows.png)

## การดูเวอร์ชันเซิร์ฟเวอร์และเวอร์ชัน TSM จากบรรทัดคำสั่ง TSM

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (โหนดที่ติดตั้ง TSM)
2. เรียกใช้คำสั่งต่อไปนี้:
    
    `tsm version`

เอาต์พุตจะแสดงเวอร์ชันของ Tableau Services Manager (TSM) และ Tableau Server

ตัวอย่าง:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## เวอร์ชันแบบสั้น เวอร์ชันแบบยาวและ version\_code

ในกรณีส่วนใหญ่ เมื่อคุณต้องการทราบหมายเลขเวอร์ชันของคุณ คุณควรจะต้องทราบเวอร์ชันแบบ “สั้น” หมายเลขเวอร์ชันนี้จะแสดงในกล่องโต้ตอบ “เกี่ยวกับ Tableau Server” และจะประกอบไปด้วย 3 ส่วน ได้แก่ เวอร์ชันหลัก เวอร์ชันย่อย และเวอร์ชันปรับปรุง หมายเลขเวอร์ชันแบบสั้นมีรูปแบบดังนี้:`nnnn.n.n` ตัวอย่างเช่น: `2018.2.5`.

เวอร์ชันแบบที่ยาวกว่าจะประกอบด้วยหมายเลขเวอร์ชันหลักและเวอร์ชันย่อย ตลอดจนข้อมูลการสร้างโดยเฉพาะอื่นๆ และมีรูปแบบดังนี้: `nnnnn.nn.nnnn.nnnn` ตัวอย่างเช่น: 20182.18.1214.0751 เมื่อคุณเห็นการอ้างอิงถึง `<version_code>` ในเอกสารอ้างอิง สิ่งนี้จะหมายความว่าเป็นเวอร์ชันแบบที่ยาวกว่า การอ้างอิงที่เห็นได้บ่อยที่สุดของ `version_code` นี้หรือเวอร์ชันแบบยาวในเอกสารอ้างอิงคือเมื่อเราพูดถึงตำแหน่งการติดตั้งหรือเส้นทางไปยังสคริปต์หรือไดเรกทอรี bin

ระบบทำการติดตั้ง Tableau Server ภายใต้โฟลเดอร์ `\packages` ในตำแหน่งที่มีเวอร์ชันแบบยาวในชื่อเส้นทาง หมายความว่า เมื่อใดก็ตามที่คุณไปยังตำแหน่งใดๆ ภายในไดเรกทอรี `\packages` คุณจะต้องระบุเวอร์ชันแบบยาวด้วย ตัวอย่างเช่น โฟลเดอร์ `\scripts` : ตามค่าเริ่มต้น:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`

ตัวอย่าง: `C:\Program Files\Tableau\Tableau Server\packages\scripts.20182.18.1214.0751`

### การค้นหาหมายเลขเวอร์ชันแบบยาว

นอกจากนี้เวอร์ชันแบบที่ยาวกว่ายังจะแสดงในกล่องโต้ตอบ “เกี่ยวกับ Tableau Server” อยู่ในวงเล็บดังนี้:

![กล่องโต้ตอบพร้อมหมายเลขเวอร์ชัน Tableau Server คือ 2018.2.5 (20182.18.1214.0751) และ Windows 64 บิต](/tableau/current/th-th/server/th-th/Img/about_server_windows-long.png)