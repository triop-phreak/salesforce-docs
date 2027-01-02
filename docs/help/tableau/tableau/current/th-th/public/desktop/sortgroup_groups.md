---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 452007cbbfb3d2a3dccc9731643709873efdb8b6f80735bd580638440c83679f
title: แก้ไขข้อผิดพลาดเกี่ยวกับข้อมูล หรือรวมสมาชิกมิติข้อมูลด้วยการจัดกลุ่มข้อมูลของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98e70f294310d82b39db0bc248d956fb6b5b212c7bef3371582de3d5070ac6c2
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ไขข้อผิดพลาดเกี่ยวกับข้อมูล หรือรวมสมาชิกมิติข้อมูลด้วยการจัดกลุ่มข้อมูลของคุณ

หากคุณกำลังใช้กลุ่มเพื่อแก้ไขข้อผิดพลาดของข้อมูล (ตัวอย่างเช่น เพื่อรวม “CA” และ “California”) หรือเพื่อรวมสมาชิกมิติข้อมูล (ตัวอย่างเช่น เพื่อรวมภูมิภาค “ตะวันออก” และ “ตะวันตก”) ตัวเลือกที่ง่ายที่สุดคือการเลือกส่วนหัวในมุมมอง

1. กดปุ่ม CTRL หรือ Shift บนแป้นพิมพ์ค้างไว้เพื่อเลือกส่วนหัวหลายรายการในมุมมอง บน Mac ให้กดปุ่ม Command ค้างไว้
2. หากต้องการสร้างกลุ่ม ให้ทำอย่างใดอย่างหนึ่งดังต่อไปนี้
    
    - บน Tableau Desktop ให้คลิกปุ่มกลุ่ม![ไอคอนแนบคลิปหนีบกระดาษและไอคอนเมนูบริบท](/tableau/current/th-th/public/desktop/th-th/Img/ad-hoc1.png)บนแถบเครื่องมือ คลิกขวาและเลือกกลุ่มหรือคลิกไอคอนกลุ่มบน Tooltip
    - บน Tableau Server หรือ Tableau Cloud ให้คลิกที่ไอคอนกลุ่มบน Tooltip
    
    ![แผนภูมิแท่งที่มีสองแถวและสามคอลัมน์ คอลัมน์แรกมีชื่อว่าหมวดหมู่ย่อยและประกอบด้วยค่า อุปกรณ์เสริม เครื่องใช้ในบ้าน งานศิลปะ แฟ้ม](/tableau/current/th-th/public/desktop/th-th/Img/ad-hoc2.png)

สมาชิกที่เลือกจะได้รับการรวมเข้าเป็นสมาชิกเดียว ในตัวอย่างนี้ มุมมองจะแสดง SUM(ยอดขาย) ของแฟ้ม ซองจดหมาย และตัวยึดทั้งหมดเป็นเครื่องหมายเดียว ค่าเริ่มต้นจะได้รับการสร้างขึ้นโดยอัตโนมัติโดยใช้ชื่อสมาชิกที่รวมกัน มิติข้อมูลบนแผงแถวหรือคอลัมน์จะได้รับการแทนที่ด้วยฟิลด์ที่จัดกลุ่มใหม่

![แผนภูมิแท่งที่มีสองคอลัมน์ คอลัมน์แรกมีชื่อว่า "หมวดหมู่ย่อย" และมีหมวดหมู่ย่อยของผลิตภัณฑ์ คอลัมน์ที่สองมีชื่อว่า "ยอดขาย" และประกอบด้วยผลรวมยอดขายสำหรับแต่ละหมวดหมู่ย่อย](/tableau/current/th-th/public/desktop/th-th/Img/ad-hoc3.png)