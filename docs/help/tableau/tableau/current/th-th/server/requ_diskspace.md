---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41a8d5b6e71e8858bf46cfc4d0e400e5b45cb3f9d8d039edb1b91de5fdcc82a2
title: ข้อกำหนดเกี่ยวกับดิสก์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/th-th/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 648621ef11dea8ffc701a93a6de9a8e61a525f33aa9a8e2073fe7b442769d7a4
description: Understand disk space requirements for Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อกำหนดพื้นที่ดิสก์

โดยทั่วไปแล้ว เมื่อประเมินปริมาณพื้นที่ดิสก์เพิ่มเติมสำหรับจัดสรรให้ Tableau Server ใช้งานประจำวัน คุณต้องพิจารณาว่าจะเผยแพร่การแยกข้อมูลไปยัง Tableau Server หรือไม่ รวมถึงพิจารณาจำนวนเวิร์กบุ๊กที่คุณคาดการณ์ว่าจะเผยแพร่ไปยัง Tableau Server หากคุณคาดการณ์ว่าจะใช้การแยกข้อมูล Tableau ขอแนะนำให้คุณเริ่มต้นด้วยพื้นที่หลายร้อยกิกะไบต์ (GB) หากคุณไม่ได้คาดการณ์ว่าจะใช้การแยกข้อมูล คุณอาจต้องใช้พื้นที่ประมาณ 50 GB เพื่อตอบสนองความต้องการในการใช้งาน หากต้องการตั้งค่าการแจ้งเตือนพื้นที่ไดรฟ์ โปรดดู [กำหนดค่าการแจ้งเตือนกิจกรรมเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/email.htm#drive-space)

มองหา Tableau Server บน Linux อยู่ใช่ไหม ดูที่ [ข้อกำหนดพื้นที่ดิสก์](https://help.tableau.com/current/server-linux/th-th/requ_diskspace.htm)

Tableau Server ต้องมีพื้นที่ดิสก์เพียงพอ หากพื้นที่ดิสก์บนโหนดใดๆ ของคุณในการติดตั้ง Tableau Server เต็ม คุณอาจเห็นการทำงานที่ผิดปกติ ซึ่งรวมถึงการไม่สามารถเข้าถึง Tableau Server หรือ UI เว็บของ TSM ได้ หากต้องการทราบขั้นตอนการแก้ปัญหา โปรดดู [แก้ไขปัญหาการใช้งานพื้นที่ดิสก์บนโหนด Tableau Server](https://help.tableau.com/current/server/th-th/trouble_disk_space.htm)Tableau Knowledgebase

ปัจจัยต่อไปนี้ส่งผลต่อข้อกำหนดพื้นที่ดิสก์และตำแหน่งที่คุณอาจเลือกติดตั้ง Tableau Server

## ขนาดไดรฟ์และประเภทพาร์ติชัน

ประเภทพาร์ติชันที่ใช้ในไดรฟ์ Tableau Server อาจส่งผลต่อปริมาณพื้นที่พร้อมใช้งานในการติดตั้ง Tableau Server

- พาร์ติชัน Master Boot Record (MBR) รองรับพาร์ติชันและฮาร์ดไดรฟ์สูงสุด 2 เทระไบต์ (2T) และสามารถใช้ในไดรฟ์บูตได้
- การแบ่งพาร์ติชัน GUID partition table (GPT) รองรับพาร์ติชันและฮาร์ดไดรฟ์สูงสุด 18 เอกซะไบต์ แต่ไม่สามารถใช้ในไดรฟ์บูตได้ พาร์ติชันเหล่านี้เป็นตัวเลือกที่ดีสำหรับการติดตั้ง Tableau Server บนไดรฟ์เพิ่มเติมเนื่องจากมีพื้นที่ดิสก์มาก ซึ่งทำให้องค์กรสามารถขยับขยายได้เมื่อเวลาผ่านไป

## การเผยแพร่การแยกข้อมูลไปยัง Tableau Server

พิจารณาจำนวนของการแยกข้อมูลที่จะเผยแพร่ไปยัง Tableau Server และขนาดของการแยกข้อมูลแต่ละขนาด ทดสอบความต้องการของคุณโดยการเผยแพร่การแยกข้อมูลหลายรายการไปยัง Tableau Server จากนั้นตรวจสอบพื้นที่ดิสก์ที่ใช้ คุณสามารถใช้พื้นที่ดิสก์จำนวนนี้เพื่อช่วยให้คุณทราบจำนวนการแยกข้อมูลที่จะเผยแพร่ไปยัง Tableau Server เมื่อเวลาผ่านไป รวมถึงการแยกข้อมูลที่มีอยู่แต่ละรายการจะเพิ่มขนาดมากขึ้นเพียงใด

## การแยกข้อมูลรีเฟรช

พิจารณาพื้นที่ที่ไดเรกทอรี temp จำเป็นต้องใช้ในระหว่างการรีเฟรชการแยกข้อมูล ไดเรกทอรี temp ซึ่งเป็นที่จัดเก็บการแยกข้อมูลในระหว่างการรีเฟรช อาจต้องใช้พื้นที่มากถึงสามเท่าของขนาดไฟล์การแยกข้อมูลขั้นสุดท้าย

## การสร้างเวิร์กบุ๊กหลายรายการ

หากใช้เวิร์กบุ๊ก ให้พิจารณาจำนวนเวิร์กบุ๊กที่จะเผยแพร่ไปยัง Tableau Server เวิร์กบุ๊กแต่ละรายการมักจะใช้พื้นที่ดิสก์เพียงเล็กน้อย แต่ถ้าหากคุณคาดการณ์ว่าจะเผยแพร่เวิร์กบุ๊กหลายพันรายการ คุณอาจต้องจัดสรรพื้นที่ดิสก์เพิ่มเติมเพื่อรองรับเวิร์กบุ๊กเหล่านั้น

## การบันทึก

Tableau Server จะสร้างไฟล์บันทึกในขั้นตอนการทำงานปกติ เพื่อช่วยในการจัดการและการแก้ปัญหาในแต่ละวัน กระบวนการนี้อาจส่งผลอย่างมากต่อปริมาณพื้นที่ดิสก์ที่จำเป็นบนคอมพิวเตอร์ Tableau Server โดยขึ้นอยู่กับระดับการกำหนดค่าการบันทึกดังกล่าว

## กระบวนการสำรองข้อมูลและกู้คืน

ปริมาณพื้นที่ว่างบนดิสก์ที่ต้องใช้เพื่อสร้างข้อมูลสำรองจะแตกต่างกันไป โดยขึ้นอยู่กับปริมาณข้อมูลในที่เก็บของ Tableau Server และบริการที่เก็บไฟล์ รวมถึงการจัดระเบียบด้วยบริการ tabadmincontroller ระหว่างการสำรองข้อมูล งานพื้นหลังสำหรับการทำความสะอาดการแยกข้อมูลเก่าจะถูกหยุดชั่วคราว หมายความว่าการรีเฟรชการแยกข้อมูลจะคงไฟล์เพิ่มเติมไว้ที่เดิม ซึ่งจะเพิ่มการใช้พื้นที่ดิสก์ตลอดระยะเวลาของการสำรองข้อมูล หากการสำรองข้อมูลของคุณใช้เวลานาน หรือหากองค์กรของคุณใช้การแยกข้อมูลหลายรายการที่มีการอัปเดตเป็นประจำ อาจส่งผลให้เกิดการใช้พื้นที่ดิสก์ชั่วคราวเป็นปริมาณมาก ระบบจะลบไฟล์ชั่วคราวเหล่านี้ออกหลังจากที่การสำรองข้อมูลเสร็จสิ้น

ตารางต่อไปนี้จะแสดงรายการข้อกำหนดปริมาณพื้นที่ดิสก์สำหรับการสำรองข้อมูล โดยขึ้นอยู่กับโหนดโฮสต์ที่เก็บ ที่เก็บไฟล์ ตัวควบคุม หรือบริการบางส่วนรวมกัน ในสภาพแวดล้อม Tableau Server แบบหลายโหนด คุณต้องคาดการ์ณพื้นที่ดิสก์ที่ต้องการในแต่ละโหนด

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>ที่เก็บ</th><th>ที่เก็บไฟล์</th><th>ตัวควบคุม</th><th>ขนาดพื้นที่ดิสก์ที่ต้องใช้</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>&nbsp;</td><td>&nbsp;</td><td><p>ข้อมูลในที่เก็บ 3 เท่า + 250 MB</p><p>หากต้องการทราบข้อมูลโดยประมาณของข้อมูลในที่เก็บ ให้ตรวจดูขนาดของไดเรกทอรี <code>&lt;data directory&gt;/pgsql/data/base</code></p><p>หากต้องการขนาดที่แน่นอนของข้อมูลที่เก็บ ให้เปิดไฟล์สำรองข้อมูลและใช้ขนาดของไฟล์ workgroup.pg_dump</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>&nbsp;</td><td><p>ข้อมูลในที่เก็บไฟล์ 1.5 เท่า</p><p>หากต้องการทราบข้อมูลโดยประมาณของข้อมูลในที่เก็บไฟล์ ให้ตรวจดูขนาดของไดเรกทอรี <code>&lt;data directory&gt;/dataengine</code></p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>ข้อมูลในที่เก็บ 3 เท่า + 250 MB + ข้อมูลการจัดเก็บไฟล์ 2.5 เท่า</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>&nbsp;</td><td>ข้อมูลในที่เก็บ 3 เท่า + 250 MB + ข้อมูลการจัดเก็บไฟล์ 1.5 เท่า</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>ข้อมูลในที่เก็บ 3 เท่า + 250 MB + ข้อมูลการจัดเก็บไฟล์ 1.5 เท่า</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>ข้อมูลในที่เก็บ 3 เท่า + 250 MB + ข้อมูลการจัดเก็บไฟล์ 2.5 เท่า</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td>ข้อมูลในที่เก็บ 3 เท่า + 250 MB + ข้อมูลการจัดเก็บไฟล์ 1.5 เท่า</td></tr></tbody></table>

#### ข้อกำหนดพื้นที่ดิสก์กู้คืนข้อมูล

คุณต้องมีพื้นที่ดิสก์เพียงพอสำหรับกระบวนการกู้คืนฐานข้อมูลเพื่อให้กู้คืนได้สำเร็จ

หากต้องการกู้คืนข้อมูล Tableau Server ให้ทำดังต่อไปนี้

- บนโหนดตัวควบคุม คุณต้องมีพื้นที่ว่างอย่างน้อยเท่ากับขนาดของไฟล์เก็บการกู้คืนข้อมูลถาวร
- บนโหนดที่เก็บ คุณต้องมีพื้นที่ว่างอย่างน้อยเท่ากับสามเท่าของขนาดข้อมูลที่เก็บในไฟล์เก็บการกูคืนข้อมูลถาวร และพื้นที่ 250 MB รวมทั้งขนาดของไดเรกทอรีข้อมูล pgsql
- บนโหนดที่เก็บไฟล์ คุณต้องมีพื้นที่ว่างอย่างน้อยเท่ากับสองเท่าของขนาดโฟลเดอร์ dataengine ในไฟล์เก็บการกู้คืนข้อมูลถาวร

## ส่งออกและนำเข้าไซต์

การส่งออกและนำเข้าไซต์ต้องมีพื้นที่ดิสก์เพียงพอ เช่นเดียวกับกระบวนการสำรองและกู้คืน อย่างน้อยที่สุด คุณต้องมีพื้นที่เพียงพอสำหรับไฟล์ที่ส่งออก คุณสามารถใช้ข้อกำหนดสำหรับการสำรองข้อมูลและคืนค่าเป็นแนวทางสำหรับจำนวนพื้นที่ดิสก์ที่จำเป็นเมื่อทำการส่งออกและนำเข้าไซต์

ไฟล์ที่ส่งออกจะสร้างไว้ที่ไดเรกทอรีที่กำหนดไว้ตามตัวแปร `basefilepath.site_export.exports` TSM หากต้องการรายละเอียดเพิ่มเติม โปรดดู [tsm sites export](https://help.tableau.com/current/server/th-th/cli_sites_tsm.htm#TSMExport)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับพาธของไฟล์และวิธีการเปลี่ยน โปรดดู [พาธไฟล์ tsm](https://help.tableau.com/current/server/th-th/cli_default_filepaths_tsm.htm)