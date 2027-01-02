---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df185b4ad5e405fa467fc6d2e9ab22e76abdafe56cedbcd9dbac0021bb78a909
title: การถอนการติดตั้ง Resource Monitoring Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8535b5185e4b100a806d3ed8d0b68292da45c67a225e63c8dc1ae527f5265ef1
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การถอนการติดตั้ง Resource Monitoring Tool

ตัวติดตั้งของ Resource Monitoring Tool มาพร้อมกับตัวถอนการติดตั้ง หากคุณเรียกใช้บน Windows คุณควรจะถอนการติดตั้งได้จาก **เพิ่ม/ลบ โปรแกรม**

**หมายเหตุ:** หากคุณมีปัญหาขณะพยายามถอนการติดตั้ง Resource Monitoring Tool ดู[แก้ปัญหาข้อผิดพลาดถอนการติดตั้ง RMT](https://help.tableau.com/current/server/th-th/rmt-troubleshoot-uninstall.htm)

ใช้ขั้นตอนต่อไปนี้เพื่อถอนการติดตั้ง Resource Monitoring Tool

1. เพื่อให้แน่ใจว่าคุณได้ถอนการติดตั้งทั้งหมด ให้ลบโปรแกรมต่อไปนี้ทั้งหมด:
    
    โปรแกรมที่ติดตั้งบนเซิร์ฟเวอร์ RMT:
    
    - Resource Monitoring Tool ของ Tableau
    - Resource Monitoring Tool ของ Tableau การกำหนดค่า Erlang
    - Resource Monitoring Tool ของ Tableau การกำหนดค่า PostgreSQL
    - Resource Monitoring Tool ของ Tableau ข้อกำหนดเบื้องต้น
    - Resource Monitoring Tool ของ Tableau การตั้งค่าข้อกำหนดเบื้องต้น
    - Resource Monitoring Tool ของ Tableau การกำหนดค่า RabbitMQ
    
    บนเครื่องของเอเจนต์ ให้ถอนการติดตั้งเอเจนต์ Resource Monitoring Tool ของ Tableau
2. หลังจากถอนการติดตั้งโปรแกรมทั้งหมดข้างต้นแล้ว ให้ลบไดเรกทอรี Tableau Resource Monitoring Tool บนเซิร์ฟเวอร์ RMT และเครื่องของเอเจนต์ ตำแหน่งเริ่มต้นของไดเรกทอรีข้อมูลคือ `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`
    
    **หมายเหตุ:** หากคุณไม่ได้ลบไดเรกทอรี Tableau Resource Monitoring Tool ข้อมูลบางอย่าง เช่น ชื่อผู้ใช้ รหัสผ่าน และการตั้งค่าการกำหนดค่าจะยังคงอยู่และจะนำมาใช้อีกครั้งหากคุณติดตั้ง Resource Monitoring Tool อีกครั้งในภายหลัง

## ใครสามารถดำเนินการนี้ได้บ้าง

ในการถอนการติดตั้ง Resource Monitoring Tool คุณจะต้องมีทุกสิ่งดังต่อไปนี้

- สิทธิ์ของผู้ดูแลในเครื่องที่คุณกำลังติดตั้ง Resource Monitoring Tool
- บทบาทในไซต์เป็นผู้ดูแล Tableau Server
- บัญชีผู้ดูแล Resource Monitoring Tool