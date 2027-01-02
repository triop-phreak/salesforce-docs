---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83bbfc270cdc2b570f0589fbbfc5152effd24560f17b4cdd2018e760b4ba197e
title: การเปลี่ยนแปลงโทโพโลยีของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b33bfa02af013372b3e789c08d6e86ee5b63c7bc18d532c0f03744ee631a908c
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเปลี่ยนแปลงโทโพโลยีของ Tableau Server

บทความนี้จะช่วยให้คุณเข้าใจสิ่งที่คุณต้อทำเมื่อทำการเปลี่ยนแปลงโทโพโลยีบางรายการไปยัง Tableau Server การเปลี่ยนแปลง ได้แก่ การเพิ่มหรือนำโหนดออก การเพิ่มหรือนำกระบวนการออกจากโหนด และการเปลี่ยนแปลงจำนวนกระบวนการบนโหนด

## การเพิ่มโหนด

เมื่อคุณเพิ่มโหนดใหม่ไปยัง Tableau Server คุณต้องติดตั้งเอเจนต์บนโหนดนี้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งเอเจนต์บนคลัสเตอร์ Tableau Server โปรดดู [ติดตั้ง Resource Monitoring Tool ของ Tableau](https://help.tableau.com/v0.0/server-linux/th-th/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server) จนกว่าคุณจะติดตั้งเอเจนต์ ข้อมูลเกี่ยวกับโหนดนี้จะไม่รวมอยู่ในรายงาน

## การนำโหนดออก

เมื่อคุณนำโหนดที่มีอยู่ออกจากคลัสเตอร์ Tableau Server คุณต้องอัปเดตสภาพแวดล้อมบนเซิร์ฟเวอร์ RMT

**ใช้ขั้นตอนต่อไปนี้เพื่ออัปเดตสภาพแวดล้อม:**

1. เข้าสู่ระบบอินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT
2. เลือก**สภาพแวดล้อม**ในเมนู**ผู้ดูแลระบบ** เลือกสภาพแวดล้อมที่ควรจะแสดงการเปลี่ยนแปลงนี้
    
    ![เมนูผู้ดูแล Tableau Resource Monitoring Tool](/tableau/next/th-th/server-linux/th-th/Img/rmt-admin-environment-menu.png)
3. เลือก**แก้ไขสภาพแวดล้อม** ซึ่งจะเปิดเผยข้อมูลที่ละเอียดยิ่งขึ้นเกี่ยวกับสภาพแวดล้อม
    
    ![ปุ่มสำหรับสร้างและแก้ไขสภาพแวดล้อม](/tableau/next/th-th/server-linux/th-th/Img/rmt-env-edit.png)
4. เลือกโหนดที่ถูกนำออกจาก Tableau Server ในแท็บ**เซิร์ฟเวอร์** แล้วเลือก**ลบ**
    
    หมายเหตุ: ชื่อของโฮสต์ควรตรงกับชื่อหรือที่อยู่ IP ของโหนด
    
    ![แผงควบคุมเซิร์ฟเวอร์ภายในสภาพแวดล้อม Demo Dot](/tableau/next/th-th/server-linux/th-th/Img/rmt-remove-node.png)

## การลงทะเบียนเอเจนต์ใหม่

อาจมีเหตุการณ์ที่คุณอาจจะต้องลงทะเบียนเอเจนต์ใหม่ กรณีการใช้งานดังกล่าวอาจเป็นเมื่อคุณต้องการนำโหนดเดียวหรือคลัสเตอร์ Tableau ทั้งหมดไปยังสภาพแวดล้อมอื่น ตัวอย่างอื่นคือเมื่อคุณได้สร้างอิมเมจโหนดของ Tableau Server ใหม่ และจำเป็นต้องติดตั้งและลงทะเบียนเอเจนต์ใหม่ ใช้คำแนะนำต่อไปนี้เพื่อลงทะเบียนเอเจนต์ใหม่:

1. ในหน้าอินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT ให้ไปที่**ผู้ดูแลระบบ** -> **สภาพแวดล้อม** เลือกสภาพแวดล้อม คลิกลบเพื่อลบการลงทะเบียนของเอเจนต์สำหรับโหนดนี้ในสภาพแวดล้อมนี้อย่างสมบูรณ์ในแท็บ**เซิร์ฟเวอร์** ซึ่งจะลบประวัติข้อมูลการตรวจสอบที่ได้รวบรวมบนโหนดนี้ ใช้ตัวเลือกนี้สำหรับสถานการณ์ที่คุณยินดีที่จะสูญเสียประวัติ ตัวอย่างเช่น หากคุณวางแผนจะนำโหนดนี้ไปยังสภาพแวดล้อมใหม่ การลบข้อมูลประวัติและเริ่มใหม่อาจเป็นสิ่งที่ยอมรับได้

**หมายเหตุ:** ในอินเทอร์เฟซเว็บเซิร์ฟเวอร์ RMT โหนดแต่ละโหนดใน Tableau Server จะถูกเรียกว่า**เซิร์ฟเวอร์** Tableau Server ทั้งหมดจะเป็นสภาพแวดล้อม หากต้องการข้อมูลเพิ่มเติม โปรดดู [แนวคิด](https://help.tableau.com/v0.0/server-linux/th-th/rmt-concepts.htm)

## ใครสามารถดำเนินการนี้ได้บ้าง

หากต้องการเปลี่ยนแปลงโทโพโลยี คุณต้องเป็นทั้งผู้ดูแลระบบ Tableau Server และผู้ดูแลระบบ Resource Monitoring Tool