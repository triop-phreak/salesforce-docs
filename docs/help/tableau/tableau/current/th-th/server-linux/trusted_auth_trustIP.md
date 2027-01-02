---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c18d77c81baedf5ef2d0e0b1abd19386a541a0d431f07de66d027ad43f10dcdb
title: เพิ่มที่อยู่ IP ที่เชื่อถือได้หรือชื่อโฮสต์ให้กับ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/trusted_auth_trustIP.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/trusted_auth_trustIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 085cd4976d13e3887028ecfe77c91828e5aef01b49994fc5274b50369baafe51
description: Add trusted IP addresses or host names to Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มที่อยู่ IP ที่เชื่อถือได้หรือชื่อโฮสต์ให้กับ Tableau Server

ขั้นตอนแรกในการตั้งค่าการตรวจสอบสิทธิ์ที่เชื่อถือได้คือการกำหนดค่า Tableau Server ให้รับรู้และเชื่อถือคำขอจากเว็บเซิร์ฟเวอร์ตั้งแต่หนึ่งเครื่องขึ้นไปตามด้านล่างนี้

1. เปิด TSM ในเบราว์เซอร์:
    
    https://<server\_name>:8850 หากต้องการข้อมูลเพิ่มเติม โปรดดู[เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/th-th/sign_in_tsm.htm)
