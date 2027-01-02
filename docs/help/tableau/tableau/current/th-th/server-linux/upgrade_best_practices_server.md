---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 681117549b5eedc04338f656d6feb2d3b61fa5efeef26ad6c9a798ac7ef42e95
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการอัปเดตคอมพิวเตอร์ Tableau Server ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d557cb9d648a5079a51224abf29c59373f4f412c74d05f4065ac4b992de69a37
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการอัปเดตคอมพิวเตอร์ Tableau Server ของคุณ

หัวข้อนี้จะให้รายละเอียดขั้นตอนในการอัปเกรดเวอร์ชันรองหรือแพตช์บนคอมพิวเตอร์ที่ใช้งาน Tableau Server

**สำคัญ:** ระบบปฏิบัติการเวอร์ชันหลักใดๆ หรือการอัปเกรดเคอร์เนลระบบ Linux (ตัวอย่างเช่น: RHEL 7.x เป็น RHEL 8.x) จะต้องดำเนินการโดยใช้แนวทาง Blue/Green **อย่าทำการอัปเกรดเวอร์ชันหลักโดยตรงบนเครื่องที่กำลังใช้งาน Tableau Server อยู่** แม้ว่าคุณจะปฏิบัติตามขั้นตอนต่อไปนี้ แต่ Tableau Server ก็จะอยู่ในสถานะไม่เสถียรหากสามารถเริ่มทำงานได้  
  
**การอัปเกรดเวอร์ชันระบบปฏิบัติการครั้งใหญ่โดยตรงบนเครื่องที่ใช้ Tableau Server จะส่งผลให้เครื่องไม่รองรับ Tableau Server ที่ติดตั้งไว้**  
  
หากต้องการรายละเอียดเกี่ยวกับการอัปเกรดแบบ Blue/Green โปรดดู[การใช้แนวทางสีน้ำเงิน/สีเขียวในการอัปเกรด Tableau Server](https://help.tableau.com/current/server-linux/th-th/server-upgrade-blue-green.htm)

หากต้องการอัปเดตเวอร์ชันรองหรือแพตช์ระบบปฏิบัติการหรือเคอร์เนล Linux ของคอมพิวเตอร์ที่ใช้งาน Tableau Server ให้ทำดังนี้:

1. ใช้ TSM เพื่อหยุด Tableau Server:
    
    ในข้อความแจ้งคำสั่ง ให้พิมพ์: `tsm stop` และรอจนกว่าบริการทั้งหมดจะหยุดลงโดยสมบูรณ์
2. หยุดบริการการดูแลระบบ TSM โดยเรียกใช้สคริปต์ `stop-administrative-services` ตามค่าเริ่มต้น:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. ลงแพตช์ระบบปฏิบัติการตามคำแนะนำของทีมไอทีหรือผู้จำหน่ายระบบปฏิบัติการสำหรับโหนดทั้งหมดในคลัสเตอร์
4. หากการลงแพตช์จำเป็นต้องรีบูตระบบปฏิบัติการ ตรวจสอบให้แน่ใจว่าโฮสต์ทั้งหมดในคลัสเตอร์ Tableau Server รีบูตเสร็จสิ้นก่อนรีสตาร์ท Tableau Server
5. เปิด Tableau Server ด้วย TSM:
    
    ในข้อความแจ้งคำสั่ง ให้พิมพ์: `tsm start` และรอจนกว่าบริการทั้งหมดจะเริ่มต้นเสร็จสมบูรณ์