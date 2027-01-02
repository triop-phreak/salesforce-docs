---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aab2fc93fd81cd81b9ff7d572ad33555c42c1d9179b410eb67485558a6d75199
title: ย้าย Tableau Server จากคอมพิวเตอร์ในองค์กรไปยัง VM ในระบบคลาวด์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server/th-th/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96519ff06d2e4e72859a2d8b76fb6f0f6b4107f327c0e4e6d1ae9cce75f3d448
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ย้าย Tableau Server จากคอมพิวเตอร์ในองค์กรไปยัง VM ในระบบคลาวด์

คุณสามารถย้าย Tableau Server จากคอมพิวเตอร์ในศูนย์ข้อมูลของคุณไปยังเครื่องเสมือน (VM) ในระบบคลาวด์ ในฐานะส่วนหนึ่งของการย้ายนี้ คุณจะต้องย้าย Tableau Server ข้อมูลและการตั้งค่าการกำหนดค่าต่างๆ จากคอมพิวเตอร์ในองค์กรของคุณไปยัง VM ในระบบคลาวด์ที่ Tableau Server ติดตั้ง

**หมายเหตุ:** การดำเนินการนี้รวมขั้นตอนที่คุณอาจต้องดำเนินการโดยใช้บรรทัดคำสั่ง TSM หากต้องการใช้ TSM CLI คุณต้องมีการเข้าถึงสำหรับผู้ดูแลระบบเพื่อไปยังบรรทัดคำสั่งบนโหนดใดโหนดหนึ่งในการติดตั้งของคุณและต้องมีการเข้ารหัสของผู้ดูแลระบบ TSM เพื่อเรียกใช้คำสั่ง TSM

### ข้อกำหนดเบื้องต้น

ก่อนที่คุณจะย้าย Tableau Server จากคอมพิวเตอร์ในองค์กรไปยัง VM ในระบบคลาวด์ อย่าลืมตรวจสอบข้อกำหนดเบื้องต้นต่อไปนี้

