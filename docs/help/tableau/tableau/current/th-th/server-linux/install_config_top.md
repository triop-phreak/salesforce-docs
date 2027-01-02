---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58ee98e007a87fb11d4d5f5ba38736e9a95b9ff42624ec9d213a8ceda3da9fab
title: ติดตั้งและกำหนดค่า Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e84f283a3e35ff00f6edd7ad90387be3700e478dbff3d3dd119f72c89dca5a5
description: Install and configure Tableau Server, including the initial node setup.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้งและกำหนดค่า Tableau Server

หัวข้อที่อ้างถึงด้านล่างของหน้านี้อธิบายขั้นตอนในการติดตั้งและกำหนดค่า Tableau Server หากคุณกำลังติดตั้งการปรับใช้ที่กระจายตัว (คลัสเตอร์) โปรดใช้ขั้นตอนในหัวข้อนี้เพื่อติดตั้งโหนดเริ่มต้น จากนั้นเพื่อการติดตั้งโหนด โปรดดู[การติดตั้ง Tableau Server แบบกระจายและมีความพร้อมใช้งานสูง](https://help.tableau.com/current/server-linux/th-th/distrib_ha.htm)

หลังจากคุณเรียกใช้การติดตั้ง คุณต้องดำเนินการตั้งค่าต่อโดยการเปิดใช้งานใบอนุญาต ลงทะเบียน Tableau Server และกำหนดค่าการตั้งค่าต่างๆ รวมถึงการตรวจสอบสิทธิ์

## วิธีการติดตั้งอื่น

มีวิธีอื่นที่คุณสามารถใช้ในการติดตั้ง Tableau Server

- หากคุณต้องการให้ขั้นตอนเริ่มต้นใช้งานด่วนติดตั้ง Tableau Server ในสภาพแวดล้อมที่ไม่ได้ใช้งานจริง โปรดดู[การเริ่มทำการติดตั้งอย่างรวดเร็ว](https://help.tableau.com/current/server-linux/th-th/jumpstart.htm)
- สำหรับขั้นตอนตั้งแต่ต้นจนจบที่อธิบายวิธีปรับใช้สถาปัตยกรรมอ้างอิงแบบสี่โหนดที่พร้อมใช้งานสำหรับองค์กรในศูนย์ข้อมูลแบบแบ่งระดับนั้น โปรดดู[คู่มือการปรับใช้ Tableau Server ในองค์กร](https://help.tableau.com/current/guides/enterprise-deployment/th-th/edg_intro.htm)
- หากคุณกำลังติดตั้ง Tableau Server ในสภาพแวดล้อมที่ไม่มีการเชื่อมต่อกับอินเทอร์เน็ต โปรดดู[ติดตั้ง Tableau Server ในสภาพแวดล้อมที่ปราศจากการเชื่อมต่อ (ตัดขาดจากระบบเครือข่าย)](https://help.tableau.com/current/server-linux/th-th/install_air_gapped.htm)
- คุณยังสามารถติดตั้ง Tableau Server บนแพลตฟอร์มคลาวด์ต่างๆ ได้ด้วย ดู [โฮสต์เซิร์ฟเวอร์ Tableau ด้วยตนเองในบริการคลาวด์สาธารณะ](https://help.tableau.com/current/server-linux/th-th/ts_tableau_server_cloud_overview.htm)

## กำลังตรวจสอบแผนการปรับใช้เซิร์ฟเวอร์ของคุณ

ก่อนที่คุณจะตกลงที่จะติดตั้งการปรับใช้ Tableau Server ใหม่ในองค์กรของคุณ โปรดอย่าลืมประเมินตัวเลือกของคุณอย่างรอบคอบ สำหรับองค์กรส่วนใหญ่ Tableau Cloud จะมอบโซลูชันการวิเคราะห์ที่น่าเชื่อถือ มีประสิทธิภาพ และคุ้มค่ากว่าเมื่อเปรียบเทียบกับ Tableau Server ที่โฮสต์ด้วยตัวเอง หากต้องการข้อมูลเกี่ยวกับอายุการใช้งานของ Tableau Cloud สำหรับองค์กรของคุณ โปรดตรวจสอบโพสต์ในบล็อก[ฉันควรย้ายการวิเคราะห์ของฉันไปยังระบบคลาวด์หรือไม่](https://www.tableau.com/th-th/blog/should-i-move-my-analytics-cloud)

ใช้งาน Tableau Server อยู่แล้วและต้องการย้ายไปยัง Tableau Cloud หรือไม่ ดู[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)

## ก่อนที่คุณจะเริ่มต้น

หากต้องการติดดั้ง Tableau Server คุณต้องมีคอมพิวเตอร์ที่ตรงตามความต้องการด้านฮาร์ดแวร์ คุณจะได้รับข้อความแสดงข้อมูลหากคอมพิวเตอร์ของคุณตรงตามความต้องการขั้นต่ำ แต่ไม่ตรงตามความต้องการขั้นต่ำที่แนะนำ ในกรณีนี้ ฮาร์ดแวร์คอมพิวเตอร์ของคุณสามารถจัดการการติดตั้งการทดลองใช้ของ Tableau ได้ แต่จะไม่เพียงพอสำหรับสภาพแวดล้อมที่ใช้งานจริง หากต้องการข้อมูลเพิ่มเติม โปรดดู [ก่อนที่คุณจะติตตั้ง...](https://help.tableau.com/current/server-linux/th-th/requ.htm)

## ขั้นตอนการติดตั้ง

ขั้นตอนต่อไปนี้อธิบายวิธีติดตั้ง Tableau Server บนคอมพิวเตอร์เครื่องเดียว ใช้ขั้นตอนเพื่อติดตั้ง Tableau Server ในการปรับใช้เซิร์ฟเวอร์เดียว ใช้ขั้นตอนเพื่อติดตั้งโหนดเริ่มต้นในการปรับใช้ Tableau Server แบบหลายโหนด ทำตามขั้นตอนตามลำดับ

1. [ติดตั้งและเริ่มต้น TSM](https://help.tableau.com/current/server-linux/th-th/setup.htm)
2. [เปิดใช้งานและลงทะเบียน Tableau Server](https://help.tableau.com/current/server-linux/th-th/activate.htm)
3. [กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/config_general.htm)
4. [เพิ่มบัญชีผู้ดุแลระบบ](https://help.tableau.com/current/server-linux/th-th/startup.htm)
5. [ตรวจสอบความถูกต้องของการติดตั้ง](https://help.tableau.com/current/server-linux/th-th/validate_install_linux.htm)

## บทความอื่นๆ ในส่วนนี้