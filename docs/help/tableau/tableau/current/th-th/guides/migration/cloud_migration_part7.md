---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4d7e61662e79494df94c04aaeaa7bd17d68e8e506bd8bf98a5d557a30dd6c01
title: รายการตรวจสอบการย้ายผู้ใช้ปลายทาง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54564e47228740515bfe3224fbe8e2c75a69b098485ffd482c5e9799739da188
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รายการตรวจสอบการย้ายผู้ใช้ปลายทาง

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

ยินดีต้อนรับสู่ Tableau Cloud!

คุณมาที่นี่เพราะผู้ดูแล Tableau ของคุณเพิ่งย้ายข้อมูลในสภาพแวดล้อม Tableau Server ไปยัง [Tableau Cloud](https://online.tableau.com/) ซึ่งเป็นแพลตฟอร์มการวิเคราะห์ที่มีการจัดการเต็มรูปแบบของ Tableau

ส่วนหนึ่งของการย้ายข้อมูลของคุณ ทาสก์ต่อไปนี้ต้องใช้เวลาสองสามนาทีเพื่อให้แน่ใจว่าคุณเปลี่ยนไปใช้ Tableau Cloud ได้อย่างราบรื่น หากคุณใช้ฟีเจอร์ด้านล่างบน Tableau Server จะต้องสร้างใหม่บน Tableau Cloud ตรวจสอบรายการนี้เพื่อทำความเข้าใจว่าฟีเจอร์ใดจำเป็นต้องสร้างใหม่และทำตามขั้นตอนที่ระบุ

ทำงานร่วมกับผู้ดูแล Tableau ของคุณเพื่อเข้าถึงทั้ง Tableau Server และ Tableau Cloud ในขณะที่คุณย้ายรายการเหล่านี้

- **การดำเนินการกับ URL**: คุณจะต้องอัปเดตการดำเนินการกับ URL ที่สร้างขึ้นบน Tableau Server เพื่อให้ไปยัง Tableau Cloud URL หรือคุณสามารถใช้ตัวแปรฟิลด์ที่อัปเดตได้ โปรดดู[การดำเนินการกับ URL](https://help.tableau.com/current/pro/desktop/th-th/actions_url.htm)
- **การสมัครใช้บริการ**: คุณจะต้องสมัครใช้บริการเพื่อเข้าถึงมุมมอง เวิร์กบุ๊ก และโฟลว์อีกครั้งในไซต์ Tableau Cloud โปรดดู[สร้างการสมัครใช้บริการเพื่อเข้าถึงมุมมองหรือเวิร์กบุ๊ก](https://help.tableau.com/current/online/th-th/subscribe_user.htm)
- **มุมมองที่กำหนดเอง**: มุมมองที่กำหนดเองคือสำเนาของมุมมองที่มีตัวเลือกของคุณและตัวกรองที่ใช้ คุณจะต้องใช้มุมมองที่กำหนดเองอีกครั้งบนไซต์ Tableau Cloud โปรดดู[ใช้มุมมองที่กำหนดเอง](https://help.tableau.com/current/pro/desktop/th-th/customview.htm)
- **ความปลอดภัยระดับแถว**: ชื่อผู้ใช้และกลุ่มสามารถเปลี่ยนแปลงได้ในการย้ายข้อมูล หากคุณใช้กลุ่มและชื่อผู้ใช้ในโซลูชันความปลอดภัยระดับแถวภายในนโยบายข้อมูลของ Tableau, แหล่งข้อมูล หรือเวิร์กบุ๊ก จะต้องอัปเดตหลังการย้ายข้อมูล
- **เลนส์สอบถามข้อมูล**: คุณจะต้องกำหนดค่าเลนส์สอบถามข้อมูลอีกครั้งบน Tableau Cloud โปรดดู[สร้างเลนส์ที่เน้น “สอบถามข้อมูล” สำหรับกลุ่มเป้าหมายเฉพาะ](https://help.tableau.com/current/pro/desktop/th-th/ask_data_lenses.htm)
- **รายการโปรด** : คุณต้องสร้างรายการโปรดของคุณใหม่ คุณสามารถเพิ่มเนื้อหาประเภทใดก็ได้ในรายการโปรดของคุณ ยกเว้นแหล่งข้อมูลแบบฝัง โปรดดู[ทำเครื่องหมายรายการโปรด](https://help.tableau.com/current/pro/desktop/th-th/favorites.htm)
- **คอลเลกชัน**: จะต้องสร้างคอลเลกชันใหม่โดยผู้ใช้ใน Tableau Cloud
- **การตั้งค่าบัญชีผู้ใช้**: อัปเดตการตั้งค่าอีเมลและตัวเลือกอินเทอร์เฟซผู้ใช้ โปรดดู[จัดการการตั้งค่าบัญชีของคุณ](https://help.tableau.com/current/pro/desktop/th-th/useracct.htm)
- **ข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับแหล่งข้อมูล**: คุณต้องอัปเดตแหล่งข้อมูลและโฟลว์ทั้งหมดที่เคยรวมข้อมูลเข้าสู่ระบบที่บันทึกไว้ของคุณ โปรดดู[จัดการข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับการเชื่อมต่อข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/manage_stored_credentials.htm)
- **เว็บฮุค**: คุณต้องสร้างเว็บฮุคอีกครั้งบน Tableau Cloud โปรดดู[เว็บฮุคของ Tableau](https://help.tableau.com/current/developer/webhooks/th-th/index.html)
- **โซลูชันการฝัง**: หากมุมมองของ Tableau Server ถูกฝังอยู่ในแอปพลิเคชันอื่น โซลูชันเหล่านั้นจะต้องได้รับการอัปเดตเพื่อใช้การกำหนดค่า Tableau Cloud ซึ่งรวมถึงแต่ไม่จำกัดเพียง URL ของรายการเนื้อหา วิธีที่หน้าเว็บโต้ตอบกับรายการ และการตรวจสอบสิทธิ์ของการแสดงเป็นภาพ
- **ส่วนขยายแดชบอร์ด**: โดยขึ้นอยู่กับกรณีการใช้งาน ส่วนขยายแดชบอร์ดอาจต้องปรับให้เข้ากับสภาพแวดล้อม Tableau Cloud ใหม่ โปรดดู[ส่วนขยายของแดชบอร์ด](https://help.tableau.com/current/pro/desktop/th-th/dashboard_extensions.htm) ผู้ดูแล Tableau ของคุณอาจต้อง[ตั้งค่าการสนับสนุนส่วนขยายของแดชบอร์ดบนไซต์ระบบคลาวด์ของคุณ](https://help.tableau.com/current/online/th-th/dashboard_extensions_server.htm)
- **Data Management**: หากองค์กรของคุณมีความสามารถ Data Management (ไม่ว่าจะผ่าน Data Management ที่ซื้อมาก่อนหน้านี้หรือโดยการซื้อ Tableau Enterprise) คุณจะต้องอัปเดตคำเตือนคุณภาพข้อมูลและคำอธิบายฟิลด์ โปรดดู[การเชื่อมต่อแบบเสมือนและนโยบายข้อมูล](https://help.tableau.com/current/online/th-th/dm_vconn_overview.htm)

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. [วางแผนการย้ายข้อมูลของคุณ](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm)
2. [สร้างและกำหนดค่าไซต์ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm)
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. [สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm)
6. [กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)
7. [เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm)
8. **คุณอยู่ที่นี่**: รายการตรวจสอบการย้ายผู้ใช้