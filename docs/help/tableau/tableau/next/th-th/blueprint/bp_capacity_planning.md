---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8849778b5eb9c4db67a96760a56bd60228992f5ea0b3263fff9a356e0845b038
title: การวางแผนขีดความสามารถ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/v0.0/blueprint/th-th/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2b039d5f447c969c86a6e763ab80cfe49440f1b6605748454ebbb9c84dfe08e
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การวางแผนขีดความสามารถ

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

หมายเหตุ: หัวข้อนี้ใช้กับ Tableau Server เท่านั้น

เพื่อต้องการให้แน่ใจได้ว่า Tableau Server มีประสิทธิภาพสูงสุดและมีความสามารถเพียงพอที่จะจัดการกับปริมาณงานที่เพิ่มขึ้น คุณต้องวางแผนสำหรับการเติบโต การวางแผนความสามารถช่วยให้คุณสามารถปรับขนาดโครงสร้างพื้นฐานที่มีการใช้การวิเคราะห์เพิ่มขึ้นและมีการปรับใช้อย่างรวดเร็วทั่วทั้งองค์กร โดยการตรวจสอบให้แน่ใจว่ามีการรักษาเฮดรูม (Headroom) ให้เหลือมากพอ และลดแนวโน้มการแย่งทรัพยากรรวมถึงความขัดแย้งในทรัพยากรที่ใช้ร่วมกัน ข้อมูลประสิทธิภาพ กำหนดเวลาเริ่มต้นใช้งานของผู้ใช้ และผลการทดสอบโหลด จะถูกนำมาใช้ในการกำหนดขนาดเซิร์ฟเวอร์ในอนาคตและแผนความสามารถ

ปัจจัยที่อาจส่งผลต่อการวางแผนความสามารถ ได้แก่

- ชุดแหล่งข้อมูลที่เพิ่งเปิดตัวใหม่บวกกับแดชบอร์ดที่ดึงดูดความสนใจของทั้งองค์กร
- การเพิ่มขึ้นของทักษะและการใช้การวิเคราะห์ที่กลายเป็นส่วนที่ฝั่งแน่นอยู่ในการดำเนินงานแต่ละวันของบริษัท
- ฟีเจอร์ใหม่ที่เปิดตัวในแพลตฟอร์ม ซึ่งสามารถเพิ่มการมีปฏิสัมพันธ์ของผู้ใช้ได้ในภาพรวม
- การเปลี่ยนแปลงกลยุทธ์ข้อมูลพื้นฐานที่ขับเคลื่อนแดชบอร์ดเหล่านี้ ไม่ว่าจะเป็นในแง่ของปริมาณ ความซับซ้อน การเปลี่ยนแปลงในเทคโนโลยีฐานข้อมูล ความปลอดภัยของผู้ใช้ เป็นต้น

ในการเติมข้อมูลลงในตารางด้านล่างให้ครบนั้น คุณควรรวบรวมจำนวนผู้ใช้จากแท็บ[ผู้ใช้ Tableau](https://help.tableau.com/v0.0/blueprint/th-th/bp_users.htm) ใน[ตัววางแผน Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx)

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>ปีที่ 1*</p></th><th><p>ปีที่ 2</p></th><th><p>ปีที่ 3</p></th></tr></thead><tbody><tr><td><p>ผู้ใช้ทั้งหมด</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>โหนด</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>คอร์ทั้งหมด</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

หมายเหตุ: คุณอาจพิจารณาช่วงเวลา 6 เดือน รายไตรมาส หรือรายเดือน ทั้งนี้จะขึ้นอยู่กับจำนวนผู้ใช้และอัตราการเริ่มต้นใช้งาน