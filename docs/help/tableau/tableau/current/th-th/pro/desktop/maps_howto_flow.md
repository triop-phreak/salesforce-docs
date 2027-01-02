---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 245d0e953ace166ad5368a1c348a6762bc99055e8673c8530bcb309ee63e43c4
title: สร้างแผนที่ที่แสดงเส้นทางเมื่อเวลาผ่านไปใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 543b8feb62aa1c729f27b62ae5f95630651ad829a5173704900d6751d11f5a9d
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ที่แสดงเส้นทางเมื่อเวลาผ่านไปใน Tableau

คุณสามารถสร้างแผนที่ใน Tableau Desktop ที่แสดงเส้นทางในช่วงเวลาหนึ่งได้ คล้ายกับตัวอย่างด้านล่าง แผนที่ประเภทนี้เรียกว่าแผนผังโฟลว์หรือแผนที่เส้นทาง

แผนผังโฟลว์เหมาะอย่างยิ่งเมื่อคุณต้องการแสดงว่ามีบางสิ่งเกิดขึ้นในช่วงเวลาใด เช่น เส้นทางของพายุ

หัวข้อนี้แสดงวิธีการสร้างแผนผังโฟลว์โดยใช้ตัวอย่าง ทำตามตัวอย่างด้านล่างเพื่อเรียนรู้วิธีตั้งค่าแหล่งข้อมูลของคุณ และสร้างมุมมองสำหรับแผนผังโฟลว์

![แผนผังโฟลว์ Tableau](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps1.png)

## แหล่งข้อมูลของคุณ

