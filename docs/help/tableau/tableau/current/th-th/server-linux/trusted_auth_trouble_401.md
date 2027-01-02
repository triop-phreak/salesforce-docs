---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1ae3152b3f75c2f417e8105e3f25fef8a01409af5b71d9e7fe19b9042d3a7ac
title: HTTP 401 - ไม่ได้รับสิทธิ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1cf7a5aa01f1bdf06a71df7674c64e877f1a9b36ffd943af87e5bb8346628d32
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# HTTP 401 - ไม่ได้รับสิทธิ์

หากปรากฏ **401- ข้อผิดพลาดเกี่ยวกับการไม่ได้รับอนุญาต** อาจเป็นเพราะหนึ่งในสาเหตุต่อไปนี้: 

- คุณอาจกำหนดค่า Tableau Server ให้ใช้ Active Directory ที่มี SSPI หากเซิร์ฟเวอร์เว็บไซต์ของคุณใช้ SSPI คุณไม่จำเป็นต้องตั้งค่าการตรวจสอบสิทธิ์ที่เชื่อถือได้ คุณสามารถฝังมุมมองเพื่อให้ผู้ใช้ของคุณสามารถเข้าถึงได้ตราบเท่าที่ยังคงเป็นผู้ใช้ Tableau Server ที่มีสิทธิ์อนุญาตและเป็นสมาชิกของ Active Directory ของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[tsm authentication sspi <คำสั่ง>](https://help.tableau.com/current/server-linux/th-th/cli_authentication_tsm.htm#TSMSspi)
    
    **หมายเหตุ:** SSPI สามารถกำหนดค่าบน Tableau Server สำหรับ Windows เท่านั้น
- หรือ **302- ข้อผิดพลาดเกี่ยวกับการเปลี่ยนเส้นทาง** หลังจากที่คุณปรับใช้ Tableau Server แล้ว อาจเป็นไปได้ว่ารหัสทิกเก็ตที่เชื่อถือได้ที่คุณเขียนขึ้นเพื่อสร้าง URL สำหรับไคลเอ็นต์ไม่ได้อัปเดตให้กับบัญชีสำหรับรูปแบบ URL ทิกเก็ตสองส่วน หากต้องการข้อมูลเพิ่มเติม โปรดดู[ขอรับตั๋วจาก Tableau Server](https://help.tableau.com/current/server-linux/th-th/trusted_auth_webrequ.htm)