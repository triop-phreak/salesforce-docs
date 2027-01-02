---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 772de5f8696eafc92e9a03eff629ca6f9c7a4d88d362e847f35aa8b0d75d553b
title: สร้างแผนที่ที่แสดงค่าเชิงปริมาณใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea37fccec41ad183e547eda73f796761e2e77cfbf968cf960564a1060325162c
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ที่แสดงค่าเชิงปริมาณใน Tableau

คุณสามารถสร้างแผนที่ใน Tableau Desktop ซึ่งแสดงค่าเชิงปริมาณได้ แผนที่ประเภทนี้เรียกว่าแผนที่สัญลักษณ์ตามสัดส่วน

แผนที่สัญลักษณ์ตามสัดส่วนเหมาะสำหรับการแสดงค่าเชิงปริมาณสำหรับตำแหน่งต่างๆ โดยแผนที่สามารถแสดงค่าเชิงปริมาณได้หนึ่งถึงสองค่าต่อตำแหน่ง (ค่าหนึ่งเข้ารหัสด้วยขนาด และอีกค่าเข้ารหัสด้วยสีหากต้องการ) ตัวอย่างเช่น คุณสามารถพล็อตเหตุการณ์แผ่นดินไหวที่บันทึกไว้ในระหว่างปี 1981 จนถึงปี 2014 ทั่วทั้งโลก และจัดขนาดตามแมกนิจูด ทั้งนี้คุณสามารถลงสีให้กับจุดข้อมูลตามแมกนิจูดสำหรับรายละเอียดด้านภาพเพิ่มเติมได้อีกด้วย

![แผนที่แสดงศูนย์กลางแผ่นดินไหวและขอบเขตของแผ่นเปลือกโลก](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol6.png)

หัวข้อนี้จะแสดงวิธีสร้างแผนที่สัญลักษณ์ตามสัดส่วนโดยใช้ตัวอย่าง ทำตามตัวอย่างเพื่อเรียนรู้วิธีตั้งค่าแหล่งข้อมูลของคุณ และสร้างมุมมองสำหรับแผนที่สัญลักษณ์ตามสัดส่วน

## แหล่งข้อมูลของคุณ

หากต้องการสร้างแผนที่สัญลักษณ์ตามสัดส่วน แหล่งข้อมูลของคุณควรมีข้อมูลประเภทต่อไปนี้

- ค่าเชิงปริมาณ
- พิกัดละติจูดและลองจิจูดหรือชื่อสถานที่ (หาก Tableau รู้จัก)

ทั้งนี้ยังแนะนำให้ข้อมูลของคุณมีความแตกต่างกันอย่างชัดเจน มิฉะนั้นสัญลักษณ์จะปรากฏในมุมมองโดยมีขนาดที่ใกล้เคียงกัน

ตารางต่อไปนี้คือแหล่งข้อมูลบางส่วนของแผ่นดินไหวซึ่งอยู่ใน [สร้างแผนที่สัญลักษณ์ตามสัดส่วนในเวิร์กบุ๊กตัวอย่างของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) ใน Tableau Public ซึ่งจะมีคอลัมน์สำหรับแมกนิจูดของแผ่นดินไหวและขนาดของแมกนิจูดถึงสิบ และคอลัมน์สำหรับค่าละติจูดและลองจิจูด ทั้งยังมีคอลัมน์สำหรับ ID วันที่และแผ่นดินไหวเพื่อเพิ่มความชัดเจนและเป็นระเบียบเรียบร้อย

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>วันที่และเวลาที่เกิดแผ่นดินไหว</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ขนาด</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ละติจูด</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ลองจิจูด</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17,488,747.04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35.570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25,329,516.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9.854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,492,506.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1.548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126.305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3,405,062.89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29.272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,259,913.22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80.018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4.90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7,979,226.63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22.354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69.310</td></tr></tbody></table>

## บล็อกการสร้างแผนที่พื้นฐาน:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>รายละเอียด</b>:</td><td>ฟิลด์มิติข้อมูลอย่างน้อยหนึ่งฟิลด์</td></tr><tr><td><b>ขนาด</b>:</td><td>ฟิลด์การวัดผล (แบบรวม)</td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>ระบบอัตโนมัติ</i></td></tr></tbody></table>

## สร้างมุมมองแผนที่

หากต้องการทำตามแบบฝึกหัดนี้ ให้ดาวน์โหลด [สร้างแผนที่สัญลักษณ์ตามสัดส่วนในเวิร์กบุ๊กตัวอย่างของ Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) จาก Tableau Public แล้วเปิดใน Tableau Desktop

1. เปิดเวิร์กชีตใหม่
2. ในแผงข้อมูล ให้ดับเบิลคลิก**ละติจูด**แล้วตามด้วย**ลองจิจูด**
    
    ละติดจูดจะเพิ่มไปยังแผงแถว และลองจิจูดเพิ่มไปยังแถบคอลัมน์ มุมมองแผนที่ที่มีจุดข้อมูลหนึ่งจุดจะถูกสร้างขึ้น
3. จากแผงข้อมูล ให้ลาก **ID** จากแผงข้อมูลไปที่รายละเอียดบนการ์ดเครื่องหมาย หากการโต้ตอบคำเตือนปรากฏขึ้น ให้คลิกเพิ่มสมาชิกทั้งหมด
    
    ระดับของรายละเอียดที่ต่ำสุดจะเพิ่มไปยังมุมมอง
    
    ![แผนที่โลกแสดงตำแหน่งที่เกิดแผ่นดินไหว](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol1.png)
4. จากแผงข้อมูล ให้ลาก **Magnitude^10** ไปที่ขนาดบนการ์ดเครื่องหมาย
    
    โปรดทราบว่าฟิลด์ Magnitude^10 จะใช้เพื่อเข้ารหัสขนาด แทนฟิลด์แมกนิจูด เนื่องจาก Magnitude^10 จะมีช่วงของค่าที่กว้างกว่า ดังนั้นจึงเห็นความแตกต่างของค่าเป็นรูปภาพ
    
    ![แผนที่จุดของสหรัฐอเมริกา](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol4.png)
    
    ตอนนี้คุณมีแผนที่สัญลักษณ์ตามสัดส่วนแล้ว จุดข้อมูลขนาดใหญ่แทนแผ่นดินไหวที่มีขนาดแมกนิจูดสูง และจุดข้อมูลขนาดเล็กแทนแผ่นดินไหวที่มีขนาดแมกนิจูดที่ต่ำกว่า
    
    ปกติแล้วข้อมูลส่วนนี้คือสิ่งที่คุณต้องการเพื่อแสดงค่าเชิงปริมาณสำหรับตำแหน่งเดียว แต่ในกรณีนี้ เนื่องจากมีจุดข้อมูลอยู่หลายจุดในมุมมองรายละเอียดด้านภาพที่ละเอียดยิ่งขึ้นจึงจำเป็นต่อการช่วยแยกความแตกต่างระหว่างแมกนิจูดของแผ่นดินไหว และเพื่อช่วยระบุแนวโน้มต่างๆ
5. จากบานหน้าต่างข้อมูล ให้ลาก **Magnitude** ไปที่สีบนการ์ดเครื่องหมาย
6. บนการ์ดเครื่องหมาย ให้คลิกสี\> แก้ไขสี
7. ในกล่องโต้ตอบแก้ไขสี ให้ทำดังนี้:

- คลิกที่ดรอปดาวน์สีแล้วเลือกชุดสีส้ม-ฟ้าที่แตกต่างกันจากรายการ
- เลือกสีแบบขั้นบันได แล้วป้อน 8
    
    ซึ่งจะสร้างสีถึงแปดสีออกมา โดยเป็นสีส้มสี่เฉดสี และสีฟ้าอีกสี่เฉดสี
- เลือกย้อนคืน
    
    ซึ่งเป็นการย้อนคืนชุดสีทำให้สีส้มแทนแมกนิจูดที่สูงกว่าสีฟ้า
- คลิกขั้นสูง แล้วเลือกศูนย์กลาง แล้วป้อน **7**
    
    ซึ่งจะเปลี่ยนชุดสีและรับประกันว่าข้อมูลแผ่นดินไหวรายการใดที่สูงกว่า 7.0 แมกนิจูดจะปรากฏเป็นสีส้ม และข้อมูลแผ่นดินไหวรายการใดที่ต่ำกว่า 7.0 แมกนิจูดจะปรากฏเป็นสีฟ้า
- คลิกตกลง

9. บนการ์ดเครื่องหมาย ให้คลิกสีอีกครั้ง จากนั้นเลือกดังนี้

- สำหรับ**ความทึบ** ให้ป้อน **70%**
- ใต้เอฟเฟกต์ ให้คลิกเมนูดรอปดาวน์**เส้นขอบ**แล้วเลือกสีเส้นขอบเป็นสีฟ้าเข้ม

แผนที่จะอัปเดตเป็นสีใหม่ จุดข้อมูลสีส้มเข้มแทนแผ่นดินไหวที่มีขนาดแมกนิจูดสูง และจุดข้อมูลสีฟ้าเข้มแทนแผ่นดินไหวที่มีขนาดแมกนิจูดที่ต่ำกว่า ความทึบของเครื่องหมายอยู่ที่ 70% คุณจึงเห็นได้ว่าส่วนใดของจุดข้อมูลที่มีการซ้อนทับกัน

![แผนที่โลกพร้อมเครื่องหมายที่เข้ารหัสด้วยขนาดและสีเพื่อแสดงขนาดของแผ่นดินไหว](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol2.png)

13. บนการ์ดเครื่องหมาย ให้คลิกขวาที่ฟิลด์ไอคอน **ID** แล้วเลือกจัดเรียง
14. ในกล่องโต้ตอบ "เรียงลำดับ" ให้ทำดังต่อไปนี้:

- สำหรับจัดเรียงตาม ให้เลือกฟิลด์ แล้วคลิกที่ดรอปดาวน์จากนั้นเลือก**แมกนิจูด**
- สำหรับลำดับการจัดเรียง ให้เลือกจากมากไปหาน้อย
- คลิกตกลง

ซึ่งจะจัดเรียงจุดข้อมูลในมุมมองโดยให้แมกนิจูดที่สูงสุดอยู่ด้านบน

แผนที่สัญลักษณ์ตามสัดส่วนของคุณเสร็จสมบูรณ์แล้วในตอนนี้

![แผนที่โลกพร้อมเครื่องหมายที่เข้ารหัสด้วยขนาดและสีเพื่อแสดงขนาดของแผ่นดินไหว](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol3.png)

## ความหมายของแอตทริบิวต์และตำแหน่งของจุด

เป็นสิ่งสำคัญที่ต้องทราบว่าบางครั้งสัญลักษณ์บนแผนที่อาจมีการตีความผิดโดยแสดงบริเวณภาคพื้นดินตามจริง ตัวอย่างเช่น หากคุณมีมุมมองแผนที่ซึ่งพล็อตหลุมอุกกาบาตที่ตกลงสู่พื้นโลกทั่วทั้งอเมริกาเหนือ และกำหนดขนาดของสัญลักษณ์เป็นเส้นผ่านศูนย์กลาง (หน่วยกิโลเมตร) ของจุดตกอุกกาบาต คุณอาจได้รับมุมมองแผนที่ซึ่งมีลักษณะดังนี้

![แผนที่จุดของสหรัฐอเมริกาพร้อมเครื่องหมายเข้ารหัสตามขนาด](/tableau/current/th-th/public/desktop/th-th/Img/maps_symbol5.png)

ในบางกรณีการตีความขนาดของจุดข้อมูลที่ใช้แทนบริเวณพื้นที่หลุมอุกกบาตจริงอาจเป็นเรื่องที่ง่ายเป็นอย่างยิ่ง ผู้รับข้อมูลอาจคาดเดาว่าพื้นที่ส่วนใหญ่ทางตะวันตกเฉียงใต้ของรัฐมอนทานาของสหรัฐอเมริกาถูกหลุมอุกกาบาตทำลาย ซึ่งไม่ถูกต้อง ในความเป็นจริง หลุมอุกกาบาตในมอนทานาเป็นเพียงหลุมอุกกาบาตที่มีขนาดใหญ่แห่งหนึ่งในแหล่งข้อมูลเท่านั้นและถูกกำหนดขนาดตามจริง

เพื่อหลีกเลี่ยงการตีความผิดเช่นนี้ การเพิ่มคำอธิบายประกอบ หรือคำอธิบายว่าขนาดของจุดดังกล่าวใช้แทนสิ่งใดจึงจำเป็น แม้จะเห็นได้ชัดเจนแล้วก็ตาม

## ดูเพิ่มเติม:

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build.htm)

[กำหนดบทบาททางภูมิศาสตร์](https://help.tableau.com/current/public/desktop/th-th/maps_geographicroles.htm)