**หมายเหตุ**: คุณสามารถเชื่อมต่อกับไฟล์เชิงพื้นที่ที่มีลักษณะทางเรขาคณิตเชิงเส้น ตั้งแต่ Tableau เวอร์ชัน 10.4 เป็นต้นไป หากคุณมีข้อมูลเชิงพื้นที่ที่มีลักษณะทางเรขาคณิตเชิงเส้น คุณอาจไม่จำเป็นต้องทำตามขั้นตอนด้านล่าง หากต้องการเรียนรู้วิธีสร้างแผนที่โดยใช้ข้อมูลเชิงพื้นที่ที่มีลักษณะทางเรขาคณิตเชิงเส้น โปรดดู [สร้าง Tableau Maps จากไฟล์เชิงพื้นที่](https://help.tableau.com/current/pro/desktop/th-th/maps_shapefiles.htm)

หากต้องการสร้างแผนผังโฟลว์ แหล่งข้อมูลของคุณควรมีข้อมูลประเภทต่อไปนี้

- พิกัดละติจูดและลองจิจูดสำหรับแต่ละจุดข้อมูลในเส้นทาง
- คอลัมน์สำหรับกำหนดลำดับการเชื่อมต่อจุดต่างๆ (อาจเป็นข้อมูลวันที่หรือตัวเลขที่ป้อนด้วยตนเอง เช่น 1, 2, 3, 4, 5)
- ID ที่ไม่ซ้ำกันสำหรับแต่ละเส้นทาง
- มีจุดข้อมูลเพียงพอที่จะกำหนดแต่ละเส้นทางให้เป็นเส้น

ตัวอย่างเช่น ตารางต่อไปนี้เป็นส่วนย่อยของแหล่งข้อมูลพายุ ซึ่งรวมอยู่ใน[สร้างแผนผังโฟลว์ในเวิร์กบุ๊กตัวอย่างของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) บน Tableau Public โดยประกอบด้วยข้อมูลเกี่ยวกับเส้นทางของพายุ และมีคอลัมน์สำหรับ**ละติจูด**และ**ลองจิจูด** **วันที่** และ**ชื่อพายุ** ในตัวอย่างนี้ คอลัมน์วันที่จะใช้เป็นคำสั่งในการเชื่อมต่อจุดข้อมูล และคอลัมน์ชื่อพายุจะใช้เป็น ID เฉพาะสำหรับแต่ละเส้นทาง

แม้ว่าในตัวอย่างนี้จะแสดงจุดข้อมูลเพียงไม่กี่จุดสำหรับพายุ PAKHAR แต่แหล่งข้อมูลจริงมีรายการเพียงพอที่จะระบุเส้นทางโดยละเอียดสำหรับพายุทุกรายการที่บันทึกไว้ในปี 2012

โปรดทราบว่าตารางยังมีคอลัมน์เสริมอีก 2 คอลัมน์ คือ ลุ่มน้ำและความเร็วลม ฟิลด์เหล่านี้สามารถใช้เพื่อกรองและเพิ่มรายละเอียดภาพให้กับมุมมองได้อย่างรวดเร็ว คุณจะเห็นวิธีการในส่วน[สร้างมุมมองแผนที่](#Build)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ชื่อพายุ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>วันที่</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ลองจิจูด</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ลุ่มน้ำ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ความเร็วลม (น็อต)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 0:00:00 น.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 6:00:00 น.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12:00:00 น.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 18:00:00</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/27/12 0:00:00 น.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3/27/12 6:00:00 น.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114.300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">แปซิฟิกตะวันตก</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## บล็อกการสร้างแผนที่พื้นฐาน:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>รายละเอียด</b>:</td><td><i>มิติข้อมูล</i> (ID ที่ไม่ซ้ำกันสำหรับแต่ละเส้นทาง)</td></tr><tr><td><b>เส้นทาง</b>:</td><td><i>ฟิลด์วันที่</i>หรือ<i>ฟิลด์สั่งซื้อ</i>เพื่อกำหนดลำดับเพื่อเชื่อมต่อจุดข้อมูล</td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>เส้น</i></td></tr></tbody></table>

## สร้างมุมมองแผนที่

หากต้องการทำตามตัวอย่างนี้ ให้ดาวน์โหลด[สร้างแผนผังโฟลว์ใน Tableau ตัวอย่างเวิร์กบุ๊ก](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet)จาก Tableau Public และเปิดใน Tableau Desktop

1. เปิดเวิร์กชีตใหม่
2. ในแผง**ข้อมูล**ใต้การวัดผล ให้คลิกสองครั้งที่**ละติจูด**และ**ลองจิจูด**
    
    ฟิลด์ละติจูดและลองจิจูดจะถูกเพิ่มลงในแถบคอลัมน์และแถว และสร้างมุมมองแผนที่ที่มีจุดข้อมูลหนึ่งจุด
3. จากมิติข้อมูล ให้ลาก**ชื่อพายุ**ไปที่รายละเอียดบนการ์ดเครื่องหมาย
    
    มุมมองแผนที่จะอัปเดตด้วยจุดข้อมูลสำหรับพายุทั้งหมดในแหล่งข้อมูล ในขั้นตอนต่อไป คุณจะจำกัดพายุให้เหลือเฉพาะที่เกิดในมหาสมุทรแปซิฟิกตะวันตกในปี 2012
4. จากมิติข้อมูล ลาก**วันที่**ไปยังแผงตัวกรอง
5. ในกล่องโต้ตอบ “กรอง \[วันที่\]” ที่ปรากฏขึ้น ให้เลือกปี แล้วคลิกถัดไป
6. ในกล่องโต้ตอบ “กรอง \[ปีของวันที่\]” ที่ปรากฏขึ้น ให้คลิก 2012 แล้วคลิกตกลง
    
    มุมมองแผนที่จะอัปเดตเพื่อแสดงเฉพาะพายุที่เกิดขึ้นในปี 2012
7. จากมิติข้อมูล ลากลุ่มน้ำไปที่แผงตัวกรอง
8. ในกล่องโต้ตอบ “กรองฟิลด์ \[ลุ่มน้ำ\] ที่ปรากฏขึ้น ให้เลือก**แปซิฟิกตะวันตก** และจากนั้นคลิกตกลง
    
    มุมมองแผนที่จะอัปเดตเพื่อแสดงเฉพาะพายุที่เกิดขึ้นในส่วนตะวันตกของมหาสมุทรแปซิฟิก
    
    ![แผนที่วงกลมสีน้ำเงินกระจายไปทั่วมหาสมุทรแปซิฟิกตะวันตกเพื่อแสดงตำแหน่งของพายุ](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps2.png)
9. บนการ์ดเครื่องหมาย ให้คลิกเมนูดรอปดาวน์ประเภทเครื่องหมาย แล้วเลือกเส้น
    
    ![เมนูดรอปดาวน์ในการ์ดเครื่องหมายที่ขยายเพื่อแสดงตัวเลือกประเภทแผนภูมิต่างๆ โดยเลือกแผนภูมิเส้นด้วย](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps3.png)
    
    ปุ่มเส้นทางจะปรากฏบนการ์ดเครื่องหมาย และมุมมองแผนที่จะอัปเดตด้วยเส้นที่เชื่อมต่อทุกจุดข้อมูล
    
    ![แผนที่เส้นทางพายุทั่วเอเชียตะวันออกในปี 2012](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps4.png)
10. จากมิติข้อมูล ลาก**วันที่**ไปยังเส้นทางบนการ์ดเครื่องหมาย
    
    เส้นจะหายไป เนื่องจากฟิลด์วันที่มีการตั้งค่าเป็นปีแบบแยกกัน เนื่องจากฟิลด์วันที่ในแหล่งข้อมูลพายุประกอบด้วยวัน เดือน ปี และเวลา ข้อมูลนี้จึงไม่ใช่ระดับรายละเอียดที่ถูกต้องสำหรับฟิลด์นี้
11. บนการ์ดเครื่องหมาย ให้คลิกขวาที่ฟิลด์**ปี(วันที่)** แล้วเลือกวันที่ที่แน่นอน
    
    ตอนนี้ มุมมองแผนที่จะอัปเดตด้วยจุดข้อมูลสำหรับวันที่และเวลาที่บันทึกไว้ทั้งหมด และคุณสามารถดูแต่ละเส้นทางของพายุแต่ละลูกได้แล้ว
    
    ![แผนที่เส้นทางพายุทั่วเอเชียตะวันออกในปี 2012](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps5.png)
12. จากการวัดผล ให้ลาก**ความเร็วลม**ไปที่ขนาดบนการ์ดเครื่องหมาย
    
    มุมมองแผนที่จะอัปเดตเพื่อแสดงความเร็วลมที่แตกต่างกันไปตามแต่ละเส้นทางของพายุ
13. บนการ์ดเครื่องหมาย ให้คลิกขวาที่ฟิลด์ **SUM(ความเร็วลม)** และเลือกการวัดผล \> ค่าเฉลี่ย
14. จากมิติข้อมูล ให้ลาก**ชื่อพายุ**ไปที่สีบนการ์ดเครื่องหมาย
    
    แต่ละเส้นทางของพายุจะมีการกำหนดสีและแผนผังโฟลว์เสร็จสมบูรณ์แล้ว

ตอนนี้ คุณสามารถดูเส้นทางที่บันทึกไว้ทั้งหมดของพายุที่เกิดขึ้นในลุ่มน้ำแปซิฟิกตะวันตกในปี 2012 ได้แล้ว คุณยังสามารถดูได้ว่าจุดใดในเส้นทางที่มีความเร็วลมแรงที่สุด

![แผนที่เส้นทางพายุทั่วเอเชียตะวันออกในปี 2012](/tableau/current/th-th/pro/desktop/th-th/Img/flow_maps6.png)

## ดูเพิ่มเติม:

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/maps_build.htm)

[สร้างแผนที่ที่แสดงเส้นทางระหว่างต้นทางกับปลายทางใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/maps_howto_origin_destination.htm)

โพสต์ของชุมชน Tableau: [แผนที่ต้นทาง-ปลายทาง (หรือแผนผังโฟลว์)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)