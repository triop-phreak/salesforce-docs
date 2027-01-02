---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b4745e326902b2a43f64d00454484742545a209c0cb5d32b7b7fc52ffca8325
title: ฝังมุมมองลงใน Wiki
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b465a14fbaebf76f82ccde26fa513cc5d507d0beae7309224b9db326eba25328
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฝังมุมมองลงใน Wiki

คุณสามารถฝังมุมมองลงใน Wiki หรือหน้าเว็บอื่นได้ง่ายๆ เพียงแค่นำมุมมองไว้ในแท็ก`<iframe>`

1. ไปยังหน้า Wiki ที่ต้องการฝังมุมมอง
2. แก้ไขหน้าและเพิ่มแท็ก `<iframe>` โดยใช้แหล่งที่มาเป็น URL ที่คุณได้รับเมื่อคลิกแชร์ในมุมมอง แล้วคลิกคัดลอกลิงก์ ตัวอย่าง:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. บันทึกการเปลี่ยนแปลง
    
    หากใช้ Tableau Server รวมถึงทั้ง Tableau Server และ Wiki มีการกำหนดค่าให้ใช้ Active Directory เพื่อตรวจสอบสิทธิ์ผู้ใช้โดยอัตโนมัติ ผู้ใช้จะเห็นมุมมองในทันที ไม่เช่นนั้น ระบบจะขอให้ผู้ใช้เข้าสู่ระบบก่อนจึงจะมองดูมุมมองได้
    
    ![หน้าการเข้าสู่ระบบ Tableau ที่มีฟิลด์สำหรับชื่อผู้ใช้และรหัสผ่าน](/tableau/current/th-th/pro/desktop/th-th/Img/embedded14.png)