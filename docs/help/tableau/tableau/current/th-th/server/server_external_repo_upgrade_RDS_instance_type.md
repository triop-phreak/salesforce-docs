---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c87c4cee3408cc2fbb805a8db6bc01871b7a35b98e50fb2670cd7418a647a7d
title: การอัปเกรดอินสแตนซ์ RDS ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_external_repo_upgrade_RDS_instance_type.md
canonical_url: https://help.tableau.com/current/server/th-th/server_external_repo_upgrade_RDS_instance_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9a3094c673efae9bb079296bee304b62f362efb325cc6fbc3c1e647ee2c38a6
description: Upgrade your AWS RDS instance hosting the Tableau Server repository.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดอินสแตนซ์ RDS ของคุณ

หากคุณพบว่าอินสแตนซ์ RDS ปัจจุบันที่คุณใช้โฮสต์ที่เก็บของ Tableau มีปัญหาคอขวดด้านประสิทธิภาพ คุณสามารถอัปเกรดอินสแตนซ์ RDS ของคุณให้มีขนาดใหญ่ขึ้นได้ หัวข้อนี้จะอธิบายขั้นตอนที่คุณสามารถใช้เพื่ออัปเกรดอินสแตนซ์ RDS ของคุณ

1. [สำรองข้อมูล Tableau Server](https://help.tableau.com/current/server/th-th/db_backup.htm)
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