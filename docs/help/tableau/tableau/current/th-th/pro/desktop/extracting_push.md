---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d8a4e6e3ca95c08b0ba08808b3f38e779e285b112f8fd6dcb399370a5c2f3cd
title: การอัปเดตการแยกข้อมูลใน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 528c71a6c0d83018bd547fd2462c694e051d229b3f00abc5184dcdd9d2b5533b
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเดตแหล่งข้อมูลเซิร์ฟเวอร์ที่ใช้การแยกข้อมูล

คุณมีตัวเลือกต่อไปนี้ในการอัปเดตแหล่งข้อมูลที่แยกมาที่เผยแพร่ไปยัง Tableau Server หรือ Tableau Cloud แล้ว

- **ตัวเลือก 1:** คุณสามารถเพิ่มแหล่งข้อมูลหรือเวิร์กบุ๊กที่เชื่อมต่อเข้ากับการกำหนดเวลารีเฟรชใน Tableau Server หรือ Tableau Cloud ได้ (แหล่งข้อมูลบนคลาวด์เท่านั้น)
- **ตัวเลือก 2:** คุณสามารถอัปเดตแหล่งข้อมูลใน Tableau Desktop และเผยแพร่อีกครั้งได้
- **ตัวเลือก 3:** คุณสามารถเพิ่มหรือรีเฟรชแหล่งข้อมูลบน Tableau Server หรือ Tableau Cloud จาก Tableau Desktop โดยไม่ต้องเพิ่มหรือรีเฟรชการแยกข้อมูลบน Tableau Desktop ก่อนได้

ส่วนที่เหลือของหัวข้อนี้นั้นอธิบายถึงตัวเลือกที่ 3

## อัปเดต Tableau Server หรือ Tableau Cloud แยกข้อมูลจาก Tableau Desktop

ก่อนที่คุณจะดำเนินการอัปเดตแหล่งข้อมูลที่แยกบน Tableau Server หรือ Tableau Cloud ให้ตรวจสอบความถูกต้องก่อนว่า Tableau Desktop นั้นเชื่อมต่ออยู่กับแหล่งข้อมูลที่เผยแพร่ คุณสามารถตรวจสอบได้ว่า Tableau Desktop นั้นเชื่อมต่ออยู่กับแหล่งข้อมูลที่เผยแพร่โดยการดูที่ไอคอน Tableau Server ถัดจากชื่อแหล่งข้อมูลนั้นในแผงข้อมูล:

![ตัวอย่างแหล่งข้อมูล Superstore บนเซิร์ฟเวอร์](/tableau/current/th-th/pro/desktop/th-th/Img/DataSourceOnServer.png)

ในการอัปเดตแหล่งข้อมูลที่เผยแพร่แล้ว โปรดดำเนินการต่อไปนี้

1. บน Tableau Desktop ให้คลิกขวา (Control และคลิกบน Mac) ที่แหล่งข้อมูลในแผงข้อมูล
2. เลือกเซิร์ฟเวอร์ข้อมูล Tableau และเลือกตัวเลือกใดตัวเลือกหนึ่งต่อไปนี้:

- แก้ไขเซิร์ฟเวอร์และพาธของไซต์
    
    หากคุณได้เปลี่ยนตำแหน่งของแหล่งข้อมูลบน Tableau Server หรือ Tableau Cloud ให้เลือกตัวเลือกนี้เพื่อนำทาง Tableau Desktop ไปยังตำแหน่งใหม่ที่ถูกต้อง
- รีเฟรชจากแหล่งที่มา
    
    รีเฟรชการแยกข้อมูล (ทั้งหมดหรือแบบเพิ่มหน่วย) โดยใช้ข้อมูลตั้งต้น
    
    สามารถใช้คำสั่งนี้ได้สำหรับการแยกข้อมูลที่รวมการเชื่อมต่อกับข้อมูลดั้งเดิมเท่านั้น หากคุณเชื่อมต่อโดยตรงกับไฟล์การแยกข้อมูล (.hyper) แล้วเผยแพร่ ระบบจะไม่รวมการเชื่อมต่อไปยังข้อมูลดั้งเดิมด้วยและตัวเลือกนี้จึงใช้งานไม่ได้
- ผนวกข้อมูลจากแหล่งข้อมูล
    
    อัปเดตการแยกข้อมูลจากแหล่งข้อมูลอื่นที่เปิดอยู่ (และที่ใช้ร่วมกันได้) หากคุณเชื่อมต่อโดยตรงกับไฟล์การแยกข้อมูล (.hyper) แล้วเผยแพร่ ระบบจะไม่รวมการเชื่อมต่อไปยังข้อมูลดั้งเดิมด้วยและตัวเลือกนี้จึงใช้งานไม่ได้

**หมายเหตุ:** หากคุณเห็นตัวเลือกเซิร์ฟเวอร์ข้อมูล Tableau แต่คำสั่งในเมนูย่อยไม่สามารถใช้งานได้ แปลว่าแหล่งข้อมูลนั้นมีอยู่บนเซิร์ฟเวอร์ แต่ไม่ใช่การแยกข้อมูล

การอัปเดตการแยกข้อมูลใน Tableau Server สามารถทำได้โดยใช้ยูทิลิตี้บรรทัดคำสั่งเช่นกัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[ยูทิลิตีบรรทัดคำสั่งการแยกข้อมูลใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/extracting_TDE.htm)