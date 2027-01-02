---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 333c7c1d24d00f0a9778a09cd349b7de8d344c2ff95cef7d565bf2f7da9442aa
title: สร้างแผนที่ที่แสดงเส้นทางระหว่างต้นทางกับปลายทางใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bdb9ea4510641448bb266f3ff2a0758a51fe44c9ac6f5851980bd40a9bcf4a3
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ที่แสดงเส้นทางระหว่างต้นทางกับปลายทางใน Tableau

คุณสามารถสร้างแผนที่ใน Tableau Desktop ที่แสดงเส้นทางระหว่างต้นทางกับปลายทางได้ แผนที่ประเภทนี้เรียกว่าแผนที่แมงมุมหรือแผนที่ต้นทาง-ปลายทาง

แผนที่แมงมุมเหมาะอย่างยิ่งเมื่อคุณทำงานกับศูนย์กลางที่เชื่อมต่อกับจุดต่างๆ โดยรอบ ซึ่งเป็นวิธีที่ยอดเยี่ยมในการแสดงเส้นทางระหว่างตำแหน่งต้นทางกับตำแหน่งปลายทางอย่างน้อยหนึ่งแห่ง

การสร้างแผนที่แมงมุมใน Tableau มีด้วยกันหลายวิธี หัวข้อนี้จะแสดงวิธีการสร้างแผนที่แมงมุมผ่าน 2 ตัวอย่าง ทำตามตัวอย่างในหัวข้อนี้เพื่อเรียนรู้วิธีตั้งค่าแหล่งข้อมูลของคุณ และสร้างมุมมองสำหรับแผนที่แมงมุม 2 แบบที่แตกต่างกัน

หากต้องการตัวอย่างอื่นๆ ที่อาจเหมาะสมกับข้อมูลของคุณมากขึ้น โปรดดูเวิร์กบุ๊กต่อไปนี้ใน Tableau Public:

