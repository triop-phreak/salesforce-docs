---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bf4b92df9fca04ba275116acd6ab24d0d46b4cf72901575ea8eff1ca20722fe
title: ใช้ตัวอักษรที่กำหนดเอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b1fb4becbb65befb5ce0b6c5b3cc1f2a38890d0c618fd2316b5be35a42e3540
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ตัวอักษรที่กำหนดเอง

Tableau มีแบบอักษรหลากหลายให้คุณใช้ในการแสดงเป็นภาพ รวมถึงแบบอักษรในแบบอักษรเริ่มต้น: Tableau อย่างไรก็ตาม คุณอาจต้องการใช้แบบอักษรอื่นนอกเหนือจากที่มีให้ ตัวอย่างเช่น คุณอาจต้องการใช้แบบอักษรเฉพาะสำหรับแบรนด์ของบริษัทของคุณ

หากต้องการใช้แบบอักษรที่กำหนดเองใน Tableau ขั้นตอนแรกคือการติดตั้งบนคอมพิวเตอร์ที่ใช้ Tableau ซึ่งรวมถึง Tableau Desktop และหากคุณเผยแพร่ไปยัง Tableau Server คอมพิวเตอร์ทุกเครื่องที่เรียกใช้ Tableau Server

> [!IMPORTANT]
> 
> **สำคัญ**: หากไม่ได้ติดตั้งแบบอักษรที่ระบุใน Tableau Desktop บนโหนดทั้งหมดของ Tableau Server Tableau Server จะแทนที่แบบอักษรเริ่มต้น