2. คลิกที่ข้อมูลประจำตัวผู้ใช้และการเข้าถึงบนแท็บการกำหนดค่า จากนั้นคลิกการตรวจสอบสิทธิ์ที่เชื่อถือได้
3. ในส่วนการตรวจสอบสิทธิ์ที่เชื่อถือได้ ให้ป้อนชื่อหรือที่อยู่ IP สำหรับแต่ละโฮสต์ที่เชื่อถือได้ จากนั้นคลิกเพิ่ม:
    
    ![กำหนดค่าภาพหน้าจอการตรวจสอบสิทธิ์ที่เชื่อถือได้](/tableau/current/th-th/server-linux/th-th/Img/tsm-ui-trustedauth.png)
    
    **หมายเหตุ:**  
    ค่าที่คุณระบุไว้จะแทนที่การตั้งค่าก่อนหน้านี้ทั้งหมด ดังนั้น หากต้องการแก้ไขรายการที่มีอยู่ คุณจำเป็นต้องใส่รายชื่อโฮสต์ทั้งหมดเอาไว้ด้วย  
      
    ต้องระบุที่อยู่ IP คงที่: เว็บเซิร์ฟเวอร์ที่คุณระบุไว้ต้องใช้ที่อยู่ IP คงที่ แม้ว่าคุณจะใช้ชื่อโฮสต์ก็ตาม  
      
    หากคุณมีเซิร์ฟเวอร์พร็อกซีอย่างน้อยหนึ่งรายการระหว่างคอมพิวเตอร์ที่กำลังส่งคำขอตั๋วที่เชื่อถือ (หนึ่งในเซิร์ฟเวอร์ที่ได้กำหนดค่าไว้ในขั้นตอนที่ 2 ตามที่แสดงใน [การตรวจสอบสิทธิ์ที่เชื่อถือได้](https://help.tableau.com/current/server-linux/th-th/trusted_auth.htm)) และ Tableau Server คุณจะต้องเพิ่มเซิร์ฟเวอร์เหล่านั้นเป็นเกตเวย์ที่เชื่อถือได้ด้วยการใช้ตัวเลือก `tsm configuration set gateway.trusted` ดู [การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm) เพื่อดูขั้นตอน
4. ป้อนค่าความยาวโทเค็น (ไม่บังคับ)
    
    ความยาวโทเค็นจะเป็นตัวกำหนดจำนวนตัวอักษรในตั๋วที่เชื่อถือได้แต่ละรายการ การตั้งค่าเริ่มต้น 24 ตัวอักษรจะมอบการสุ่ม 144 บิต ค่านี้สามารถตั้งค่าเป็นจำนวนเต็มระหว่าง 9 ถึง 255 ได้
5. คลิกบันทึกการเปลี่ยนแปลงที่รอดำเนินการ หลังจากที่คุณได้ป้อนข้อมูลการกำหนดค่าแล้ว
6. คลิกการเปลี่ยนแปลงที่รอดำเนินการที่ด้านบนของหน้า:
    
    ![แถบเครื่องมือ Tableau Server Manager แสดงให้เห็นว่ามีการเปลี่ยนแปลงที่รอดำเนินการอยู่](/tableau/current/th-th/server-linux/th-th/Img/tsm-ui-pending-changes-btn.png)
7. คลิกปรับใช้การเปลี่ยนแปลงและรีสตาร์ท

1. ป้อนคำสั่งต่อไปนี้
    
    tsm authentication trusted configure -th <trusted IP address or host name>
    
    ในคำสั่งด้านบน `<trusted IP address>` ควรเป็นที่อยู่ IPv4 หรือชื่อโฮสต์ของเว็บเซิร์ฟเวอร์ของคุณที่เป็นรายการที่คั่นด้วยจุลภาค โดยมีชื่อโฮสต์หรือที่อยู่ IP แต่ละรายการอยู่ในเครื่องหมายคำพูด
    
    **หมายเหตุ**: ค่าที่คุณระบุจะแทนที่การตั้งค่าก่อนหน้านี้ทั้งหมด ดังนั้น คุณจึงจำเป็นต้องใส่รายการโฮสต์ทั้งหมดไว้ในคำสั่ง `tsm authentication trusted configure -th` (คุณไม่สามารถแก้ไขรายการโฮสต์ได้โดยการเรียกใช้คำสั่ง `tsm authentication trusted configure -th` ซ้ำๆ กันได้)
    
    ตัวอย่าง:
    
    tsm authentication trusted configure -th "192.168.1.101", "192.168.1.102", "192.168.1.103" 
    
    หรือ
    
    tsm authentication trusted configure -th "webserv1", "webserv2", "webserv3" 
    
    **หมายเหตุ:**  
    ชื่อโฮสต์หรือที่อยู่ IP แต่ละรายการในรายการนั้นจะต้องอยู่ในเครื่องหมายคำพูดแบบคู่ ตามด้วยเครื่องหมายจุลภาคและเว้นวรรคหลังเครื่องหมายจุลภาคแต่ละรายการ  
    เว็บเซิร์ฟเวอร์ที่คุณระบุไว้จะต้องใช้ที่อยู่ IP คงที่ แม้ว่าคุณจะใช้ชื่อโฮสต์ก็ตาม
2. หากคุณมีเซิร์ฟเวอร์พร็อกซีอย่างน้อยหนึ่งรายการระหว่างคอมพิวเตอร์ที่กำลังส่งคำขอตั๋วที่เชื่อถือ (หนึ่งในเซิร์ฟเวอร์ที่ได้กำหนดค่าไว้ในขั้นตอนที่ 2 ตามที่แสดงใน [การตรวจสอบสิทธิ์ที่เชื่อถือได้](https://help.tableau.com/current/server-linux/th-th/trusted_auth.htm)) และ Tableau Server คุณจะต้องเพิ่มเซิร์ฟเวอร์เหล่านั้นเป็นเกตเวย์ที่เชื่อถือได้ด้วยการใช้ตัวเลือก `tsm configuration set gateway.trusted` ดู [การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm) เพื่อดูขั้นตอน
3. พิมพ์คำสั่งต่อไปนี้เพื่อบันทึกการเปลี่ยนแปลงไปยังไฟล์การกำหนดค่าเซิร์ฟเวอร์ทั้งหมด:
    
    tsm pending-changes apply
    
    หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)
    
    มีการกำหนดค่าการตรวจสอบสิทธิ์ที่เชื่อถือได้ที่เป็นทางเลือกอื่นๆ (การสนับสนุนแบบดั้งเดิม การบันทึก และการตั้งค่าการหมดเวลา) ที่คุณสามารถทำได้โดยการส่งไฟล์ json ไปยัง Tableau Server ดู[เอนทิตี trustedAuthenticationSettings](https://help.tableau.com/current/server-linux/th-th/entity_trusted_auth.htm)

ขั้นตอนต่อไป คุณจำเป็นต้อง[กำหนดค่าเว็บเซิร์ฟเวอร์ของคุณเพื่อรับตั๋วจาก Tableau Server](https://help.tableau.com/current/server-linux/th-th/trusted_auth_webrequ.htm)