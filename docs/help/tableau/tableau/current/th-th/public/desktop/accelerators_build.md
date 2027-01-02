---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4b20db2199398d87e84c19afef17414a7849d28a28c7f19bd11788a351cf8ba
title: สร้างแดชบอร์ดแบบด่วนสำหรับ Tableau Exchange
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/accelerators_build.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/accelerators_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 869546c10cb69e225184a9ed0751a22305d57030a4064baff7744afe47bffd8e
description: Guidelines for managed Salesforce partners to build and publish dashboard templates for the Tableau Exchange.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแดชบอร์ดแบบด่วนสำหรับ Tableau Exchange

Tableau Accelerators เป็นแดชบอร์ดที่สร้างไว้ล่วงหน้าซึ่งช่วยให้ผู้ใช้เริ่มต้นการวิเคราะห์ใน Tableau ได้อย่างรวดเร็ว ผู้ใช้สามารถใช้แดชบอร์ดแบบด่วนเพื่อเชื่อมต่อข้อมูลของตนเองกับแดชบอร์ดที่มีประสิทธิภาพซึ่งออกแบบมาสำหรับอุตสาหกรรมหรือแอปพลิเคชันของผู้ใช้โดยเฉพาะและใช้เพื่อตรวจสอบข้อมูลของตน แดชบอร์ดแบบด่วนที่ดีจะบอกเล่าเรื่องราวที่ให้ข้อมูลเชิงลึกเกี่ยวกับปัญหาทางธุรกิจและช่วยให้ผู้ใช้ตอบคำถามเกี่ยวกับข้อมูลของตน

แดชบอร์ดแบบด่วนมีให้ดาวน์โหลดบน [Tableau Exchange](https://exchange.tableau.com/) และมีให้ดาวน์โหลดบางส่วนอย่างจำกัดบน [Salesforce AppExchange](https://appexchange.salesforce.com/appxSearchKeywordResults?keywords=Tableau%20Accelerator) แดชบอร์ดแบบด่วนใช้งานได้ฟรี และผู้ใช้ไม่ต้องแชร์ข้อมูลเพื่อดาวน์โหลดแดชบอร์ดแบบด่วน หากต้องการข้อมูลเกี่ยวกับแดชบอร์ดแบบด่วน โปรดดูที่[ใช้แดชบอร์ดแบบด่วนเพื่อแสดงข้อมูลเป็นภาพอย่างรวดเร็ว](https://help.tableau.com/current/public/desktop/th-th/accelerators.htm)

## ใครสามารถสร้างแดชบอร์ดแบบด่วนได้

เฉพาะ[พาร์ทเนอร์ Salesforce](http://salesforce.com/partners) ที่จัดการเท่านั้นที่สามารถมีส่วนร่วมกับแดชบอร์ดแบบด่วนกับ Tableau Exchange ได้ หากต้องการข้อมูลเกี่ยวกับการเป็นพาร์ทเนอร์ Salesforce โปรดดูที่[โปรแกรมพาร์ทเนอร์ Salesforce](https://www.salesforce.com/partners/become-a-partner/) หากคุณไม่ใช่พาร์ทเนอร์ คุณยังสามารถสร้างเวิร์กบุ๊กที่ทำงานเหมือนกับแดชบอร์ดแบบด่วนและเผยแพร่บน [Tableau Public](https://public.tableau.com/) ได้ แต่คุณจะไม่มีสิทธิ์รวมแดชบอร์ดแบบด่วนดังกล่าวไว้ใน Tableau Exchange

การสร้างแดชบอร์ดแบบด่วนไม่เป็นการรับประกันว่าจะมีอยู่ในรายการบน Tableau Exchange แดชบอร์ดแบบด่วนที่พาร์ทเนอร์สร้างขึ้นจะต้องได้รับการอนุมัติ และเนื้อหาของแดชบอร์ดแบบด่วนจะต้องเกี่ยวข้องกับผู้ใช้ Tableau คุณจะต้องประสานงานกับผู้จัดการบัญชีพาร์ทเนอร์เพื่อทำความเข้าใจข้อกำหนดเฉพาะสำหรับแดชบอร์ดแบบด่วน และเพื่อเตรียมพร้อมสำหรับ Tableau Exchange