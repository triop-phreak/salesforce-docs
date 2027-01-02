---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71f6c57edaa916817845f832ece7a8abe97cfd1ee2990cd3648e16c67d65d31f
title: ข้อกำหนดฮาร์ดแวร์ขั้นต่ำและที่แนะนำ - Resource Monitoring Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5a8092bb663718948ee850d4bb03d0f157c18e4df7f5c22462b9232d28616a9
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อกำหนดฮาร์ดแวร์ขั้นต่ำและที่แนะนำสำหรับ Resource Monitoring Tool ของ Tableau

Resource Monitoring Tool ของ Tableau จัดการการประมวลผล การรวมข้อมูล การจัดเก็บ และอินเทอร์เฟซเว็บทั้งหมดในข้อมูลการตรวจที่รวบรวมมาจากการติดตั้ง Tableau Server ของคุณ

## ข้อกำหนดฮาร์ดแวร์ขั้นต่ำของเซิร์ฟเวอร์ RMT

สำหรับการใช้งานในการผลิต ตัวเครื่องที่คุณติดตั้ง Resource Monitoring Tool ควรตรงตามหรือเกินการแนะนำฮาร์ดแวร์ด้านล่าง:

- คอร์ CPU กายภาพ 8 คอร์ (16 vCPUs)
- CPU ต้องรองรับชุดเริ่มต้น SSE4.2 และ POPCNT
- 64GB RAM
- ที่ว่างของดิสก์ 500GB สำหรับเซิร์ฟเวอร์ RMT
- ไดรฟ์ SSD หรือประสิทธิภาพที่คล้ายกัน

สำหรับการติดตั้งเซิร์ฟเวอร์ RMT ที่ตรงตามฮาร์ดแวร์ขั้นต่ำที่ระบุไว้ด้านบน Resource Monitoring Tool จะให้การรายงานประสิทธิภาพสำหรับการปรับใช้ Tableau Server สูงสุด 10,000 มุมมองต่อชั่วโมง

สำหรับการใช้ที่มีการโหลดมุมมองต่อชั่วโมงที่มากขึ้น หรือมีจำนวนงานพื้นหลังสูงมาก อาจเกิดความล่าช้าของข้อมูล ในกรณีเหล่านี้ คุณอาจจะต้องอัปเกรดฮาร์ดแวร์ของคุณ  

## เอเจนต์ของ Resource Monitoring Tool - การใช้งานทรัพยากร

เอเจนต์ของ Resource Monitoring Tool จะตรวจสอบระบบปฏิบัติการและไฟล์บันทึกและกระบวนการของ Tableau Server อีกทั้งยังส่งเมตริกประสิทธิภาพและข้อมูลบันทึกภายหลังของ Tableau ไปยัง Resource Monitoring Tool สำหรับการประมวลผลแบบใกล้เคียงเรียลไทม์ เอเจนต์ต้องติดตั้งบนเครื่องทุกเครื่องที่ใช้งาน Tableau Server

ในการติดตั้ง Tableau Server ที่ตรงกับ[ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_hardware_min.htm#minimum-hardware-requirements-for-installation) คุณจะพบกับ:

- โดยทั่วไปเราจะเห็นเอเจนต์ใช้ CPU 0-5% โดยเฉลี่ยที่มีการเพิ่มขึ้นผิดปกติบางครั้ง เป้าหมายประสิทธิภาพของเราคือค่าเฉลี่ยของการใช้งาน CPU คือ 10% หรือน้อยกว่า
- โดยทั่วไปเอเจนต์ใช้ RAM 200 MB หรือน้อยกว่ากับการเพิ่มขึ้นผิดปกติบางครั้งระหว่างช่วงที่มีกิจกรรมของ Tableau Server ที่หนักขึ้น
- แนะนำให้มีพื้นที่ว่างในดิสก์อย่างน้อย 10 GB สำหรับเครื่องที่ติดตั้งเอเจนต์

## การติดตั้งในสภาพแวดล้อมระบบคลาวด์

Resource Monitoring Tool สามารถติดตั้งบนเครื่องระบบเสมือนในสภาพแวดล้อมระบบคลาวด์ใดก็ได้ที่คุณอาจใช้สำหรับ Tableau Server ของคุณ เครื่องระบบเสมือนที่ติดตั้งเซิร์ฟเวอร์ RMT จะต้องตรงตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำ[ที่อธิบายไว้ด้านบน](#RMT)

## ใครสามารถดำเนินการนี้ได้บ้าง

หากต้องการติดตั้ง Resource Monitoring Tool คุณจะต้องมีทุกสิ่งดังต่อไปนี้:

- ผู้ดูแลระบบในเครื่องที่คุณจะติดตั้ง Resource Monitoring Tool
- ผู้ดูแลระบบ Tableau Server
- ผู้ดูแลระบบ Resource Monitoring Tool