---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730003ba85043fab5e13ccfa5e94601b58350cf715f1de4dd2e77305e393716c
title: การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 219f05e3b27e7c943325596e606296b8f69aae5ea714e064b07f85cb252ba5e9
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดหลายโหนด -- เรียกใช้การตั้งค่า

## เรียกใช้การตั้งค่า

1. เข้าสู่ระบบโหนดเริ่มต้นโดยใช้บัญชีที่เป็นสมาชิกของกลุ่มผู้ดูแลระบบภายใน
    
    **หมายเหตุ:** หาก Tableau Server ใช้ Active Directory/LDAP ในการตรวจสอบสิทธิ์ คุณต้องใช้บัญชีโดเมนเมื่อเข้าสู่ระบบ การใช้บัญชีผู้ดูแลระบบในเครื่องจะส่งผลให้เกิดข้อผิดพลาดเมื่อเรียกใช้สคริปต์อัปเกรด
2. ไปยังโฟลเดอร์ที่คุณคัดลอกโปรแกรมการตั้งค่า Tableau Server ไว้ แล้วเรียกใช้งาน การดำเนินการนี้จะติดตั้ง Tableau Server เวอร์ชันใหม่ควบคู่ไปกับเวอร์ชันที่กำลังทำงาน
3. โปรแกรมการตั้งค่าจะตรวจสอบทรัพยากรระบบเพื่อยืนยันว่าคอมพิวเตอร์เป็นไปตามข้อกำหนดและคำแนะนำขั้นต่ำ
4. โปรแกรมการตั้งค่าจะแสดงตำแหน่งของเวอร์ชันปัจจุบันของคุณ และจะติดตั้งเวอร์ชันใหม่ควบคู่กันในตำแหน่งเดียวกัน คุณไม่สามารถเปลี่ยนตำแหน่งการติดตั้งได้
5. เมื่อการติดตั้งเสร็จสิ้นบนโหนดเริ่มต้น หน้าสุดท้ายของโปรแกรมการตั้งค่าจะแจ้งให้คุณทราบว่าการอัปเกรดยังไม่เสร็จ คุณจะต้องเรียกใช้สคริปต์อัปเกรด เพื่ออัปเกรดให้เสร็จสิ้น เปิดหน้าต่างการตั้งค่าทิ้งเอาไว้บนโหนดเริ่มต้นและดำเนินการติดตั้งต่อบนโหนดอื่นๆ ทั้งหมดในคลัสเตอร์
    
    **ข้อสำคัญ:** คุณ_ต้อง_ติดตั้งเวอร์ชันใหม่กับทุกโหนดก่อนเรียกใช้สคริปต์อัปเกรด _อย่าเรียกใช้สคริปต์อัปเกรด_จนกว่าคุณจะติดตั้งเวอร์ชันใหม่กับทุกโหนดบนคลัสเตอร์แล้ว

ดำเนินการต่อไปที่[การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด](https://help.tableau.com/current/server/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm)