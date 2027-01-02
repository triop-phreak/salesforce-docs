---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d1a2a3f79cdb4e61f843e165b94760838c5093400ccfc148891f85530c145f3
title: ติดตั้งเอเจนต์โดยใช้เว็บอินเตอร์เฟซ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1309352125793c29d4b43f3d0e38b883f2e3364ac2ffad8f6fea6d338fa9afba
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้งเอเจนต์โดยใช้เว็บอินเตอร์เฟซ

เอเจนต์เป็นกระบวนการขนาดเล็กที่ใช้ทรัพยากรเซิร์ฟเวอร์เพียงเล็กน้อย และส่งไข้อมูลไปยังเซิร์ฟเวอร์ Resource Monitoring Tool (เซิร์ฟเวอร์ RMT) ติดตั้งเอเจนต์ Resource Monitoring Tool ในโหนด Tableau Server แต่ละโหนดของคุณ วิธีการติดตั้งและลงทะเบียนเอเจนต์ ให้ดาวน์โหลดไฟล์การกำหนดค่า Bootstrap ของเอเจนต์ แล้วบันทึกไว้ในตำแหน่งที่เข้าถึงได้จากโหนดเอเจนต์ Resource Monitoring Tool

ปัจจุบันการติดตั้งผ่านอินเทอร์เฟซเว็บรองรับเฉพาะการติดตั้งใน Windows เท่านั้น หากคุณต้องการติดตั้งบน Linux โปรดดู[ติดตั้งเอเจนต์ด้วยการใช้บรรทัดคำสั่ง](https://help.tableau.com/current/server-linux/th-th/rmt-admin-agent-install-cli.htm)

**หมายเหตุ**: ตั้งแต่เวอร์ชัน 2026.3.4 เป็นต้นไป การอัปเดตตัวติดตั้ง Windows ได้เปลี่ยนเวิร์กโฟลว์การติดตั้งเล็กน้อย

## ก่อนติดตั้ง

- ดาวน์โหลดไฟล์ Bootstrap **ไฟล์ Bootstrap มีอายุเพียง 24 ชั่วโมงหลังจากการดาวน์โหลด คุณจะต้องสร้างไฟล์ Bootstrap ใหม่อีกครั้งหากไฟล์ที่คุณจะใช้มีอายุเกิน 24 ชั่วโมง**
- การลงทะเบียนเอเจนต์จะต้องสื่อสารผ่านทั้งปลายทาง https และ RabbitMQ จึงจะเสร็จสิ้น ตรวจสอบให้แน่ใจว่าทั้งพอร์ต 443 และ 5672 เปิดอยู่สำหรับการสื่อสารเหล่านี้

## ขั้นตอนในการดาวน์โหลดไฟล์การเริ่มต้นระบบเอเจนต์

ใช้ขั้นตอนต่อไปนี้หากคุณยังไม่ได้ดาวน์โหลดไฟล์การเริ่มต้นระบบจากเซิร์ฟเวอร์ RMT

1. การใช้เว็บอินเตอร์เฟซ (_https://<ชื่อโฮสต์>_) บนเซิร์ฟเวอร์ RMT จากเมนู Admin ให้เลือก Environments
2. ไฟล์การเริ่มต้นระบบสามารถดาวน์โหลดได้โดยตรงจากแท็บภาพรวมสภาพแวดล้อมในหน้าหลัก
    
    **หมายเหตุ:** หากคุณไม่ได้สร้างสภาพแวดล้อมโดยเป็นส่วนหนึ่งของการตั้งค่าเซิร์ฟเวอร์ RMT ให้ทำตามขั้นตอนที่ 12-15 ที่อธิบายไว้ในหัวข้อ[ติดตั้งเซิร์ฟเวอร์ RMT โดยใช้อินเทอร์เฟซเว็บ](https://help.tableau.com/current/server-linux/th-th/rmt-admin-master-install.htm)
3. บันทึกไฟล์การกำหนดค่าการเริ่มต้นระบบไปยังตำแหน่งที่สามารถเข้าถึงได้จากโหนด Tableau Server ที่คุณจะติดตั้งเอเจนต์Resource Monitoring Tool

## ขั้นตอนในการติดตั้งเอเจนต์

ปัจจุบันการติดตั้งผ่านอินเทอร์เฟซเว็บรองรับเฉพาะ[การติดตั้งใน Windows](https://help.tableau.com/current/server-linux/th-th/rmt-admin-agent-install.htm#steps-to-install-agent) เท่านั้น หากคุณต้องการติดตั้งบน Linux โปรดดู[ติดตั้งเอเจนต์ด้วยการใช้บรรทัดคำสั่ง](https://help.tableau.com/current/server-linux/th-th/rmt-admin-agent-install-cli.htm)

## ใครสามารถดำเนินการนี้ได้บ้าง

ในการติดตั้ง Resource Monitoring Tool คุณจะต้องมีทุกสิ่งต่อไปนี้

- สิทธิ์ของผู้ดูแลในเครื่องที่คุณกำลังติดตั้ง Resource Monitoring Tool
- บทบาทในไซต์เป็นผู้ดูแลระบบ Tableau Server

## ขั้นตอนถัดไป

[Resource Monitoring Tool การกำหนดค่าเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/rmt-config-configGui.htm#post-install-config)