- [แบนด์วิดท์ของหอวิทยุที่ Puget Sound](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [กลยุทธ์การคัดสรรบุคลากรในพรีเมียร์ลีกอังกฤษ](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [ความล่าช้าของเที่ยวบินขาออกของสหรัฐฯ ในปี 2014](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

หมายเหตุ: ในตัวอย่างต่อไปนี้ แหล่งข้อมูลจะมีจุดต่างๆ โดยแต่ละจุดมีรหัสเส้นทางที่ไม่ซ้ำกันและอยู่ในแถวที่ต่างกัน หากข้อมูลต้นทางและปลายทางของคุณอยู่ในแถวเดียวกัน คุณสามารถใช้ฟังก์ชัน MAKELINE เพื่อสร้างเครื่องหมายเส้นระหว่างจุดเชิงพื้นที่สองจุดได้ โปรดดู[สร้างการแสดงเป็นภาพโดยใช้ MAKELINE](https://help.tableau.com/current/public/desktop/th-th/functions_functions_spatial.htm#Create2)

## ตัวอย่างที่ 1: การจราจรของสถานีรถไฟใต้ดินในกรุงปารีส ประเทศฝรั่งเศส

เรียนรู้วิธีสร้างกันเลย

### ตั้งค่าแหล่งข้อมูลของคุณ

หากต้องการสร้างแผนที่แมงมุมประเภทนี้ใน Tableau แหล่งข้อมูลของคุณควรมีข้อมูลต่อไปนี้

- รหัสเส้นทางสำหรับทุกเส้นทางโดยไม่ซ้ำกัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[คอลัมน์กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง)](#LineGroup) ด้านล่าง
- ตัวเลขเพื่อกำหนดลำดับการวาดของแต่ละจุดข้อมูล (ตำแหน่ง) หากต้องการข้อมูลเพิ่มเติม โปรดดู[คอลัมน์ลำดับของจุด](#Order)ที่ด้านล่าง
- พิกัดละติจูดและลองจิจูดสำหรับทุกตำแหน่ง ดูตารางตัวอย่างด้านล่าง
- คอลัมน์ที่มีชื่อตำแหน่งของคุณ (แนะนำ แต่ไม่จำเป็น)

ตารางต่อไปนี้เป็นส่วนย่อยของแหล่งข้อมูลการขนส่ง ซึ่งรวมอยู่ใน[สร้างแผนที่แมงมุมในเวิร์กบุ๊กตัวอย่างที่ 1 ของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) บน Tableau Public โดยจะประกอบด้วยข้อมูลการจราจรของรถไฟใต้ดินสำหรับรถไฟใต้ดินทุกสายในกรุงปารีส ประเทศฝรั่งเศส ตัวอย่างนี้จะมีสถานีรถไฟใต้ดิน 3 สถานีแรกสำหรับรถไฟใต้ดิน 2 สาย และมีคอลัมน์ที่จำเป็น ได้แก่ **กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง),** **ลำดับของจุด,** **ละติจูด** และ**ลองจิจูด** นอกจากนี้ยังมีคอลัมน์เพิ่มเติม คือ **สาย** **สถานี** และ**การจราจร** เพื่อเพิ่มความชัดเจนและองค์ประกอบ แต่ไม่จำเป็นต้องสร้างมุมมองแผนที่

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>เส้น</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ลำดับของจุด</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>สถานี</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ลองจิจูด</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>การเข้าชม</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14,275,382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9,843,051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6,902,931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaures</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3,847,782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687,237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48.847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2.264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2,222,709</td></tr></tbody></table>

**คอลัมน์กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง)**

แต่ละเส้นทางจะมีคีย์หรือสตริงที่ไม่ซ้ำกัน ซึ่งจะเพิ่มไปยังทุกตำแหน่งในเส้นทางนั้น

ในตัวอย่างนี้ คอลัมน์กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง) ใช้เพื่อระบุแต่ละเส้นทางโดยไม่ซ้ำกัน คุณจะใช้คอลัมน์นี้เพื่อสร้างแผนที่แมงมุมของคุณ

ตัวอย่างเช่น ในตารางด้านบน มีรถไฟใต้ดิน 2 สาย (1 และ 10 Boucle) และแต่ละสายของรถไฟใต้ดินเหล่านั้นมีรหัสเส้นทางที่ไม่ซ้ำกันซึ่งแสดงอยู่ในคอลัมน์**กลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง)** สำหรับรถไฟใต้ดินสาย 1 กลุ่มเส้นทางการเดินรถคือ 1 สำหรับรถไฟใต้ดินสาย 10 Boucle กลุ่มเส้นทางการเดินรถคือ 10 ทุกตำแหน่งในสายแรกมีกลุ่มเส้นทางการเดินรถที่ 1 และทุกตำแหน่งในสาย 10 Boucle มีกลุ่มเส้นทางการเดินรถที่ 10

คอลัมน์ลำดับของจุด

คอลัมน์นี้กำหนดลำดับจุดและทิศทางที่เส้นลากจากจุดข้อมูลแรกไปยังจุดข้อมูลสุดท้ายบนแผนที่ของคุณ ซึ่งในตัวอย่างนี้คือจุดเริ่มต้นและจุดสิ้นสุดของเส้นทางรถไฟใต้ดิน ฟิลด์นี้มีความสำคัญอย่างยิ่งหากคุณมีสถานที่มากกว่า 2 แห่งในเส้นทาง เนื่องจากจะดึงเส้นทางของคุณตามลำดับที่ต้องการ (คิดว่าเหมือนเป็นการเชื่อมต่อจุดต่างๆ)

ในตารางตัวอย่างด้านบน มี 3 สถานีในสาย 1 เรียงตามลำดับจาก La Défense (Grande Arche) ไปยัง Pont de Neuilly โดยใช้ตัวเลข **1** ถึง **3** ในคอลัมน์**ลำดับของจุด** เช่นเดียวกับสาย 10 Boucle

### บล็อกการสร้างแผนที่พื้นฐาน:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>รายละเอียด</b>:</td><td><i>ฟิลด์รหัสเส้นทาง</i> (มิติข้อมูลแบบแยกกัน)</td></tr><tr><td><b>เส้นทาง</b>:</td><td><i>ฟิลด์ลำดับ</i> (มิติข้อมูลแบบต่อเนื่อง)</td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>เส้น</i></td></tr></tbody></table>

### สร้างมุมมองแผนที่

หากต้องการทำตามตัวอย่างนี้ ให้ดาวน์โหลด[สร้างแผนที่แมงมุมในเวิร์กบุ๊กตัวอย่างที่ 1 ของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) จาก Tableau Public และเปิดใน Tableau Desktop

1. ใน**สร้างแผนที่แมงมุมในเวิร์กบุ๊กตัวอย่างของ Tableau** ให้คลิกไอคอนเวิร์กชีตใหม่
2. ในเวิร์กชีตใหม่ จากการวัดผล ให้ลากลองจิจูดไปที่แถบคอลัมน์ และละติจูดไปที่แผงแถว
3. จากแผงข้อมูล ให้ลากกลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง) ไปที่รายละเอียดบนการ์ดเครื่องหมาย
4. บนการ์ด “เครื่องหมาย” ให้คลิกเมนูดรอปดาวน์ประเภทเครื่องหมาย แล้วเลือกเส้น
    
    มุมมองแผนที่จะอัปเดตด้วยเส้นที่เชื่อมต่อทุกจุด ปุ่มเส้นทางควรปรากฏบนการ์ดเครื่องหมาย
    
    ![แผนภูมิเส้นบนแผนที่](/tableau/current/th-th/public/desktop/th-th/Img/spidermap7.png)
