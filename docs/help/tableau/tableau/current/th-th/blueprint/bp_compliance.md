---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4f4a9616d3d7f94c00187eb6f9a15de3a1793b6dea06b0121e2f9344e7cb839
title: การปฏิบัติตามข้อกำหนด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_compliance.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_compliance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f4fce5581ee2bdf5efc10cdf7874f9d6d807fe7c01bbabadff1e6aca0d15189
description: Blueprint guidance on defining and auditing compliance with internal policies and external regulations.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การปฏิบัติตามข้อกำหนด

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

การปฏิบัติตามกฎเป็นการวัดผลว่าผู้ใช้ปฏิบัติตามนโยบายและกระบวนการภายในบริษัทและกฎข้อบังคับภายนอกที่บังคับใช้หรือไม่ ด้านล่างนี้คือตัวอย่างนโยบายที่ต้องกำหนดหรืออาจมีอยู่แล้วก็ได้

1. ชื่อผู้ใช้และรหัสผ่านที่ใช้บัญชีบริการหรือบัญชีส่วนบุคคล (รายสัปดาห์)
2. รหัสผ่านที่ฝังจะยกระดับการอนุญาตสำหรับสิทธิ์เข้าถึงข้อมูลหรือไม่ (รายสัปดาห์)
3. เมื่อใดที่การนำการรักษาความปลอดภัยในระดับแถวไปใช้งานที่ระดับแหล่งข้อมูลหรือแดชบอร์ดของ Tableau เป็นมาตรการที่เหมาะสมในสิทธิ์ของผู้ใช้ เช่น ใครที่จะสามารถและไม่สามารถแก้ไข/ดาวน์โหลดได้ สามารถพุช RLS ไปที่ระดับฐานข้อมูลหรือไม่
4. มีการแนบรูปแบบการแสดงผลไว้ด้วยหรือไม่ (สี, การสร้างแบรนด์, ประเภทของการแสดงเป็นภาพ เป็นต้น)