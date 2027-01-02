---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38f23ac0424c73cba283974cc7dff70db864d3a9ccd50cc722697b7fb271eaa6
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการเล่าเรื่องราวที่ยอดเยี่ยม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f83097092bb6ebf4a8013dc21b3cf7686ecbbb8838088472063fddfb089b074
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการเล่าเรื่องราวที่ยอดเยี่ยม

เรื่องราวข้อมูลที่ดีจะนำข้อมูลและข้อเท็จจริงมาสู่ชีวิต ใช้บทความนี้เพื่อดูเคล็ดลับเกี่ยวกับแนวทางปฏิบัติที่ดีที่สุดเพื่อใช้กับฟีเจอร์ Story Point ของ Tableau

## จุดประสงค์ของเรื่องราวของคุณคืออะไร

ก่อนที่คุณจะเริ่มสร้างเรื่องราวของคุณ ให้ใช้เวลาคิดเกี่ยวกับจุดประสงค์ของเรื่องราวของคุณและคุณต้องการให้การเดินทางของผู้ชมของคุณเป็นแบบไหน เรื่องราวเป็นการเรียกร้องให้ดำเนินการ เป็นการเล่าเรื่องง่ายๆ หรือคุณกำลังนำเสนอเรื่องใช่ไหม

หากคุณกำลังนำเสนอเรื่อง ตัดสินใจว่าคุณต้องการนำเสนอจุดข้อมูลที่นำไปสู่ข้อสรุปในตอนท้าย หรือเริ่มต้นด้วยข้อสรุปแล้วแสดงจุดข้อมูลสนับสนุน แนวทางต่อมาใช้ได้ดีกับผู้ชมที่ยุ่ง

สุดท้าย ร่างเรื่องราวของคุณก่อนบนกระดาษหรือไวท์บอร์ดสามารถช่วยให้คุณระบุปัญหาในเรื่องลำดับของคุณได้อย่างรวดเร็ว

## เรื่องราวข้อมูลเจ็ดประเภท

เมื่อคุณใช้ฟีเจอร์เรื่องราว คุณกำลังสร้างลำดับของจุดข้อมูล แต่ละจุดสามารถมีมุมมอง แดชบอร์ด หรือแม้แต่ข้อความ เรื่องราวบางเรื่องมีมุมมองเดียวกันตลอดทั้งเรื่อง โดยมีคำอธิบายประกอบแบบข้อความและตัวกรองต่างๆ ที่ใช้กับจุดต่างๆ เพื่อรองรับโครงเรื่องหลัก

