---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcd710905d7ae4a9fe1e214039e048924fb2591f487b32f4e9e471d92e030950
title: การถอนการติดตั้ง Resource Monitoring Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 846b8ec0594e71f384bb7d179b4aa1c651fee1c2a3d59e9d9c0236fe7f359505
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การถอนการติดตั้ง Resource Monitoring Tool

มีสองสถานการณ์หลักในการ “ถอนการติดตั้ง” ที่ Resource Monitoring Tool รองรับ:

- **ถอนการติดตั้ง Resource Monitoring Tool:** Resource Monitoring Tool สามารถถอนการติดตั้งโดยใช้คำสั่ง `remove` ที่ลบแต่ละบริการของ Resource Monitoring Tool ของ Tableau จากคอมพิวเตอร์ที่คุณกำลังเรียกใช้คำสั่ง การดำเนินการนี้ยังลบข้อมูลและบัญชีผู้ใช้และกลุ่ม Resource Monitoring Tool แต่รักษาไฟล์การกำหนดค่า บันทึก และไฟล์ข้อมูลสำรองไว้ โดยย้ายไปไว้ที่ไดเรกทอรีชั่วคราวในโฟลเดอร์ `/opt/tableau/tabrmt/data`
- **นำ Resource Monitoring Tool ออก:** หากคุณต้องการนำ Resource Monitoring Tool ออกจากคอมพิวเตอร์โดยสมบูรณ์ คุณสามารถใช้สคริปต์ที่ Tableau ให้ไว้เพื่อนำ Resource Monitoring Tool และไฟล์ที่เกี่ยวข้องทั้งหมดออกได้ _การดำเนินการนี้จะนำข้อมูลทั้งหมดและส่วนประกอบของ Resource Monitoring Tool ออก จึงควรดำเนินการเฉพาะในกรณีที่คุณทราบว่าต้องการรีเซ็ตคอมพิวเตอร์เป็นสถานะก่อน Tableau เท่านั้น_ คุณอาจต้องทำเช่นนี้หากฝ่ายสนับสนุนทางเทคนิคแนะนำขั้นตอนนี้เมื่อแก้ปัญหาการติดตั้ง จากนั้นก็นำ Resource Monitoring Tool ออกโดยสมบูรณ์โดยไม่ต้องถอนการติดตั้งเวอร์ชันใดๆ ก่อน สคริปต์จะถอนการติดตั้งเวอร์ชันที่มีอยู่ทั้งหมดในคอมพิวเตอร์ หากคุณถอนการติดตั้งเวอร์ชันปัจจุบันและต้องการนำ Tableau ออกโดยสมบูรณ์แล้ว คุณสามารถค้นหาสคริปต์เพื่อดำเนินการดังกล่าวในตำแหน่งชั่วคราวได้

## ถอนการติดตั้ง Resource Monitoring Tool โดยใช้ `remove`:

- สำหรับการกระจายแบบ RHEL รวมถึง CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- สำหรับการกระจายแบบ Ubuntu:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## นำ Resource Monitoring Tool ออกโดยใช้สคริปต์ `tableau-rmt-obliterate`:

หากคุณพบปัญหาในการถอนการติดตั้งโดยใช้คำสั่ง `remove` คุณสามารถใช้สคริปต์นำออกที่ Tableau ให้ไว้เพื่อลบไฟล์การติดตั้งทั้งหมดออกจากคอมพิวเตอร์ ตามค่าเริ่มต้น สคริปต์นำออกอยู่ที่ `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` บนเครื่องเซิร์ฟเวอร์ RMT และ `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` บนเครื่องเอเจนต์

หากคุณพยายามถอนการติดตั้ง Resource Monitoring Tool โดยใช้คำสั่ง `remove` สคริปต์นำออกจะถูกคัดลอกโดยอัตโนมัติไปที่: `/var/tmp/tableau-rmt-obliterate`

ข้อมูลสำหรับการเรียกใช้สคริปต์อธิบายไว้ด้านล่างนี้

1. ในฐานะผู้ใช้รูท ให้เรียกใช้คำสั่งต่อไปนี้บนเครื่องเซิร์ฟเวอร์ RMT เพื่อถอนการติดตั้งเซิร์ฟเวอร์ RMT อย่างสมบูรณ์
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. ในฐานะผู้ใช้รูท ให้เรียกใช้คำสั่งต่อไปนี้ในแต่ละเครื่องของเอเจนต์เพื่อถอนการติดตั้งเอเจนต์อย่างสมบูรณ์
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

คุณสามารถบังคับการลบไฟล์ทั้งหมด รวมถึงบันทึกและการสำร้องข้อมูลได้โดยใช้พารามิเตอร์

`-y`

จำเป็น

ลบ Resource Monitoring Tool จากคอมพิวเตอร์ ต้องระบุสามครั้ง (`-y-y-y`) เพื่อยืนยัน

`-m`

จำเป็นเพื่อถอนการติดตั้งเซิร์ฟเวอร์ RMT

ลบเซิร์ฟเวอร์ RMT

`-a`

จำเป็นเพื่อถอนการติดตั้งเอเจนต์

ลบเอเจนต์ Resource Monitoring Tool หากติดตั้งอยู่

`-k`

ไม่บังคับ

ไม่ต้องคัดลอกการสำรองข้อมูลไปที่ไดเรกทอรี `logs-temp`

`-g`

ไม่บังคับ

ไม่ต้องคัดลอกบันทึกไปที่ไดเรกทอรี `logs-temp`

## ใครสามารถดำเนินการนี้ได้บ้าง

ในการถอนการติดตั้ง Resource Monitoring Tool คุณจะต้องมีทุกสิ่งดังต่อไปนี้

- สิทธิ์ของผู้ดูแลในเครื่องที่คุณกำลังติดตั้ง Resource Monitoring Tool
- บทบาทในไซต์เป็นผู้ดูแล Tableau Server
- บัญชีผู้ดูแล Resource Monitoring Tool