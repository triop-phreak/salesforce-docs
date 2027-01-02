---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c65ff117e08994818ac4979125c99dd4ce9eefb67d9e36a6bb109bb4cc491620
title: กำหนดค่าคอมโพเนนต์เว็บ Lightning สำหรับ Tableau Pulse
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/th-th/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 962dcdfa87a672b545c9fdbbdb144491381f1938e00a6126e53169224a676003
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าคอมโพเนนต์เว็บ Lightning สำหรับ Tableau Pulse

คอมโพเนนต์เว็บ Lightning (LWC) สำหรับ Tableau Pulse ช่วยให้ลูกค้า Salesforce สามารถลากและวางเมตริกแบบฝังของ Tableau Pulse จาก Tableau Cloud ไปยังหน้า Salesforce Lightning Tableau Pulse LWC รองรับการฝังในหน้าแอป หน้าแรก และหน้าระเบียน รวมถึง Experience Cloud และแถบยูทิลิตี้ของ Salesforce

หากต้องการดูคำแนะนำในการเปิดใช้งาน Tableau LWC ให้เพิ่ม URL ที่เชื่อถือได้ ตั้งค่าการตรวจสอบสิทธิ์และการแมปโฮสต์ที่ราบรื่น และเพิ่มคอมโพเนนต์ลงในหน้า Lightning โปรดดู[การกำหนดค่าคอมโพเนนต์เว็บ Lightning สำหรับ Tableau](https://help.tableau.com/current/online/th-th/lwc_seamless_auth.htm)

เมื่อคุณเพิ่ม LWC สำหรับ Tableau Pulse ลงในหน้า Lightning แล้ว ให้กำหนดค่าฟิลด์คอมโพเนนต์

ฟิลด์คอมโพเนนต์คำอธิบาย<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>ฟิลด์คอมโพเนนต์</strong></td><td><strong>คำอธิบาย</strong></td></tr><tr><td>URL ของ Tableau Pulse</td><td>ต้องมีช่องนี้ ป้อน URL สำหรับหน้าหรือเมตริกของ Tableau Pulse ที่คุณต้องการฝัง</td></tr><tr><td>ID ไซต์</td><td>ฟิลด์นี้จำเป็นสำหรับการตรวจสอบสิทธิ์ที่ราบรื่น หากไม่มีการแมปโฮสต์ที่ระบุไว้สำหรับ URL ที่ใช้ในฟิลด์ <strong>URL ของ Tableau Pulse</strong> หากมีการแมปโฮสต์สำหรับไซต์ Tableau เนื้อหาของฟิลด์นี้จะถูกละเว้น</td></tr><tr><td>ความสูง</td><td>ความสูงในหน่วยพิกเซล เมื่อตั้งค่าเริ่มต้นเป็น 0 ความสูงจะปรับโดยอัตโนมัติให้เหมาะสมกับเลย์เอาต์ที่เลือกมากที่สุด</td></tr><tr><td>เลย์เอาต์</td><td>กำหนดขนาดและระดับของรายละเอียดที่แสดง เลือกจากเต็ม กะทัดรัด หรือมินิ</td></tr><tr><td>ชื่อคำจำกัดความของ UAF</td><td><p><strong>หน้าแอป หน้าแรก และระเบียน</strong></p><p>เลือกจากคำจำกัดความการอ้างสิทธิ์ UAF ที่กำหนดค่าไว้ในการตั้งค่าคำจำกัดความการอ้างสิทธิ์UAF ของ Tableau</p><p>วิธีเพิ่มคำจำกัดความ:</p><ol><li value="1"><p>เลือก<span class="uicontrol">เลือก…</span></p></li><li value="2"><p>ใช้ลูกศรเพื่อย้ายคำจำกัดความที่มีอยู่ไปยังฟิลด์<span class="uicontrol">ที่เลือก</span></p></li><li value="3"><p>เลือก<span class="uicontrol">ตกลง</span></p></li></ol><p><strong>หน้า Experience Cloud และแถบยูทิลิตี้ Salesforce</strong></p><p>ป้อนรายการที่คั่นด้วยจุลภาคของชื่อคำจำกัดความการอ้างสิทธิ์ UAF เพื่อคัดลอกชื่อคำจำกัดความ จากแอป Salesforce ให้ไปที่หน้าการตั้งค่า<span class="uicontrol">คำจำกัดความการอ้างสิทธิ์ Tableau UAF</span> และลือก<span class="uicontrol">คัดลอก</span></p></td></tr><tr><td>โหมดแก้ไขข้อบกพร่อง</td><td>ทำเครื่องหมายในช่องเพื่อเปิดใช้งานโหมดแก้ไขข้อบกพร่อง</td></tr><tr><td>บังคับใช้ตัวสลับการรีเฟรช</td><td>เมื่อแก้ปัญหา คุณสามารถสลับช่องทำเครื่องหมายนี้เพื่อรีเฟรชเฉพาะคอมโพเนนต์นี้ แทนที่จะรีเฟรชหน้าตัวสร้างแอป Lightning ทั้งหมดหรือคอมโพเนนต์ทั้งหมดในหน้า Lightning</td></tr><tr><td>ตั้งค่าการมองเห็นคอมโพเนนต์: ตัวกรอง</td><td><p>สร้างตัวกรองว่าจะแสดงคอมโพเนนต์เมื่อใด ตัวอย่างเช่น คุณสามารถกรองผู้ใช้ สิทธิ์ หรือรูปแบบของอุปกรณ์ที่ระบุได้</p><p>วิธีเพิ่มตัวกรอง:</p><ol><li value="1">เลือก<span class="uicontrol">เพิ่มตัวกรอง</span></li><li value="2">เลือก<span class="uicontrol">เลือก </span>เพื่อเลือกฟิลด์ที่จะกรอง</li><li value="3">ทำการเลือกให้เสร็จสิ้น จากนั้นเลือก<span class="uicontrol">เสร็จสิ้น</span></li><li value="4">เลือก<span class="uicontrol">เสร็จสิ้น</span>เพื่อบันทึกตัวกรอง</li></ol><p><strong>สำคัญ</strong>:คุณจะต้องป้อนชื่อฟิลด์ตามที่กำหนดไว้ในแหล่งข้อมูล ตัวอย่างเช่น หากแหล่งข้อมูลเป็นภาษาอังกฤษ แต่ฟิลด์แหล่งข้อมูลได้รับการแปลเป็นภาษาญี่ปุ่นสำหรับผู้ใช้ ผู้ใช้จะต้องป้อนชื่อฟิลด์ภาษาอังกฤษต้นฉบับ</p></td></tr><tr><td>ตัวกรองแบบคงที่</td><td>เพิ่มตัวกรองแบบคงที่ให้กับเมตริก Tableau Pulse (เช่น Region=North)</td></tr></tbody></table>

### ฟิลด์ที่ใช้งานได้เฉพาะบนหน้า “ระเบียน” เท่านั้น

ฟิลด์ต่อไปนี้ช่วยให้สามารถกรองแบบไดนามิกได้สูงสุดสองฟิลด์ ตัวอย่างเช่น คุณสามารถกรอง “ID บัญชี” ได้โดยใช้ช่องทำเครื่องหมายและ “รัฐ/จังหวัด” โดยใช้ตัวกรองขั้นสูง

ฟิลด์คอมโพเนนต์คำอธิบาย

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>ฟิลด์คอมโพเนนต์</strong></td><td><strong>คำอธิบาย</strong></td></tr><tr><td>กรองด้วย ID ระเบียน</td><td>ใช้สำหรับการกรองมุมมองแบบไดนามิกโดยใช้ ID ระเบียน ชื่อของฟิลด์ในแหล่งข้อมูลสำหรับเมตริก Pulse ต้องตรงกับรูปแบบ “ID ประเภทระเบียน” และคำนึงถึงตัวพิมพ์เล็กและตัวพิมพ์ใหญ่ ตัวอย่างเช่น หากหน้า Lightning มีไว้สำหรับระเบียนบัญชี ฟิลด์ในเมตริก Pulse จะต้องมีชื่อว่า “ID บัญชี”</td></tr><tr><td>ชื่อตัวกรองแบบไดนามิกของ Tableau</td><td>ใช้สำหรับการกรองแบบไดนามิกโดยใช้ฟิลด์ใดฟิลด์หนึ่งจากระเบียนปัจจุบัน ป้อนชื่อของฟิลด์ในแหล่งข้อมูลสำหรับเมตริก Pulse</td></tr><tr><td>ค่าตัวกรองแบบไดนามิกของ Salesforce</td><td>ใช้สำหรับการกรองแบบไดนามิกโดยใช้ฟิลด์ใดฟิลด์หนึ่งจากระเบียนปัจจุบัน เลือกฟิลด์ที่เกี่ยวข้องในระเบียน Salesforce</td></tr></tbody></table>

## การแก้ปัญหาคอมโพเนนต์ Tableau Pulse

จากหน้าที่มีคอมโพเนนต์เว็บ Lightning สำหรับ Tableau Pulse ให้เลือกไอคอนรูปเฟือง จากนั้นเลือกแก้ไขหน้า

1. คลิกที่คอมโพเนนต์เว็บ Lightning สำหรับ Tableau Pulse เพื่อเปิดเครื่องมือแก้ไขพร็อพเพอร์ตี้
2. ยืนยันว่าฟิลด์ **URL ของ Tableau Pulse** มี URL ที่ถูกต้องสำหรับหน้าหรือเมตริกของ Tableau Pulse
3. ตรวจสอบว่าฟิลด์ **ID ไซต์** ได้รับการป้อนด้วย ID ไซต์สำหรับไซต์ Tableau หากต้องการค้นหา ID ไซต์ ให้เปิดกล่องโต้ตอบ “แชร์” สำหรับเวิร์กบุ๊กหรือมุมมองจากไซต์ Tableau

หากต้องการดูข้อมูลและการแก้ปัญหาเกี่ยวกับ Tableau LWC อื่นๆ และการตรวจสอบสิทธิ์ที่ราบรื่น โปรดดู[การกำหนดค่าคอมโพเนนต์เว็บ Lightning สำหรับ Tableau](https://help.tableau.com/current/online/th-th/lwc_seamless_auth.htm)