5. จากแผงข้อมูล ให้ลากลำดับของจุดไปยังสีบนการ์ดเครื่องหมาย
    
    ลำดับของจุดจะถูกรวมเป็นผลรวม
6. บนการ์ดเครื่องหมาย ให้คลิกขวาที่ฟิลด์ SUM(ลำดับของจุด) และเลือกมิติ
    
    มุมมองแผนที่อัปเดตด้วยสายสำหรับรถไฟใต้ดินทุกสาย
    
    ![แผนที่แสดงเครือข่ายเส้นสีน้ำเงิน](/tableau/current/th-th/public/desktop/th-th/Img/spidermap8.png)
7. จากแผงข้อมูล ให้ลากกลุ่มเส้นทางการเดินรถ (รหัสเส้นทาง) ไปที่สีบนการ์ดเครื่องหมาย
    
    ตอนนี้แต่ละสายมีสีของตัวเองที่สัมพันธ์กัน และมีการเพิ่มคำอธิบายสีลงในมุมมอง
8. จากแผงข้อมูล ให้ลากลองจิจูด ไปยังแถบคอลัมน์ และวางมันไว้ทางขวาของฟิลด์ลองติจูดแรก
    
    ตอนนี้มีฟิลด์ลองจิจูด 2 ฟิลด์บนแถบคอลัมน์ มุมมองจะอัปเดตด้วยแผนที่สองรายการที่เหมือนกัน การ์ดเครื่องหมายจะอัปเดตด้วย 2 แท็บ: แท็บหนึ่งสำหรับแผนที่ทางด้านซ้าย และอีกแท็บสำหรับแผนที่ทางด้านขวา คุณสามารถปรับแต่งแต่ละแท็บเหล่านี้เพื่อเปลี่ยนรายละเอียดภาพของแต่ละมุมมองแผนที่ได้ โดยจะมีแท็บ “ทั้งหมด” เพื่อควบคุมรายละเอียดภาพในทั้งสองแผนที่พร้อมกัน
    
    ![การ์ดเครื่องหมายแบบดรอปดาวน์พร้อมเลือกประเภทเครื่องหมายเส้น](/tableau/current/th-th/public/desktop/th-th/Img/spidermap9.png)
9. บนการ์ดเครื่องหมาย ให้คลิกแท็บ **AVG(ลองจิจูด) (2)** ด้านล่าง
10. บนการ์ดเครื่องหมาย ใต้แท็บ AVG (ลองจิจูด) ด้านล่าง ให้คลิกเมนูดรอปดาวน์ประเภทของเครื่องหมาย แล้วเลือกอัตโนมัติ
    
    มุมมองแผนที่ทางขวาจะอัปเดตเป็นแผนที่แบบจุด
    
    ![แผนที่แกนคู่โดยมีแผนที่แมงมุมอยู่ถัดจากแผนที่จุด](/tableau/current/th-th/public/desktop/th-th/Img/spidermap11.png)
11. ในแถบคอลัมน์ ให้คลิกขวาที่ฟิลด์ AVG (ลองจิจูด) ที่สอง (ทางด้านขวา) แล้วเลือกแกนคู่
    
    ![แผนที่แกนคู่โดยมีแผนที่แมงมุมอยู่ถัดจากแผนที่จุด](/tableau/current/th-th/public/desktop/th-th/Img/spidermap10.png)
    
    ขณะนี้มุมมองแผนที่ของคุณซ้อนทับอีกมุมมองแล้ว
