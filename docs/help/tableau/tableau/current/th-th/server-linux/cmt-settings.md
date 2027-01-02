---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e56ff3d4e83a5fccc082535b074217e6fccbab4dd99c693695a9449bca0d74f2
title: การตั้งค่า Content Migration Tool ของ Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cmt-settings.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cmt-settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fdd7123115b9dcd9878d18c41c1801d968a987da094d45530272d3db1272ba9
description: View and update Content Migration Tool settings, including logs and diagnostics.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตั้งค่า Content Migration Tool ของ Tableau

การตั้งค่าเริ่มต้นของ Content Migration Tool ของ Tableau สามารถใช้งานได้ในกรณีส่วนใหญ่ แต่คุณสามารถเปลี่ยนแปลงการตั้งค่าเหล่านี้ได้หากต้องการ หรือหากคุณกำลังทำงานกับ “ฝ่ายสนับสนุนของ Tableau” อยู่ และพวกเขาขอให้คุณทำการเปลี่ยนแปลง

วิธีในการดูและอัปเดตการตั้งค่า Content Migration Tool มีดังนี้

1. เปิด Content Migration Tool
2. คลิก Help > Settings. กล่องโต้ตอบ “การตั้งค่า” จะปรากฏขึ้นดังนี้
    
    ![แท็บขั้นสูงของหน้าต่างการตั้งค่าที่แสดงตัวเลือกขั้นสูงสำหรับเครื่องมือการจัดการเนื้อหา](/tableau/current/th-th/server-linux/th-th/Img/cmt-settings.png)  
    
    Diagnostics—คลิก Open Log Folder เพื่อเปิดโฟลเดอร์ไฟล์บันทึก ในขั้นตอนนี้คุณจะสามารถดูไฟล์บันทึก และ Zip (บีบอัด) ไฟล์เหล่านั้นได้หากต้องการส่งไปที่ Tableau หากต้องการข้อมูลเพิ่มเติม โปรดดู [ไฟล์บันทึก Content Migration Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/cmt-logfiles.htm)
    
    เลือก Enable Network Tracing หากคุณกำลังทำงานกับ “ฝ่ายสนับสนุน” อยู่ และพวกเขาขอให้คุณรวมการติดตามเครือข่ายไว้ในไฟล์บันทึกด้วย การดำเนินการนี้จะมีผลจนกว่าคุณจะล้างตัวเลือกหรือรีสตาร์ท Content Migration Tool
    
    Security—ระบบจะสร้างคีย์การเข้ารหัสในการติดตั้งโดยอัตโนมัติ หากคุณเปลี่ยนคีย์การเข้ารหัส คุณจะไม่สามารถเปิดแผนการย้ายข้อมูลที่มีรหัสผ่านแบบฝังที่สร้างไว้ด้วยคีย์ก่อนหน้าได้ หากคุณมีการติดตั้ง Content Migration Tool ของ Tableau หลายรายการและต้องการที่จะแชร์แผนการย้ายข้อมูล คุณจำเป็นต้องตรวจสอบให้แน่ใจว่าคีย์การเข้ารหัสที่ใช้โดยแต่ละอินสแตนซ์ของเครื่องมือนั้นเหมือนกัน
    
    Migration Scripts—ตามค่าเริ่มต้น คำเตือนจะปรากฏขึ้นเมื่อมีการเรียกใช้แผนการย้ายข้อมูลที่มีสคริปต์การย้ายข้อมูลหรือไฟล์ปฏิบัติการ ผู้ใช้รายอื่นสามารถแก้ไขไฟล์เหล่านี้ได้ ดังนั้นโปรดตรวจสอบว่าไฟล์เหล่านั้นมีความปลอดภัยหรือไม่ก่อนที่จะเรียกใช้งานการย้ายข้อมูล การเปิดและปิดการตั้งค่านี้จะเป็นการอัปเดตการตั้งค่าคำเตือนสำหรับโปรแกรมรันคอนโซลด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู [การใช้โปรแกรมรันคอนโซลของ Content Migration Tool ของ Tableau](https://help.tableau.com/current/server-linux/th-th/cmt-deployment_console_runner.htm)
    
    Tuning—ในเกือบทุกกรณี คุณสามารถปล่อยให้การตั้งค่าเหล่านี้เป็นค่าเริ่มต้นได้ หากคุณกำลังทำงานกับ “ฝ่ายสนับสนุน” อยู่ พวกเขาอาจขอให้คุณเปลี่ยนการตั้งค่าเหล่านี้
    
    Temporary Files—เลือกตำแหน่งสำหรับไฟล์ชั่วคราวหากคุณต้องการเปลี่ยนค่าเริ่มต้น นี่คือตำแหน่งที่ระบบจะคัดลอกเนื้อหาระหว่างการย้ายข้อมูล คุณอาจต้องการเปลี่ยนแปลงตำแหน่งนี้หากตำแหน่งเริ่มต้นมีพื้นที่ไม่เพียงพอสำหรับเก็บเนื้อหาที่ถูกย้ายชั่วคราว
    
    Networking—การเลือก Allow Legacy HTTPS Connections ทำให้คุณสามารถเชื่อมต่อกับการติดตั้ง Tableau Server ที่กำลังทำงานด้วยการกำหนดค่า HTTPS รุ่นเก่า (ตัวอย่างเช่น SSL v3) ไม่แนะนำ

## ใครสามารถดำเนินการนี้ได้บ้าง

โดยปกติ ผู้ใช้ที่มีสิทธิ์การเข้าถึงระดับผู้ดูแลระบบบนเครื่องที่ติดตั้ง Content Migration Tool ไว้เท่านั้นที่จะสามารถดำเนินการงานที่ระบุไว้ข้างต้นได้