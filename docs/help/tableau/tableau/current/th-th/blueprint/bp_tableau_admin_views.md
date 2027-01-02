---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c9bbed92a769fb407b571a2b094e74c2b26916913957a12340ced32c49a8f6c
title: มุมมองการวัดผลของผู้ดูแลระบบ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a454bbf134ae688424ad5afa6911552dd81fc1f2568bd2c7c47e47508530c133
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# มุมมองการวัดผลของผู้ดูแลระบบ

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

ข้อมูลจากที่เก็บข้อมูล Tableau Server หรือข้อมูลเชิงลึกของผู้ดูแล Tableau Cloud จะถูกวิเคราะห์โดยใช้มุมมองเริ่มต้นของผู้ดูแลระบบและมุมมองที่กำหนดเองของผู้ดูแลระบบ มุมมองของผู้ดูแลระบบเป็นแดชบอร์ดที่มีอยู่ใน Tableau Server หรือ Tableau Cloud จะช่วยให้คุณเข้าใจวิธีที่ผู้ใช้ปฏิสัมพันธ์กับเนื้อหา ผู้ดูแลไซต์มีสิทธิ์เข้าถึง[มุมมองเริ่มต้นของผู้ดูแลระบบ](https://help.tableau.com/current/server/th-th/adminview.htm) คุณสามารถไปยังมุมมองของผู้ดูแลระบบบนเซิร์ฟเวอร์หรือหน้าสถานะไซต์ตามที่แสดงด้านล่าง

<table style="width: 100%;"><tbody><tr><td>สถานะเซิร์ฟเวอร์</td><td>สถานะไซต์</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/th-th/Img/nav_status_multi_site_serveradmin.png" alt="เมนูที่มีตัวเลือกสำหรับหน้าแรก สำรวจ รายการโปรด ล่าสุด ผู้ใช้ กลุ่ม กำหนดการ ทาสก์ สถานะเซิร์ฟเวอร์ และการตั้งค่า"></td><td><img src="https://help.tableau.com/current/blueprint/th-th/Img/nav_status_multi_site_serveradmin01.png" alt="เมนูที่มีตัวเลือกสำหรับหน้าแรก สำรวจ รายการโปรด ล่าสุด ผู้ใช้ กลุ่ม กำหนดการ ทาสก์ สถานะเซิร์ฟเวอร์ และการตั้งค่า"></td></tr></tbody></table>

ด้านล่างนี้คือคำอธิบายโดยย่อเกี่ยวกับมุมมองเริ่มต้นของผู้ดูแลระบบไซต์ ผู้ดูแลไซต์ควรดูรายการเหล่านี้ทุกสัปดาห์เพื่อทำความเข้าใจพฤติกรรมของผู้ใช้

- ปริมาณการใช้มุมมอง — การใช้งานและผู้ใช้มุมมองที่เผยแพร่ เปรียบเทียบปริมาณการใช้งานกับขนาดกลุ่มเป้าหมายที่คาดหวัง ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_serveract.htm))
- ปริมาณการใช้งานแหล่งข้อมูล — การใช้งานและผู้ใช้แหล่งข้อมูลที่เผยแพร่ เปรียบเทียบปริมาณการใช้งานกับขนาดกลุ่มเป้าหมายที่คาดหวัง ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_datasources.htm))
- ปริมาณการใช้งาน Bridge ที่เชื่อมต่อกับแหล่งข้อมูล — ([Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview_bridge_datasources.htm))
- การดำเนินการโดยผู้ใช้ทั้งหมด — การดำเนินการของผู้ใช้ทั้งหมดเพื่อดูกิจกรรมของไซต์ ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_users_all.htm))
- การดำเนินการโดยผู้ใช้ที่เฉพาะเจาะจง — การดำเนินการของผู้ใช้ที่เฉพาะเจาะจง ซึ่งรวมถึงรายการที่ใช้งาน ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_user.htm))
- การดำเนินการโดยผู้ใช้ล่าสุด — การดำเนินการล่าสูดของผู้ใช้ ซึ่งรวมถึงเวลาที่มีการดำเนินการครั้งสุดท้ายและเวลาที่ไม่ได้ใช้งานคอมพิวเตอร์ ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_users_recent.htm))
- ทาสก์ที่ดำเนินการในพื้นหลังเกี่ยวกับงานแยกข้อมูล — รายละเอียดงานแยกข้อมูลที่ "เสร็จสิ้น", "รอดำเนินการ" และ "ล้มเหลว" พร้อมรายละเอียดทั้งหมดของสาเหตุที่ทำให้เกิดข้อผิดพลาด ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview_backgrnd.htm))
- การแยกข้อมูล Bridge — ([Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview_bridge_extract.htm))
- ทาสก์ที่ดำเนินการในพื้นหลังเกี่ยวกับงานที่ไม่ใช่การแยกข้อมูล — รายละเอียดทาสก์ที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูลที่ "เสร็จสิ้น", "รอดำเนินการ" และ "ล้มเหลว" พร้อมรายละเอียดทั้งหมดของสาเหตุที่ทำให้เกิดข้อผิดพลาด ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview_backgrnd_nonextract.htm))
- สถิติเวลาในการโหลด — ดูเวลาในการโหลดและประวัติประสิทธิภาพการทำงาน ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_stats_load_time.htm))
- สถิติสำหรับการใช้พื้นที่ว่าง — พื้นที่ว่างที่ใช้โดยเวิร์กบุ๊กและแหล่งข้อมูลที่เผยแพร่ ซึ่งรวมถึงการแยกข้อมูลและการเชื่อมต่อแบบเรียลไทม์ ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview_space.htm))
- เนื้อหาข้อมูลเก่า — ([Tableau Server](https://help.tableau.com/current/server/th-th/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/th-th/adminview-stale-content.htm))

มุมมองที่กำหนดเองของผู้ดูแลระบบมีประโยชน์สำหรับการวิเคราะห์ที่ละเอียดขึ้นเกี่ยวกับพฤติกรรมผู้ใช้และ KPI เฉพาะองค์กรที่ระบุ ผู้ดูแลระบบ Tableau Server จะแยกข้อมูลและเผยแพร่เวิร์กบุ๊กมุมมองเริ่มต้นของผู้ดูแลระบบและแหล่งข้อมูล เพื่อให้ผู้อื่นเข้าใจข้อมูล เนื้อหา และพฤติกรรมของผู้ใช้ได้ดีขึ้น

ผู้ใช้และหัวหน้าโปรเจกต์ที่จัดการเนื้อหา (แต่ไม่ได้เป็นผู้ดูแลระบบเต็มตัว) ควรสามารถดูและวัดผลการใช้งานได้ สำหรับผู้ดูแลไซต์และ Tableau Server ที่มีเวิร์กบุ๊กมุมมองเริ่มต้นของผู้ดูแลระบบเผยแพร่แล้ว สามารถตั้ง[การแจ้งเตือนตามข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/data_alerts.htm) เช่น เวลาการโหลดมุมมองนาน หรือเพื่อระบุว่าเวิร์กบุ๊กหรือแหล่งข้อมูลใดเกินขีดจำกัดขนาดที่คาดไว้ ซึ่งหมายความว่า หากคุณกำหนดมาตรฐานว่าควรมีขนาดการแยกที่น้อยกว่า 1 GB แล้ว ระบบก็จะแจ้งเตือนเมื่อมีขนาด 1 GB หรือที่ใหญ่กว่าในมุมมองสถิติการใช้พื้นที่ว่าง นอกจากนี้ สามารถดาวน์โหลดแหล่งข้อมูลที่สนับสนุนโดยชุมชนที่เรียกว่า [ข้อมูลเชิงลึก Tableau Server](https://github.com/tableau/community-tableau-server-insights) ได้จาก GitHub

แหล่งข้อมูลเชิงลึก Tableau Server แสดงอยู่ที่ด้านล่างนี้

- ทาสก์ที่ดำเนินการในแบ็กกราวเดอร์ TS — หลักๆ แล้วจะใช้สำหรับวิเคราะห์งาน "รีเฟรชการแยกข้อมูล" และ "การสมัครรับข้อมูล" ที่ทำงานอยู่ในกระบวนการของแบ็กกราวเดอร์
- เนื้อหา TS — ข้อมูลสรุประดับสูงสำหรับแต่ละมุมมอง เวิร์กบุ๊ก และแหล่งข้อมูลที่เผยแพร่บน Tableau Server
- การเชื่อมต่อข้อมูล TS — ทำแผนผังทั้งเวิร์กบุ๊กและแหล่งข้อมูลที่เผยแพร่ไปยังการเชื่อมต่อข้อมูลพื้นฐาน มีประโยชน์สำหรับการตอบคำถามว่าเวิร์กบุ๊กเชื่อมต่อกับแหล่งข้อมูลใด และจากนั้นเชื่อมต่อกับฐานข้อมูลใด
- เหตุการณ์ TS — แหล่งข้อมูลการตรวจสอบหลักที่แสดงเหตุการณ์ที่เกิดขึ้นบน Tableau Server อย่างการลงชื่อเข้าสู่ระบบของผู้ใช้ การเข้าถึงมุมมองต่างๆ การเผยแพร่เนื้อหา เป็นต้น
- ผู้ใช้ TS — ข้อมูลรวบรวมเกี่ยวกับกิจกรรมผู้ใช้
- คำขอเว็บ TS — คำขอที่ส่งผ่านส่วนประกอบเว็บเซิร์ฟเวอร์ของ Tableau Server มีประโยชน์สำหรับการทำความเข้าใจปฏิสัมพันธ์ที่ผู้ใช้มีกับ Viz และการติดตามประสิทธิภาพ

ผู้ดูแลไซต์ของ Tableau Cloud จะสร้างโปรเจกต์และแหล่งข้อมูลในข้อมูลเชิงลึกของผู้ดูแล ในตอนแรกเริ่ม โปรเจกต์นี้และเนื้อหาจะแสดงให้ผู้ดูแลไซต์เห็นเท่านั้น ผู้ดูแลไซต์ของ Tableau Cloud ควรพิจารณาว่าจะให้ใครได้รับประโยชน์จากข้อมูลนี้และให้สิทธิ์เข้าถึง แหล่งข้อมูลเชิงลึกของผู้ดูแล Tableau Cloud แสดงอยู่ที่ด้านล่างนี้

- เหตุการณ์ TS — แหล่งข้อมูลการตรวจสอบหลักที่แสดงเหตุการณ์ อย่างการลงชื่อเข้าสู่ระบบของผู้ใช้ การเข้าถึงมุมมองต่างๆ การเผยแพร่เนื้อหา เป็นต้น
- ผู้ใช้ TS — ข้อมูลรวบรวมเกี่ยวกับกิจกรรมผู้ใช้