12. จากแผงข้อมูล ให้ลากการจราจรไปยังขนาดที่การ์ดเครื่องหมาย “AVG (ลองจิจูด)” ด้านล่าง
    
    ขนาดของจุดข้อมูลจะมีการอัปเดตเพื่อแสดงปริมาณการจราจรต่อสถานี
13. บนการ์ดเครื่องหมาย ให้คลิกขนาด แล้วเลื่อนแถบเลื่อนไปทางขวา
14. บนการ์ดเครื่องหมาย ให้คลิกสี จากนั้นภายใต้เอฟเฟกต์ ให้คลิกเมนูดรอปดาวน์**เส้นขอบ** แล้วเลือกสี
    
    ขณะนี้มุมมองเสร็จสมบูรณ์แล้ว คุณสามารถค้นหาสถานีที่สายรถไฟใต้ดินแต่ละสายที่มีการจราจรหนาแน่นที่สุดได้อย่างรวดเร็ว
    
    ![แผนที่แมงมุมพร้อมเส้นเชื่อมต่อไปยังฮับต่างๆ](/tableau/current/th-th/public/desktop/th-th/Img/spidermap12.png)

#### กรองจำนวนข้อมูลในมุมมอง

หากคุณต้องการกรองจำนวนสายที่คุณเห็นในมุมมอง

- จากแผงข้อมูล ให้ลากกลุ่มเส้นทางการเดินรถไปยังแผงตัวกรอง
    
    คุณยังสามารถคลิกขวาที่ฟิลด์กลุ่มเส้นทางการเดินรถ และเลือกแสดงตัวกรองเพื่อแสดงการ์ดตัวกรองในมุมมองได้  
    ![กลุ่มเส้นในแผนที่แมงมุม](/tableau/current/th-th/public/desktop/th-th/Img/maps_build9.png)

## ตัวอย่างที่ 2: ข้อมูลการแชร์จักรยานในซีแอตเทิล รัฐวอชิงตัน

เรียนรู้วิธีสร้างกันเลย

### ตั้งค่าแหล่งข้อมูลของคุณ

คล้ายกับตัวอย่างแรก สำหรับแผนที่แมงมุมประเภทนี้ แหล่งข้อมูลของคุณควรมีข้อมูลต่อไปนี้

