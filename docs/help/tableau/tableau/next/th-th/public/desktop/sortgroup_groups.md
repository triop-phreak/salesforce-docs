---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6617229a3b2f3fe086602603f43e1fa4f329a65f42a6eb5297e5ea4d8e19650
title: แก้ไขข้อผิดพลาดเกี่ยวกับข้อมูล หรือรวมสมาชิกมิติข้อมูลด้วยการจัดกลุ่มข้อมูลของคุณ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d528c2c1c9dbac39bd1592966a1f8b0dbd126e87f7761550363c35a3e05d9d6f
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
    
    - บน Tableau Desktop ให้คลิกปุ่มกลุ่ม![ไอคอนแนบคลิปหนีบกระดาษและไอคอนเมนูบริบท](/tableau/next/th-th/public/desktop/th-th/Img/ad-hoc1.png)บนแถบเครื่องมือ คลิกขวาและเลือกกลุ่มหรือคลิกไอคอนกลุ่มบน Tooltip
    - บน Tableau Server หรือ Tableau Cloud ให้คลิกที่ไอคอนกลุ่มบน Tooltip
    
    ![แผนภูมิแท่งที่มีสองแถวและสามคอลัมน์ คอลัมน์แรกมีชื่อว่าหมวดหมู่ย่อยและประกอบด้วยค่า อุปกรณ์เสริม เครื่องใช้ในบ้าน งานศิลปะ แฟ้ม](/tableau/next/th-th/public/desktop/th-th/Img/ad-hoc2.png)

สมาชิกที่เลือกจะได้รับการรวมเข้าเป็นสมาชิกเดียว ในตัวอย่างนี้ มุมมองจะแสดง SUM(ยอดขาย) ของแฟ้ม ซองจดหมาย และตัวยึดทั้งหมดเป็นเครื่องหมายเดียว ค่าเริ่มต้นจะได้รับการสร้างขึ้นโดยอัตโนมัติโดยใช้ชื่อสมาชิกที่รวมกัน มิติข้อมูลบนแผงแถวหรือคอลัมน์จะได้รับการแทนที่ด้วยฟิลด์ที่จัดกลุ่มใหม่

![แผนภูมิแท่งที่มีสองคอลัมน์ คอลัมน์แรกมีชื่อว่า "หมวดหมู่ย่อย" และมีหมวดหมู่ย่อยของผลิตภัณฑ์ คอลัมน์ที่สองมีชื่อว่า "ยอดขาย" และประกอบด้วยผลรวมยอดขายสำหรับแต่ละหมวดหมู่ย่อย](/tableau/next/th-th/public/desktop/th-th/Img/ad-hoc3.png)