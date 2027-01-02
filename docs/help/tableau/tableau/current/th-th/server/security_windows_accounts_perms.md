---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f319b5637de63301751f3c254439810eb6452a5d5a2fb90c2d198cf31519eb6
title: บัญชี Windows และสิทธิ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/th-th/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 851fd47e66138cd4e8d54ce58b51e30888e141c97dc5ec697a20e6b783418552
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บัญชี Windows และสิทธิ์

หัวข้อนี้อธิบายบัญชีที่ใช้โดย Tableau Server และสิทธิ์โฟลเดอร์ที่กำหนดโดยการตั้งค่า Tableau Server

## บัญชี

บัญชีต่อไปนี้ถูกใช้งานโดย Tableau Server

**บัญชีผู้ดูแลระบบภายใน**: บัญชีที่คุณใช้ในการติดตั้ง Tableau Server จะต้องเป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน หากต้องการรันคำสั่ง TSM หรือเข้าถึง TSM Web UI บัญชีจะต้องเป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน โปรดดู[เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server/th-th/sign_in_tsm.htm)

**บัญชีบริการ Run As**: บริการหลายบริการทำงานภายใต้บัญชีที่กำหนดค่าเป็นบัญชีบริการ Run As ตามค่าเริ่มต้น บัญชีบริการเครือข่ายได้รับการกำหนดค่าเป็นบัญชีบริการ Run As อย่างไรก็ตาม หาก Tableau Server ต้องเข้าถึงทรัพยากรใน Active Directory คุณจะต้องกำหนดค่าบัญชีบริการ Run As เพื่อใช้บัญชีผู้ใช้ Active Directory เมื่อคุณระบุบัญชีผู้ใช้โดเมนสำหรับบัญชีบริการ Run As Tableau Server จะตั้งค่าสิทธิ์ที่เหมาะสมบนเครื่องคอมพิวเตอร์ภายในสำหรับบัญชีผู้ใช้ที่คุณระบุ บัญชีไม่ควรเป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน หากต้องการข้อมูลเพิ่มเติม โปรดดู[เรียกใช้งานในฐานะบัญชีบริการ](https://help.tableau.com/current/server/th-th/runas.htm)

**บริการเครือข่าย**: บริการต่อไปนี้จะรันเป็นบริการเครือข่ายเสมอ

- บริการรวมของ Tableau Server
- บริการไฟล์ไคลเอ็นต์ของ Tableau Server
- ตัวควบคุมการดูแลระบบ Tableau Server

**บริการภายใน**: บริการการให้สิทธิ์อนุญาตทำงานภายใต้บัญชีบริการภายใน

**ระบบ**: บริการเอเจนต์การดูแลระบบ Tableau Server ทำงานภายใต้บัญชีระบบ บริการเอเจนต์การดูแลระบบมีหน้าที่ในการติดตั้งบริการ การกำหนดค่า และการตรวจสอบ

## สิทธิ์

Windows จะกำหนดสิทธิ์เริ่มต้นให้กับรากของฮาร์ดไดรฟ์แต่ละหน่วย สิทธิ์เหล่านั้นถูกกำหนดให้รับช่วงโดยโฟลเดอร์ย่อยและไฟล์ ฟังก์ชัน Tableau Server จะอาศัยโมเดลสิทธิ์เหล่านี้สำหรับการติดตั้งเริ่มต้น

- กลุ่มผู้ดูแลระบบภายใน: กลุ่มนี้ได้รับอนุญาตอย่างเต็มที่กับไดเรกทอรีทั้งหมดในคอมพิวเตอร์ บัญชีระบบโดยนัยเป็นของกลุ่มผู้ดูแลระบบภายใน ดังที่ระบุไว้ในส่วนก่อนหน้านี้ บัญชีที่คุณใช้ในการติดตั้งและรัน TSM ต้องมีสิทธิ์เข้าถึงคอมพิวเตอร์อย่างสมบูรณ์ตามที่สมาชิกในกลุ่มผู้ดูแลระบบภายในกำหนด ทว่าภายหลังจากที่คุณได้ติดตั้ง Tableau Server แล้ว คุณจะสามารถระบุกลุ่ม Windows สำหรับการดูแลระบบ TSM ได้ โปรดดู[กำหนดค่ากลุ่มการดูแลระบบ TSM ที่กำหนดเอง](https://help.tableau.com/current/server/th-th/security_tsm_admin_group.htm)
- กลุ่มผู้ใช้ภายในได้รับสิทธิ์ในการอ่านและดำเนินการ บัญชีที่คุณระบุเป็นบัญชีบริการ Run As จะต้องเป็นสมาชิกของกลุ่มผู้ใช้ภายใน บริการเครือข่ายและบริการภายในโดยนัยเป็นของกลุ่มผู้ใช้ภายใน

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการใช้งานโครงสร้างไดเรกทอรีในการติดตั้งแบบกำหนดเอง โปรดดู [ก่อนที่คุณจะติตตั้ง...](https://help.tableau.com/current/server/th-th/requ.htm#Non-defa)