- รหัสเส้นทางสำหรับทุกเส้นทางโดยไม่ซ้ำกัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[คอลัมน์รหัสเส้นทาง](#Path)ด้านล่าง
- พิกัดละติจูดและลองจิจูดสำหรับทุกตำแหน่ง ดูตารางตัวอย่างด้านล่าง

- สองแถวในแหล่งข้อมูลของคุณสำหรับแต่ละเส้นทาง คุณควรมีหนึ่งแถวสำหรับข้อมูลตำแหน่งต้นทาง และอีกแถวหนึ่งสำหรับข้อมูลตำแหน่งปลายทาง โดยทำซ้ำเช่นนี้ทุกเส้นทาง ซึ่งนี่เป็นขั้นตอนสำคัญที่ช่วยให้ Tableau สามารถวาดเส้นทางของคุณได้อย่างถูกต้อง หากต้องการข้อมูลเพิ่มเติม โปรดดู[แถวต้นทาง-ปลายทาง](#Origin)ด้านล่าง

- คอลัมน์ที่มีชื่อตำแหน่งของคุณ (แนะนำ แต่ไม่จำเป็น)

ตัวอย่างนี้เป็นส่วนย่อยของแหล่งข้อมูลการแชร์จักรยานในซีแอตเทิล ซึ่งรวมอยู่ใน[สร้างแผนที่แมงมุมในเวิร์กบุ๊กตัวอย่างที่ 2 ของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) ซึ่งจะมีคอลัมน์สำหรับ**ต้นทาง-ปลายทาง** **สถานี** **รหัสเส้นทาง** **ละติจูด** และ**ลองจิจูด** มีเพียง 3 คอลัมน์สุดท้ายในแหล่งข้อมูลนี้เท่านั้นที่จำเป็นในการสร้างแผนที่แมงมุม แต่คอลัมน์ต้นทาง-ปลายทางและชื่อตำแหน่งจะให้ความชัดเจนและการจัดระเบียบเพิ่มเติม

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ต้นทาง-ปลายทาง</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>สถานี</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>รหัสเส้นทาง</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ลองจิจูด</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34410</td></tr></tbody></table>

แถวต้นทาง-ปลายทาง

สำหรับแต่ละเส้นทางที่คุณต้องการสร้าง คุณต้องมีแถวสำหรับตำแหน่งต้นทาง และแถวสำหรับตำแหน่งปลายทางในแหล่งข้อมูลของคุณ หมายความว่าตำแหน่งต้นทางของคุณจะจับคู่กับตำแหน่งปลายทางทุกแห่ง

ตัวอย่างเช่น เมื่อแสดงเส้นทางระหว่างตำแหน่งแชร์จักรยานต้นทางกับตำแหน่งปลายทางหลายแห่งในเมือง คุณต้องมีแถวสำหรับตำแหน่งต้นทาง และแถวสำหรับตำแหน่งปลายทางสำหรับ_ทุกเส้นทาง_

ในตัวอย่างข้างต้น สถานีต้นทาง BT-01 จับคู่กับสถานที่ปลายทางหลายแห่ง (BT-01, BT-03, BT-04, BT-05) เพื่อแสดงว่าจักรยานเช็กเอาต์จากตำแหน่ง BT-01 และส่งคืนแล้ว ไม่ว่าจะไปตำแหน่งเดียวกันหรือไปยังตำแหน่งอื่น คู่ต้นทาง-ปลายทางแต่ละคู่จะมีรหัสสีเพื่อแสดงว่าคู่นั้นประกอบกันเป็นเส้นทางเดียว และมีคอลัมน์สำหรับต้นทาง-ปลายทางเพื่อแสดงแนวคิดนี้เพิ่มเติม แต่คอลัมน์นี้ไม่จำเป็นนัก

คอลัมน์รหัสเส้นทาง

คอลัมน์รหัสเส้นทางใช้เพื่อระบุเส้นทางต้นทาง-ปลายทางที่ไม่ซ้ำกันในแต่ละเส้นทาง คุณจะใช้คอลัมน์นี้เพื่อสร้างแผนที่แมงมุมของคุณ

สำหรับแต่ละตำแหน่งต้นทางและปลายทาง จะมีคีย์หรือสตริงเฉพาะที่ระบุว่าเป็นคู่

ในตัวอย่างด้านล่าง สำหรับเส้นทางต้นทาง-ปลายทางแรก รหัสเส้นทางคือ BT-01\_BT-01 สำหรับเส้นทางต้นทาง-ปลายทางที่สอง รหัสเส้นทางคือ BT-01\_BT-03 แต่ละรหัสเส้นทางจะแสดงสองครั้ง ครั้งแรกสำหรับตำแหน่งต้นทาง และอีกครั้งสำหรับตำแหน่งปลายทาง อีกครั้ง แต่ละคู่มีรหัสสีเพื่อระบุว่าเป็นเส้นทางเดียว

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ต้นทาง-ปลายทาง</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ชื่อสถานที่</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>รหัสเส้นทาง</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ลองจิจูด</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ต้นทาง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ปลายทาง</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34843</td></tr></tbody></table>

**หมายเหตุ**: รหัสเส้นทางของคุณสามารถเป็นอะไรก็ได้ตามที่คุณต้องการ แต่หากคุณต้องการสร้างฟิลด์ที่คำนวณที่ซับซ้อนเพื่อช่วยกรองตำแหน่งในภายหลัง สิ่งนี้จะช่วยได้หากรหัสเส้นทางของคุณสอดคล้องกันในทุกเส้นทาง วิธีที่ยอดเยี่ยมในการทำเช่นนี้คือการสร้างรหัสเส้นทางที่ประกอบรวมด้วยชื่อตำแหน่งต้นทางและปลายทางของคุณ โดยคั่นด้วยตัวคั่น ตัวอย่างเช่น รหัสเส้นทางสำหรับตำแหน่งต้นทาง BT-01 และตำแหน่งปลายทาง BT-03 คือ BT-01\_BT-03 สำหรับตัวอย่างสาเหตุที่คุณอาจต้องการทำเช่นนี้ โปรดดูส่วน [ตัวเลือกที่ 2: สร้างตัวกรองแบบไดนามิก:](#Filterodmaps)

### บล็อกการสร้างแผนที่พื้นฐาน:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (มิติข้อมูลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (มิติข้อมูลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>รายละเอียด</b>:</td><td>ฟิลด์<i>รหัสเส้นทาง</i> (มิติข้อมูลแบบแยกกัน)</td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>เส้น</i></td></tr></tbody></table>

### สร้างมุมมองแผนที่

เมื่อตั้งค่าแหล่งข้อมูลของคุณแล้ว คุณสามารถเชื่อมต่อกับ Tableau Desktop และสร้างแผนที่แมงมุมได้ หากต้องการทำตามตัวอย่างนี้ ให้ดาวน์โหลด[สร้างแผนที่แมงมุมในเวิร์กบุ๊กตัวอย่างที่ 2 ของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) จาก Tableau Public

1. จากแผงข้อมูล ให้ลากลองจิจูดไปยังแถบคอลัมน์ และละติจูดไปยังแผงแถว
2. บนแถบคอลัมน์ ให้คลิกขวาที่ฟิลด์ลองจิจูด แล้วเลือกมิติข้อมูล ทำเช่นเดียวกันกับฟิลด์ละติจูดบนแผงแถว
    
    สิ่งนี้จะทำให้แน่ใจได้ว่า Tableau ไม่ได้รวมตำแหน่งต้นทางและปลายทางของคุณ

คุณควรเห็นตำแหน่งทั้งหมดในแหล่งข้อมูลเป็นจุดข้อมูลบนแผนที่ของคุณ ในตัวอย่างนี้ มีจุดข้อมูลสำหรับตำแหน่งการแชร์จักรยานทุกแห่งในแหล่งข้อมูล

![แผนที่จุดง่ายๆ ของสถานที่ในซีแอตเทิล](/tableau/current/th-th/public/desktop/th-th/Img/spidermap2.png)

5. บนการ์ดเครื่องหมาย ให้คลิกเมนูดรอปดาวน์ประเภทเครื่องหมาย แล้วเลือกเส้น มุมมองจะมีการอัปเดตเพื่อแสดงเส้นที่เชื่อมต่อแต่ละจุดข้อมูล และการ์ดเครื่องหมายจะอัปเดตด้วยปุ่มเส้นทาง
    
    ![แผนที่ที่มีเส้นทางหลายเส้นเชื่อมต่อจุดต่างๆ บนแนวชายฝั่ง](/tableau/current/th-th/public/desktop/th-th/Img/spidermap5.png)
6. จากแผงข้อมูล ให้ลากรหัสเส้นทางไปที่รายละเอียดบนการ์ดเครื่องหมาย

หากคุณมีคู่ต้นทางและปลายทางเพียงไม่กี่คู่ มุมมองของคุณอาจมีลักษณะดังนี้

![แผนที่แมงมุมที่มีเส้นขยายจากโหนดส่วนกลาง](/tableau/current/th-th/public/desktop/th-th/Img/spidermap3.png)

อย่างไรก็ตาม หากคุณมีคู่ต้นทางและปลายทางหลายคู่ มุมมองของคุณอาจมีลักษณะดังนี้

![แผนที่ที่มีเส้นทางหลายเส้นเชื่อมต่อจุดต่างๆ บนแนวชายฝั่ง](/tableau/current/th-th/public/desktop/th-th/Img/spidermap4.png)

ซึ่งเป็นเรื่องปกติมาก และสามารถแก้ไขได้โดยการกรองเส้นทางส่วนใหญ่จากมุมมอง ดำเนินการต่อที่ส่วนต่อไปนี้เพื่อเรียนรู้วิธีในการทำเช่นนั้นอีก 2-3 วิธี

#### กรองจำนวนข้อมูลในมุมมอง

หากแหล่งข้อมูลของคุณมีคู่ต้นทางและปลายทางจำนวนมาก คุณสามารถกรองคู่ส่วนใหญ่จากมุมมองได้

**ตัวเลือกที่ 1: สร้างตัวกรองอย่างง่าย:**

1. จากแผงข้อมูล ให้ลากรหัสเส้นทางไปยังแผงตัวกรอง
2. ในกล่องโต้ตอบตัวกรองที่เปิดขึ้น ให้ทำดังนี้:

- ภายใต้แท็บ**ทั่วไป** ให้เลือกไม่มี
- คลิกแท็บสัญลักษณ์แทน
- ใต้แท็บสัญลักษณ์แทน สำหรับจับคู่ค่า ให้ป้อน BT-01 แล้วคลิกเริ่มด้วย
- คลิกตกลง
    
    สิ่งนี้จะกรองมุมมองลงจนถึงเฉพาะเส้นทางที่ขึ้นต้นด้วย BT-01

**ตัวเลือกที่ 2: สร้างตัวกรองแบบไดนามิก:**

คุณยังสามารถสร้างฟิลด์ที่คำนวณและรวมเข้ากับพารามิเตอร์เพื่อให้คุณสามารถสลับไปมาระหว่างเส้นทางที่ต้องการดูได้ทันทีในมุมมอง โปรดทำตามขั้นตอนด้านล่างเพื่อเรียนรู้วิธีการ

ขั้นตอนที่ 1: สร้างพารามิเตอร์

1. บนแผงข้อมูล ให้คลิกเมนูดรอปดาวน์บนแผงข้อมูล และเลือกสร้างพารามิเตอร์
2. ในกล่องโต้ตอบ “สร้างพารามิเตอร์” ให้ทำดังนี้:

- ตั้งชื่อพารามิเตอร์ **StationSelected**
- สำหรับประเภทข้อมูล ให้เลือกสตริง
- สำหรับค่าที่อนุญาต ให้คลิกรายการ เลือกเพิ่มจากฟิลด์ จากนั้นเลือกฟิลด์**ชื่อตำแหน่ง**
- คลิก**ตกลง**

ขั้นตอนที่ 2: สร้างฟิลด์จากการคำนวณ

1. เลือกวิเคราะห์ \> สร้างฟิลด์ที่คำนวณ
2. ในตัวแก้ไขการคำนวณ ให้ตั้งชื่อฟิลด์ที่คำนวณ, **เลือกตามต้นทาง-ปลายทาง** จากนั้นป้อนสูตรต่อไปนี้:
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    ใน[ตารางด้านบน](#table) แต่ละรหัสเส้นทาง (เช่น BT-01\_BT-03) มีขีดล่าง (**\_**) เป็นตัวคั่นเพื่อแยกชื่อตำแหน่งต้นทาง (BT-01) ออกจากชื่อตำแหน่งปลายทาง (BT-03) ตัวคั่นนี้ใช้ในสูตรเพื่อบอก Tableau ว่าตำแหน่งใด (เลือกในพารามิเตอร์ที่คุณสร้างในขั้นตอนที่ 1 ของกระบวนการทำงานนี้) คือตำแหน่งต้นทางและตำแหน่งปลายทาง พารามิเตอร์ที่คุณสร้างด้านบนยังใช้ในสูตร (StationSelected) ด้วย
3. ตรวจสอบความถูกต้องของการคำนวณ จากนั้นคลิกตกลง

ขั้นตอนที่ 3: เพิ่มฟิลด์ที่คำนวณไปยังแผงตัวกรอง

1. จากแผงข้อมูล ให้ลากฟิลด์ที่คำนวณไปยังแผงตัวกรอง
2. ในกล่องโต้ตอบตัวกรอง ให้เลือกต้นทาง แล้วคลิก**ตกลง**

ขั้นตอนที่ 4: แสดงการควบคุมพารามิเตอร์

ในแผงข้อมูล ให้คลิกขวาที่พารามิเตอร์ที่คุณสร้างแล้วเลือกแสดงการควบคุมพารามิเตอร์

ขณะนี้คุณสามารถเลือกต้นทางจากการควบคุมพารามิเตอร์ในมุมมอง และเครื่องหมายบนมุมมองแผนที่ของคุณจะมีการอัปเดต

![แผนที่ต้นทาง-ปลายทางที่มีเส้นสีน้ำเงินทอดยาวจากจุดบนแนวชายฝั่ง](/tableau/current/th-th/public/desktop/th-th/Img/spidermap1.png)

## ดูเพิ่มเติม:

โพสต์ของชุมชน Tableau: [แผนที่ต้นทาง-ปลายทาง (หรือแผนผังโฟลว์)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[สร้างแผนที่ที่แสดงเส้นทางเมื่อเวลาผ่านไปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_howto_flow.htm)

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build.htm)

[สร้างพารามิเตอร์](https://help.tableau.com/current/public/desktop/th-th/parameters_create.htm)

[กรองข้อมูลจากมุมมองของคุณ](https://help.tableau.com/current/public/desktop/th-th/filtering.htm)