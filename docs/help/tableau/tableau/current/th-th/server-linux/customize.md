---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bd49fbc990c473f55ac2901ef5f393f3ac1f0bb187b1c505105b23ef24ebcb1
title: ปรับแต่งเซิร์ฟเวอร์ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edd2977ed931c22246e74156b6d2126472fe6b9c08970405b079617ba3ef8320
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับแต่งเซิร์ฟเวอร์ของคุณ

คุณสามารถปรับแต่งหน้าเว็บ Tableau Server เพื่อปรับแต่งให้เหมาะกับบริษัทหรือกลุ่มของคุณได้ คุณสามารถดำเนินการปรับแต่งเหล่านี้ได้

- เปลี่ยนชื่อเซิร์ฟเวอร์ที่ปรากฏในแท็บเบราว์เซอร์ เคล็ดลับเครื่องมือ และข้อความ
- เปลี่ยนโลโก้ที่ปรากฏในสภาพแวดล้อมเว็บ
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm customize](https://help.tableau.com/current/server-linux/th-th/cli_customize.htm)
- ตั้งค่าภาษาที่ใช้สำหรับสภาพแวดล้อมเว็บและตำแหน่งที่ตั้งที่ใช้สำหรับมุมมอง ดู[ภาษาและตำแหน่งสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/lang_intro.htm)
- ติดตั้งแบบอักษรแบบกำหนดเองบน Tableau Server และคอมพิวเตอร์ไคลเอ็นต์ที่เชื่อมต่อกับ Tableau Server ดูใช้[ใช้แบบอักษรที่กำหนดเองใน Tableau Server](https://help.tableau.com/current/server-linux/th-th/customize_fonts.htm)
- เพิ่มบันทึกย่อที่กำหนดเองไปยังหน้าเข้าสู่ระบบเซิร์ฟเวอร์ การตั้งค่าเข้าสู่ระบบช่วยให้คุณเพิ่มข้อความได้ คุณสามารถเพิ่ม URL เพื่อทำให้ข้อความเป็นลิงก์ได้ บันทึกนี้จะปรากฏขึ้นหากผู้ใช้ได้รับข้อผิดพลาดในการเข้าสู่ระบบ
    
    บันทึกย่อที่กำหนดเองไม่แสดงบน Tableau Mobile หากมีการกำหนดค่า Tableau Server ด้วย[พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_pools.htm) หมายเหตุการปรับแต่ง “เข้าสู่ระบบ” จะปรากฏบนทั้งหน้า Landing Page ของ Tableau Server ใต้ตัวเลือก “เข้าสู่ระบบ” ทั้งหมด และบนหน้าที่ผู้ใช้พูลเริ่มต้นของคุณ (การกำหนดค่า TSM) ป้อนชื่อผู้ใช้และรหัสผ่าน
    
    หากต้องการกำหนดบันทึกที่กำหนดเอง ให้เข้าสู่ระบบบนเว็บไซต์ใน Tableau Server ในบานหน้าต่างนำทางด้านซ้าย เลือกจัดการเว็บไซต์ทั้งหมดจากรายการเว็บไซต์แบบดรอปดาวน์ เลือกการตั้งค่าและเพิ่มข้อความในการปรับแต่งการเข้าสู่ระบบ
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู [การตั้งค่าเซิร์ฟเวอร์ (ทั่วไปและการปรับแต่ง)](https://help.tableau.com/current/server-linux/th-th/maintenance_set.htm#SignInCustom)
- เพิ่มข้อความที่กำหนดเองไปยังแบนเนอร์ต้อนรับในหน้าแรกเพื่อให้ผู้ใช้เซิร์ฟเวอร์ทุกคนเห็น ข้อความที่กำหนดเองมีความยาวของข้อความ ไฮเปอร์ลิงก์ รวมถึงการแบ่งย่อหน้าได้สูงสุด 240 ตัวอักษร นอกจากนี้ผู้ดูแลระบบยังสามารถปิดใช้งานแบนเนอร์ต้อนรับสำหรับเซิร์ฟเวอร์ได้
    
    หากต้องการตั้งค่าแบนเนอร์ต้อนรับแบบกำหนดเอง ให้เข้าสู่ระบบไซต์บน Tableau Server ในแผงนำทางด้านซ้าย เลือกจัดการไซต์ทั้งหมดจากรายการไซต์แบบดรอปดาวน์ เลือกการตั้งค่า จากนั้นไปที่หน้าการปรับแต่ง

ผู้ดูแลระบบและผู้นำโปรเจกต์ยังสามารถเพิ่มรูปภาพสำหรับโครงการในมุมมองภาพขนาดย่อ หากต้องการข้อมูลเพิ่มเติม โปรดดู [เพิ่มภาพโปรเจกต์](https://help.tableau.com/current/server-linux/th-th/custom_projectimage.htm)

## บทความอื่นๆ ในส่วนนี้