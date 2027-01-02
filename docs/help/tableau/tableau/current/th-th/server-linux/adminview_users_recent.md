---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c888566a31201662146d8f2203858ff5790229b42fe3e3a8e390c33365a414f3
title: การดำเนินการโดยผู้ใช้ล่าสุด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99c7299f064954017f08de8b0154ed9a5614546667e392b66d2c4d24eedab650
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การดำเนินการโดยผู้ใช้ล่าสุด

มุมมองการดำเนินการโดยผู้ใช้ล่าสุดแสดงให้คุณเห็นว่าผู้ใช้ที่เข้าสู่ระบบคนใดมีการใช้งานในช่วงTableau Server 24 ชั่วโมงที่ผ่านมา สิ่งนี้มีประโยชน์หากคุณต้องการดำเนินการบำรุงรักษาบางอย่าง และต้องการทราบว่าจะส่งผลต่อผู้ใช้กี่ราย และผู้ใช้รายใด และพวกเขากำลังทำอะไรบน Tableau Server

มุมมองผู้ใช้ที่ ใช้งานอยู่ ใช้งานล่าสุด และผู้ใช้ที่ไม่ได้ใช้งานซึ่งเข้าสู่ระบบอยู่Tableau Server สำหรับมุมมองนี้ ผู้ใช้ที่ใช้งานอยู่คือผู้ที่ดำเนินการในช่วง 5 นาทีที่ผ่านมา ผู้ใช้ที่ใช้งานอยู่ล่าสุดคือผู้ที่ดำเนินการครั้งล่าสุดภายใน 30 นาที และผู้ใช้ที่ไม่ได้ใช้งานคือผู้ที่ดำเนินการล่าสุดเมื่อ 30 นาทีที่แล้ว การดำเนินการแสดงในส่วนล่างของมุมมอง

![ตารางที่มีสองส่วน ส่วนแรกประกอบด้วยรายชื่อผู้ใช้ ชื่อไซต์ที่เชื่อมโยง และเวลาของกิจกรรมครั้งล่าสุด ส่วนที่สองแสดงแผนภาพการกระจายสำหรับการดำเนินการของผู้ใช้เมื่อเวลาผ่านไป](/tableau/current/th-th/server-linux/th-th/Img/adminview_recentuser.png)

เลือกผู้ใช้เพื่อดูเฉพาะการดำเนินการที่ผู้ใช้รายนั้นดำเนินการเมื่อเร็วๆ นี้ วางเมาส์เหนือการดำเนินการเพื่อดูรายละเอียดของการดำเนินการ

![เคล็ดลับเครื่องมือแสดงประเภทของการดำเนินการที่ผู้ใช้ดำเนินการครั้งล่าสุดและเมื่อการดำเนินการเกิดขึ้น](/tableau/current/th-th/server-linux/th-th/Img/adminview_user_recent01.png)