ตารางต่อไปนี้อธิบายแนวทางของเรื่องราวข้อมูลที่แตกต่างกันเจ็ดแนวทางที่คุณสามารถนำไปใช้และให้ตัวอย่างสำหรับแต่ละแนวทาง ประเภทของเรื่องราวข้อมูลแต่ละประเภทยังแสดงอยู่ใน[เวิร์กบุ๊กตัวอย่างของเรื่องราวข้อมูล](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) บน Tableau Public เรื่องราวเดียวสามารถใช้มากกว่าหนึ่งแนวทาง โปรดดู[ตัวอย่าง – เรื่องราวที่ระบุถึงแนวโน้ม](https://help.tableau.com/current/pro/desktop/th-th/story_example.htm)

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>ประเภทของเรื่องราวข้อมูล</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>คำอธิบาย</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_changeovertime.png" alt="ประเภทเรื่องราวข้อมูลที่เปลี่ยนแปลงไปเมื่อเวลาผ่านไป"></p><p style="text-align: center;">เปลี่ยนแปลงมื่อเวลาผ่านไป</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: ใช้ลำดับเหตุการณ์เพื่อแสดงแนวโน้ม</p><p><b>เริ่มการสนทนา</b>: ทำไมถึงเกิดขึ้นหรือทำไมถึงเกิดขึ้นเรื่อยๆ เราสามารถป้องกันหรือทำให้สิ่งนี้เกิดขึ้นได้อย่างไร</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_drilldown.png" alt="ประเภทเรื่องราวข้อมูลแบบเจาะลึก"></p><p style="text-align: center;">ดูรายละเอียดแนวลึก</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: กำหนดบริบทเพื่อให้ผู้ชมของคุณเข้าใจถึงสิ่งที่เกิดขึ้นในหมวดหมู่ใดหมวดหมู่หนึ่งได้ดีขึ้น</p><p><b>เริ่มการสนทนา</b>: ทำไมบุคคล สถานที่ หรือสิ่งของสิ่งนี้จึงแตกต่าง ประสิทธิภาพของบุคคล สถานที่ หรือสิ่งของสิ่งนี้เปรียบเทียบกันได้อย่างไร</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_zoomout.png" alt="ประเภทเรื่องราวข้อมูลแบบซูมออก"></p><p style="text-align: center;">ซูมออก</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: อธิบายว่าสิ่งที่ผู้ฟังสนใจเกี่ยวข้องกับภาพรวมอย่างไร</p><p><b>เริ่มการสนทนา</b>: สิ่งที่คุณสนใจเปรียบเทียบกับภาพรวมเป็นอย่างไร พื้นที่หนึ่งมีผลอะไรกับภาพรวม</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_contrast.png" alt="เรื่องราวข้อมูลที่แสดงถึงความแตกต่างระหว่างสองเรื่อง"></p><p style="text-align: center;">ความแตกต่าง</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: แสดงให้เห็นว่าหัวเรื่องตั้งแต่สองหัวเรื่องขึ้นไปแตกต่างกันอย่างไร</p><p><b>เริ่มการสนทนา</b>: เหตุใดรายการเหล่านี้จึงแตกต่างกัน เราจะทำให้ A แสดงเหมือน B ได้อย่างไร เราควรเน้นพื้นที่ไหนและพื้นที่ไหนกำลังไปได้สวย</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_intersections.png" alt="ประเภทเรื่องราวข้อมูลจุดตัด"></p><p style="text-align: center;">ทางแยก</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: ไฮไลต์การเปลี่ยนแปลงที่สำคัญเมื่อหมวดหมู่หนึ่งแซงหน้าอีกหมวดหมู่หนึ่ง</p><p><b>เริ่มการสนทนา</b>: อะไรทำให้เกิดการเปลี่ยนแปลงเหล่านี้ การเปลี่ยนแปลงเหล่านี้ดีหรือไม่ดี การเปลี่ยนแปลงเหล่านี้ส่งผลต่อแง่มุมอื่นๆ ของแผนของเราอย่างไร</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_factors.png" alt="ประเภทเรื่องข้อมูลปัจจัย"></p><p style="text-align: center;">ปัจจัย</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>ทำอะไร</b>: อธิบายหัวเรื่องโดยแบ่งเป็นประเภทหรือหมวดหมู่</p><p><b>เริ่มการสนทนา</b>: มีหมวดหมู่ใดที่เราควรให้ความสำคัญมากกว่านี้หรือไม่ รายการเหล่านี้ส่งผลต่อเมตริกที่เราให้ความสำคัญมากน้อยเพียงใด</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_outliers.png" alt="ประเภทเรื่องราวข้อมูลที่ผิดปกติ"></p><p style="text-align: center;">ค่าผิดปกติ</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>ทำอะไร</b>: แสดงความผิดปกติหรือจุดต่างๆ ที่มีความแตกต่างอย่างมาก</p><p><b>เริ่มการสนทนา</b>: เหตุใดรายการนี้จึงแตกต่าง</p></td></tr></tbody></table>

## ทำทุกอย่างให้ง่ายเข้าไว้

ข้อผิดพลาดทั่วไปคือการพยายามยัดมุมมองและแดชบอร์ดมากเกินไปในเรื่องเดียว ผลลัพธ์ที่ได้คือคะแนนมากเกินไปสำหรับผู้ชมของคุณ

ความชัดเจนของ Story Point แต่ละประเด็นก็มีความสำคัญเช่นกัน ย้อนกลับไปและพิจารณาเรื่องราวของคุณจากมุมมองของคนที่ไม่เคยเห็นเรื่องราวมาก่อน ทุกองค์ประกอบควรมีจุดประสงค์ หากไม่จำเป็นต้องมีคำอธิบายภาพ ชื่อ คำอธิบาย หรือเส้นตาราง ให้กำจัดทิ้งไป

<table class="table--plain"><tbody><tr><th style="text-align: center;">ก่อน</th><th style="text-align: center;">หลังจาก</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_declutter_before.png" alt="เรื่องราวข้อมูลที่สับสนวุ่นวาย"></td><td><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/story_best_practices_declutter_after.png" alt="เรื่องราวข้อมูลที่ได้รับการจัดระเบียบใหม่"></td></tr></tbody></table>

## ใช้ ‘พอดีกับ’ ในแดชบอร์ดของคุณ

แดชบอร์ดเป็นส่วนประกอบทั่วไปในเรื่องราวของ Tableau หากต้องการแดชบอร์ดที่คุณวางแผนจะรวมไว้ในเรื่องราวของคุณ คุณสามารถใช้ตัวเลือกพอดีกับในส่วนขนาดบนแผงแดชบอร์ด ตัวเลือกนี้จะปรับขนาดแดชบอร์ดเพื่อให้มีขนาดที่เหมาะสมสำหรับเรื่องราวที่คุณกำลังสร้าง

![เมนูดรอปดาวน์ที่แสดงขนาดคงที่สำหรับการแสดงแดชบอร์ดของคุณ](/tableau/current/th-th/pro/desktop/th-th/Img/story_fit_to_story.png)

## วางแผนสำหรับเวลาในการโหลดที่รวดเร็ว

เรื่องราวที่ยอดเยี่ยมที่สุดในโลกจะไม่กระทบใจมากนักหากใช้เวลาในการโหลดนานเกินไปเมื่อเผยแพร่ ผู้คนจะพบว่าการรอนานนั้นน่าผิดหวัง

การกรองเป็นสาเหตุทั่วไปของเวลาโหลดที่ช้า แม้ว่าตัวกรองจะมีประสิทธิภาพในการจำกัดปริมาณข้อมูลที่กำลังวิเคราะห์ แต่ก็ส่งผลกระทบต่อประสิทธิภาพการค้นหาด้วยเช่นกัน ตัวอย่างเช่น ตัวกรองยกเว้นมักจะช้ากว่าตัวกรองเก็บเฉพาะรายการที่เลือก เนื่องจากตัวกรองยกเว้นจะโหลดข้อมูลทั้งหมดสำหรับมิติข้อมูล แทนที่จะเป็นเพียงสิ่งที่คุณต้องการเก็บไว้ การรู้ [คำสั่งการดำเนินการของ Tableau](https://help.tableau.com/current/pro/desktop/th-th/order_of_operations.htm) ยังช่วยลดเวลาในการโหลดของคุณได้อีกด้วย

การตัดสินใจด้านประสิทธิภาพที่สำคัญที่สุดบางอย่างที่คุณทำในฐานะผู้เขียนเริ่มต้นขึ้นก่อนที่คุณจะสร้างมุมมองหรือเรื่องราวแรกของคุณ ในขั้นตอนการเตรียมข้อมูล ใช้เวลาสักครู่เพื่อทำความคุ้นเคยกับข้อมูลที่คุณกำลังทำงานด้วย ดู [รู้จักข้อมูลของคุณในระดับฐานข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/perf_data.htm) และ [ทดสอบข้อมูลของคุณและใช้การแยกข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/perf_extracts.htm) ในความช่วยเหลือออนไลน์เกี่ยวกับ Tableau Desktop สำหรับเคล็ดลับเกี่ยวกับสิ่งที่ควรค้นหาและวิธีที่ชาญฉลาดในการทำงานกับข้อมูลของคุณ