- ตั้งค่าบัญชีและสภาพแวดล้อมบนผู้ให้บริการระบบคลาวด์ของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู:
    - [ติดตั้ง Tableau Server บน Amazon Web Services](https://help.tableau.com/current/server/th-th/ts_aws_welcome.htm)
    - [ติดตั้ง Tableau Server บน Google Cloud Platform](https://help.tableau.com/current/server/th-th/ts_gcp_welcome.htm)
    - [ติดตั้ง Tableau Server บน Microsoft Azure](https://help.tableau.com/current/server/th-th/ts_azure_welcome.htm)
    - [ติดตั้ง Tableau Server บน Alibaba Cloud](https://help.tableau.com/current/server/th-th/ts_alibaba_welcome.htm)
- อ่าน[การเตรียมอัปเกรด](https://help.tableau.com/current/server/th-th/server-upgrade-prepare.htm)และ[สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server/th-th/db_backup.htm) เพื่อเตรียมพร้อมสำหรับการย้ายข้อมูล

### ในการย้าย Tableau Server ไปยัง VM ในระบบคลาวด์

1. ตรวจสอบให้แน่ใจว่าไม่มีงานที่ดำเนินการในพื้นหลังอยู่ เช่น การรีเฟรชการแยกข้อมูล การเผยแพร่เวิร์กบุ๊ก ฯลฯ เมื่อ Tableau Server ไม่ได้ใช้งาน ให้จดบันทึกประเภทการเชื่อมต่อแหล่งข้อมูลต่างๆ ที่ใช้งานอยู่ เพื่อให้คุณสามารถติดตั้งไดรเวอร์ที่เหมาะสม Tableau Server บน VM ใหม่ในระบบคลาวด์ได้
2. หยุด Tableau Server ที่ข้อความแจ้งคำสั่ง ให้พิมพ์:
    
    [`tsm stop`](https://help.tableau.com/current/server/th-th/cli_stop_tsm.htm)
3. หลังจาก Tableau Server หยุดทำงาน ให้สำรองข้อมูลจนเสร็จสิ้น โดยทำตามขั้นตอนใน [การเตรียมอัปเกรด](https://help.tableau.com/current/server/th-th/server-upgrade-prepare.htm) และ[สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server/th-th/db_backup.htm) การสำรองข้อมูลคือสิ่งที่คุณจะใช้เพื่อกู้คืน Tableau Server ข้อมูลของคุณ คุณจะใช้ข้อมูลสำรองนี้เพื่อกู้คืน Tableau Server ข้อมูลของคุณบน VM ในระบบคลาวด์
4. ย้ายข้อมูลสำรองออกจากเซิร์ฟเวอร์และจัดเก็บข้อมูลสำรองอย่างปลอดภัย ตัวอย่างเช่น คุณสามารถจัดเก็บข้อมูลสำรองของคุณบนพื้นที่จัดเก็บบนระบบคลาวด์ เช่น Amazon S3, Google ไดรฟ์ เป็นต้น
5. หากคุณกำลังใช้ SSL บนเซิร์ฟเวอร์ภายในองค์กร ให้ทำสำเนาของโฟลเดอร์ SSL อย่าลืมสังเกตกฎความปลอดภัยต่างๆ เช่น กฎไฟร์วอลล์ พอร์ต ฯลฯ เพื่อหลีกเลี่ยงปัญหาการสื่อสารระหว่างองค์ประกอบต่างๆ ของโครงสร้างพื้นฐานระบบคลาวด์และ Tableau Server ใหม่ของคุณบน VM ในระบบคลาวด์
6. ลบรายการ DNS โดยใช้ที่อยู่ IP ของในองค์กร Tableau Server เพื่อให้คุณสามารถกำหนดรายการเหล่านั้นใหม่ให้กับ Tableau Server บน VM ในระบบคลาวด์ได้
7. เปิดใช้ VM ในระบบคลาวด์ที่ตรงตาม Tableau Server คำแนะนำ
8. ติดตั้ง Tableau Server บน VM ในระบบคลาวด์ หากต้องการข้อมูลเพิ่มเติม โปรดดู:
    - [ติดตั้ง Tableau Server บน Amazon Web Services](https://help.tableau.com/current/server/th-th/ts_aws_welcome.htm)
    - [ติดตั้ง Tableau Server บน Google Cloud Platform](https://help.tableau.com/current/server/th-th/ts_gcp_welcome.htm)
    - [ติดตั้ง Tableau Server บน Microsoft Azure](https://help.tableau.com/current/server/th-th/ts_azure_welcome.htm)
    - [ติดตั้ง Tableau Server บน Alibaba Cloud](https://help.tableau.com/current/server/th-th/ts_alibaba_welcome.htm)
9. หลังจากการติดตั้งเสร็จสิ้น ให้คัดลอกไฟล์ SSL ไปยัง Tableau Server บน VM ในคลาวด์และกู้คืนข้อมูลสำรองบนเซิร์ฟเวอร์ใหม่ของคุณ
10. กำหนดค่า Tableau Server บน VM ในระบบคลาวด์และติดตั้ง SSH และสิ่งที่เกี่ยวกับพอร์ตทั้งหมด
    
    **หมายเหตุ:** หากคุณเปลี่ยนที่อยู่ IP/พอร์ตของฐานข้อมูล คุณอาจต้องอัปเดตข้อมูลการเชื่อมต่อทั้งหมด
11. คัดลอกไฟล์สำรอง _.tsbak_ ไปยังตำแหน่งโฟลเดอร์ที่ระบุโดยตัวแปร `basefilepath.backuprestore` ค่าเริ่มต้นคือ: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`
    
    **หมายเหตุ:** คุณสามารถเปลี่ยนตำแหน่งสำหรับไฟล์สำรองได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[พาธไฟล์ tsm](https://help.tableau.com/current/server/th-th/cli_default_filepaths_tsm.htm)
12. ต่อไป หยุด Tableau Server ที่ข้อความแจ้งคำสั่ง ให้พิมพ์:
    
    [`tsm stop`](https://help.tableau.com/current/server/th-th/cli_stop_tsm.htm)
13. กู้คืนข้อมูลในการผลิตของคุณโดยไม่มีข้อมูลการกำหนดค่าไปยังการติดตั้ง Tableau Server ใหม่ของคุณ ที่ข้อความแจ้งคำสั่ง ให้พิมพ์:
    
    `[tsm maintenance restore](https://help.tableau.com/current/server/th-th/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    โดยที่ `<filename>` เป็นชื่อของไฟล์ _.tsbak_ ที่คุณคัดลอกในขั้นตอนที่ 11
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกู้คืนข้อมูล Tableau Server โปรดดู [กู้คืนจากไฟล์สำรองข้อมูล](https://help.tableau.com/current/server/th-th/db_restore.htm)
14. เริ่มต้นเซิร์ฟเวอร์ ที่ข้อความแจ้งคำสั่ง ให้พิมพ์:
    
    [`tsm start`](https://help.tableau.com/current/server/th-th/cli_start_tsm.htm)
15. **การติดตั้งแบบกระจายเท่านั้น**: ติดตั้ง Tableau Server บน VM ใหม่ที่คุณต้องการเพิ่มไปยังคลัสเตอร์ Tableau Server ใหม่ของคุณในระบบคลาวด์ หากต้องการข้อมูลเพิ่มเติม โปรดดู:
    - [ติดตั้งและกำหนดค่าโหนดเพิ่มเติม](https://help.tableau.com/current/server/th-th/install_additional_nodes.htm)
    - [ปรับใช้ Tableau Server เองบน AWS ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server/th-th/ts_aws_multiple_server.htm)
    - [ปรับใช้ Tableau Server เองบน Google Cloud Platform ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server/th-th/ts_gcp_multiple_server.htm)
    - [ปรับใช้ Tableau Server เองบน Microsoft Azure ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server/th-th/ts_azure_multiple_server.htm)
    - [ปรับใช้ Tableau Server เองบน Alibaba Cloud ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server/th-th/ts_alibaba_multiple_server.htm)
16. ทดสอบ Tableau Server บน VM ของคุณในระบบคลาวด์เพื่อให้แน่ใจว่าทำงานได้ตามที่คาดไว้ หาก Tableau Server ของคุณทำงานได้ดีในระบบคลาวด์ คุณสามารถปิดใช้งานคีย์ผลิตภัณฑ์ Tableau Server ภายในองค์กรและใช้คีย์ผลิตภัณฑ์เดียวกันนี้เพื่อเปิดใช้งาน Tableau Server ของคุณบน VM ในระบบคลาวด์
    
    **หมายเหตุ:** หากคุณไม่มีการเชื่อมต่ออินเทอร์เน็ต ระบบจะแจ้งให้คุณสร้างไฟล์การเปิดใช้งานออฟไลน์เพื่อดำเนินกระบวนการปิดใช้งานให้เสร็จสิ้น หากต้องการข้อมูลเพิ่มเติม โปรดดู [ปิดใช้งาน Tableau Server ออฟไลน์](https://help.tableau.com/current/server/th-th/deactivate_off.htm)
17. รหัสผลิตภัณฑ์ Tableau Server เดียวกันสามารถเปิดใช้งานได้สามครั้ง หนึ่งครั้งสำหรับสภาพแวดล้อมที่ใช้งานจริง อีกหนึ่งครั้งสำหรับสภาพแวดล้อมทดสอบ และอีกครั้งสำหรับสภาพแวดล้อม QA หลังจากที่คุณได้ทดสอบการติดตั้ง Tableau Server ใหม่และยืนยันว่าพร้อมสำหรับการผลิตแล้ว คุณต้องปิดใช้งานเวอร์ชันของ Tableau Server ที่ใช้งานจริงก่อนหน้านี้ จากนั้นคุณต้องถอนการติดตั้ง หากต้องการปิดใช้งานเวอร์ชันก่อนหน้า โปรดดู[ปิดใช้งาน tsm licenses](https://help.tableau.com/current/server/th-th/cli_licenses_tsm.htm#TSMDeactivate)
    
    **หมายเหตุ**: หากคุณไม่มีการเชื่อมต่ออินเทอร์เน็ต ระบบจะแจ้งให้คุณสร้างไฟล์การเปิดใช้งานออฟไลน์เพื่อดำเนินกระบวนการเปิดใช้งานให้เสร็จสิ้น ดูขั้นตอน [ปิดใช้งาน Tableau Server ออฟไลน์](https://help.tableau.com/current/server/th-th/deactivate_off.htm)