เพื่อให้แน่ใจว่า Tableau Server สามารถแสดงแบบอักษรได้อย่างถูกต้อง ตรวจสอบให้แน่ใจว่าแบบอักษรนั้นอยู่ในรายการแบบอักษรที่ติดตั้งกับเบราว์เซอร์ส่วนใหญ่ แบบอักษรที่ติดตั้งโดยทั่วไปเหล่านี้เรียกว่าแบบอักษร "ปลอดภัยสำหรับเว็บ" ตามรายละเอียด[ที่นี่](https://www.cssfontstack.com/)

**หมายเหตุ:** หากคุณดาวน์โหลดเวิร์กบุ๊กจาก Tableau Server แบบอักษรแบบกำหนดเองจะไม่ถูกดาวน์โหลดพร้อมกับเวิร์กบุ๊ก

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งแบบอักษร โปรดดู ลิงก์ต่อไปนี้:

- [วิธีติดตั้งหรือลบแบบอักษรใน Windows](https://support.microsoft.com/th-th/kb/314960) (ฐานความรู้ของ Microsoft)
- [ข้อมูลพื้นฐานของ Mac: หนังสือแบบอักษร](https://support.apple.com/th-th/HT201749) (การสนับสนุนของ Apple)

หลังจากที่คุณติดตั้งแบบอักษรแล้ว แบบอักษรจะปรากฏในแผงการจัดรูปแบบใน Tableau Desktop ซึ่งคุณสามารถใช้เพื่อเปลี่ยนแบบอักษรที่ระดับเวิร์กบุ๊กหรือเวิร์กชีตได้ โปรดดูรายละเอียดที่[จัดรูปแบบในระดับเวิร์กบุ๊ก](https://help.tableau.com/current/public/desktop/th-th/formatting_workbook.htm) [จัดรูปแบบในระดับเวิร์กชีต](https://help.tableau.com/current/public/desktop/th-th/formatting_worksheet.htm) และ[จัดรูปแบบข้อความและตัวเลข](https://help.tableau.com/current/public/desktop/th-th/formatting_specific.htm)

## เผยแพร่แบบอักษรที่กำหนดเอง

การเผยแพร่เวิร์กบุ๊กด้วยแบบอักษรแบบกำหนดเองอย่างถูกต้องขึ้นอยู่กับการรู้ว่าผู้เขียนและเวิร์กบุ๊กที่เผยแพร่โต้ตอบกันอย่างไร

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/Font_Flow_2.png" alt="แผนภาพแสดงการเชื่อมต่อระหว่างเซิร์ฟเวอร์ เดสก์ท็อป ตัวเชื่อมต่อ และ Tableau"></p></td><td><h4>การเผยแพร่เวิร์กโฟลว์แบบอักษรแบบกำหนดเอง</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>เวิร์กบุ๊กถูกสร้างขึ้นใน <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p><p><span class="uicontrol">หรือ</span></p></li><li value="2"><p>เวิร์กบุ๊กถูกสร้างขึ้นโดยใช้การเขียนเว็บ</p></li></ol><p><span class="uicontrol">จากนั้น</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>เวิร์กบุ๊กถูกเผยแพร่ไปยัง Tableau Server</p><p><span class="uicontrol">หรือ</span></p></li><li value="4"><p>เวิร์กบุ๊กถูกเผยแพร่ไปยัง Tableau Cloud</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>หาก</h4></td><td><h4>จากนั้น</h4></td></tr><tr><td><p><span class="uicontrol">A</span>- เวิร์กบุ๊กถูกสร้างขึ้นใน <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>คุณสามารถใช้แบบอักษรใดก็ได้ที่ติดตั้งบนคอมพิวเตอร์ของคุณในเวิร์กบุ๊ก</p></td></tr><tr><td><p><span class="uicontrol">B</span>- เวิร์กบุ๊กถูกสร้างขึ้นโดยใช้การเขียนเว็บ</p></td><td><p>เฉพาะแบบอักษรที่ติดตั้งบน Tableau Server หรือ Tableau Cloud เท่านั้นที่ใช้งานได้เมื่อจัดรูปแบบข้อความของคุณ</p></td></tr><tr><td><p><span class="uicontrol">C</span>- เวิร์กบุ๊กถูกเผยแพร่ไปยัง Tableau Server</p></td><td><p>ต้องติดตั้งแบบอักษรที่กำหนดเองบนโหนดเซิร์ฟเวอร์ทั้งหมด</p><p>หากไม่ได้ติดตั้งแบบอักษรบน Tableau Server แบบอักษรที่ถอนการติดตั้งจะถูกแทนที่ด้วยแบบอักษรทดแทนเมื่อเผยแพร่</p></td></tr><tr><td><p><span class="uicontrol">D</span>- เวิร์กบุ๊กถูกเผยแพร่ไปยัง Tableau Cloud</p></td><td><p>เฉพาะแบบอักษรที่รองรับโดย Tableau Cloud เท่านั้นที่จะปรากฏขึ้น</p><p>แบบอักษรที่ไม่รองรับในเวิร์กบุ๊กจะถูกแทนที่ด้วยแบบอักษรทดแทนเมื่อเผยแพร่ สำหรับรายการแบบอักษรที่รองรับ โปรดดู <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">ฐานความรู้: แบบอักษรไม่แสดงตามที่คาดไว้</a></p></td></tr></tbody></table>

### แก้ปัญหาแบบอักษรที่กำหนดเองในเวิร์กบุ๊กที่เผยแพร่

เมื่อเผยแพร่แล้ว ผู้ดูเวิร์กบุ๊กที่เผยแพร่จะต้องติดตั้งแบบอักษรที่กำหนดเองในคอมพิวเตอร์ของตนเอง นี่คือเหตุผลว่าเหตุใดจึงเป็นแนวทางปฏิบัติที่ดีที่สุดที่จะจำกัดแบบอักษรให้เป็นแบบอักษร Tableau หรือแบบอักษรที่ปลอดภัยสำหรับเว็บ

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="ปัญหา">ปัญหา</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="โซลูชันที่เป็นไปได้">โซลูชันที่เป็นไปได้</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>แบบอักษรบางตัวมีความถูกต้องในมุมมอง แต่บางแบบอักษรไม่ถูกต้อง</p></td><td class="BodyD-Column1-Body1">เมื่อมุมมองมีเครื่องหมายจำนวนมาก เซิร์ฟเวอร์จะแสดงเครื่องหมายบนฝั่งเซิร์ฟเวอร์และแสดงเครื่องหมายเป็นภาพนิ่ง ซึ่งอาจส่งผลให้แบบอักษรบางตัวในมุมมองปรากฏไม่สอดคล้องกับส่วนที่เหลือของมุมมอง หากต้องการแก้ไขปัญหานี้ ให้ลดจำนวนเครื่องหมายต่อการดู</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>ระยะห่างบนแบบอักษรจะแตกต่างกันสำหรับผู้ดูแตกต่างกัน</p></td><td class="BodyD-Column1-Body2">หากผู้ดูมีแบบอักษรที่กำหนดเองติดตั้งอยู่ในคอมพิวเตอร์ โปรแกรมแสดงจะเห็นแบบอักษรที่แสดงอย่างถูกต้อง อย่างไรก็ตาม แต่ละเบราว์เซอร์ใช้วิธีการที่แตกต่างกันเล็กน้อยในการแสดงผลแบบอักษร ดังนั้นจึงควรเห็นความแตกต่างเล็กน้อยในแบบอักษรระหว่างเบราว์เซอร์</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>แบบอักษรอื่นปรากฏขึ้นสำหรับผู้ดู</p></td><td class="BodyA-Column1-Body1">หากผู้ดูไม่มีแบบอักษรที่กำหนดเองติดตั้งอยู่ในคอมพิวเตอร์ แบบอักษรที่ถอนการติดตั้งในเวิร์กบุ๊กจะถูกแทนที่ด้วยแบบอักษรทดแทนที่เบราว์เซอร์เลือกไว้</td></tr></tbody></table>