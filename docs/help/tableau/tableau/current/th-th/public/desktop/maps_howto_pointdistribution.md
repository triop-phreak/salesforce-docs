---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a469ea4b97d5f1d6d29cf4a04184122ccf986bb6b69bad50fcccee704faa230
title: สร้างแผนที่ที่ไฮไลต์คลัสเตอร์ข้อมูลด้านภาพบน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ec3febf129ae7e4b0b309a9e397d0bbdda2fa52b57b44268ecd1e1cc6b6a51d
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ที่ไฮไลต์คลัสเตอร์ข้อมูลด้านภาพบน Tableau

คุณสามารถสร้างแผนที่บน Tableau Desktop ที่จะช่วยให้คุณเห็นคลัสเตอร์แบบภาพ คล้ายกับตัวอย่างด้านล่างได้ แผนที่ประเภทนี้นั้นเรียกว่าแผนที่การกระจายจุด

แผนที่การกระจายจุดนั้นเหมาะสำหรับการแสดงว่าตำแหน่งจุดข้อมูลของคุณนั้นกระจายอย่างไร

หัวข้อนี้จะอธิบายวิธีการสร้างแผนที่การกระจายจุดง่ายๆ โดยใช้ตัวอย่าง ปฏิบัติตามตัวอย่างในหัวข้อนี้เพื่อเรียนรู้วิธีการกำหนดค่าแหล่งข้อมูลของคุณ และสร้างมุมมองสำหรับแผนที่การกระจายจุด

![แผนที่ที่มีข้อมูลจุดรวมกลุ่มกันในภาคตะวันออกของสหรัฐอเมริกา](/tableau/current/th-th/public/desktop/th-th/Img/pointdistribution_maps1.png)

## แหล่งข้อมูลของคุณ

ในการสร้างแผนที่การกระจายจุด แหล่งข้อมูลของคุณควรจะต้องมีข้อมูลประเภทต่อไปนี้

- พิกัดละติจูดและลองจิจูดสำหรับทุกตำแหน่ง

ตัวอย่างเช่น ตารางต่อไปนี้คือส่วนหนึ่งของแหล่งข้อมูลลูกเห็บซึ่งรวมอยู่ในส่วน [สร้างแผนที่การกระจายจุดในเวิร์กบุ๊กตัวอย่างของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) บน Tableau Public ซึ่งประกอบด้วยคอลัมน์ของละติจูดและลองจิจูดของพายุลูกเห็บทั่วทั้งประเทศสหรัฐอเมริกาตั้งแต่ปี 1955 ถึง 2013

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ลองจิจูด</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## บล็อกการสร้างแผนที่พื้นฐาน

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (มิติข้อมูลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (มิติข้อมูลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>ระบบอัตโนมัติ</i></td></tr></tbody></table>

## สร้างมุมมองแผนที่

ในการปฏิบัติตามตัวอย่างนี้ ให้ดาวน์โหลด [สร้างแผนที่การกระจายจุดในเวิร์กบุ๊กตัวอย่างของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) จาก Tableau Public และเปิดบน Tableau Desktop

1. เปิดเวิร์กชีตใหม่
2. ให้แน่ใจว่าบทบาททางภูมิศาสตร์**ละติจูด**นั้นกำหนดให้กับฟิลด์ละติจูดแล้ว และบทบาททางภูมิศาสตร์**ลองจิจูด**นั้นกำหนดให้กับฟิลด์ลองติจูดแล้ว
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์](https://help.tableau.com/current/public/desktop/th-th/maps_geographicroles.htm#AssignRole)
3. ที่แผงข้อมูล ให้ดับเบิลคลิกที่**ละติจูด**และ**ลองจิจูด**เพื่อเพิ่มไปยังมุมมอง
    
    ฟิลด์ละติจูดและลองจิจูดจะถูกเพิ่มลงในแถบคอลัมน์และแถว และสร้างมุมมองแผนที่ที่มีจุดข้อมูลหนึ่งจุด
    
    ![แผนที่สหรัฐอเมริกามีจุดสีน้ำเงินทำเครื่องหมายรัฐมิสซูรี](/tableau/current/th-th/public/desktop/th-th/Img/pointdistribution_maps2.png)
4. ตรงแถบคอลัมน์ ให้คลิกขวาที่ **ลองจิจูด** แล้วเลือกมิติข้อมูล
    
    ![เมนูดรอปดาวน์พร้อมตัวเลือกในการกรอง จัดรูปแบบ และเปลี่ยนมิติข้อมูลของลองจิจูดเฉลี่ย](/tableau/current/th-th/public/desktop/th-th/Img/pointdistribution_maps3.png)
5. ตรงแผงแถว ให้คลิกขวาที่ **ละติจูด** แล้วเลือกมิติข้อมูล
    
    มุมมองแผนที่จะอัปเดตด้วยตำแหน่งทั้งหมดที่มีในแหล่งข้อมูลของคุณ
    
    **หมายเหตุ**: คุณอาจจะต้องกรองจุดข้อมูลบางส่วนจากมุมมอง
6. ที่การ์ดเครื่องหมาย ให้คลิกที่ขนาด และเลื่อนแถบเลื่อนที่ด้านซ้าย
    
    ![แถบเลื่อนขนาดการ์ดเครื่องหมาย](/tableau/current/th-th/public/desktop/th-th/Img/pointdistribution_maps4.png)

และแผนที่การกระจายจุดของคุณก็เสร็จสมบูรณ์แล้ว จุดข้อมูลของตำแหน่งทั้งหมดในแหล่งข้อมูลของคุณนั้นถูกพล็อตไว้บนแผนที่แล้ว (ลบบางส่วนที่คุณกรองออกจากมุมมองไว้) และคุณก็จะสามารถมองเห็นพายุลูกเห็บส่วนใหญ่ที่เกิดขึ้นที่ฝั่งตะวันออกของประเทศสหรัฐอเมริกาแล้ว

![แผนที่สหรัฐอเมริกาพร้อมเครื่องหมายสีน้ำเงินระบุจุดข้อมูล](/tableau/current/th-th/public/desktop/th-th/Img/pointdistribution_maps5.png)

## ดูเพิ่มเติม:

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build.htm)

[สร้างแผนที่ที่แสดงค่าเชิงปริมาณใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_howto_symbol.htm)