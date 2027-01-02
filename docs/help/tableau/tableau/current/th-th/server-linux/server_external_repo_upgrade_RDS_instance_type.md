---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eea3b172177d62cf1c3f481be522dbdc35961bb8933a62d413dc7b0cfde30b0c
title: การอัปเกรดอินสแตนซ์ RDS ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1f329bd8f51f756ad8863f5da7abe435a3387af7c1898adae177e1c4fd885de
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดอินสแตนซ์ RDS ของคุณ

หากคุณพบว่าอินสแตนซ์ RDS ปัจจุบันที่คุณใช้โฮสต์ที่เก็บของ Tableau มีปัญหาคอขวดด้านประสิทธิภาพ คุณสามารถอัปเกรดอินสแตนซ์ RDS ของคุณให้มีขนาดใหญ่ขึ้นได้ หัวข้อนี้จะอธิบายขั้นตอนที่คุณสามารถใช้เพื่ออัปเกรดอินสแตนซ์ RDS ของคุณ

1. [สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server-linux/th-th/db_backup.htm)
2. หยุด Tableau Server:
    
    `tsm stop`
3. หลังจากยืนยันว่าปิดเซิร์ฟเวอร์ลงแล้ว ให้เข้าสู่ระบบ AWS Management Console และเปิดคอนโซล Amazon RDS ที่
    
    https://console.aws.amazon.com/rds/.
4. ในแผงการนำทาง ให้เลือก**ฐานข้อมูล** แล้วเลือกอินสแตนซ์ DB ที่คุณต้องการแก้ไข
5. เลือก**แก้ไข** หน้าแก้ไขอินสแตนซ์ DB จะปรากฏขึ้น
6. แก้ไขอินสแตนซ์ RDS ของคุณโดยการตั้งค่าคลาสอินสแตนซ์ DB เป็นคลาสที่คุณต้องการ
7. เลือก**ใช้ทันที** เพื่อให้แน่ใจว่าการเปลี่ยนแปลงจะมีผลทันที หากต้องการข้อมูลอย่างละเอียด โปรดดู [การแก้ไขอินสแตนซ์ DB ที่รันเครื่องมือสำหรับฐานข้อมูล PostgreSQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyPostgreSQLInstance.html) บนไซต์เอกสารประกอบของ AWS
8. ตรวจสอบสถานะของอินสแตนซ์ RDS ในคอนโซล AWS ขั้นตอนนี้อาจใช้เวลาสักครู่ แต่เมื่อสถานะแสดงเป็น “พร้อมใช้งาน” คุณสามารถเริ่ม Tableau Server และกลับมาทำงานตามปกติได้:
    
    `tsm start`

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Tableau Server ที่มีสิทธิ์เข้าถึงบัญชี Amazon RDS สามารถดำเนินการตามขั้นตอนทั้งหมดที่จำเป็นในการอัปเกรดอินสแตนซ์ Amazon RDS