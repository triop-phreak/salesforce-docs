---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54cc1dc6a84fc7a17e687b14ef917f27ee2748f24ed38e764db7dde6b18322c2
title: ตรวจกิจกรรมของไซต์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b38319d6a972a739d32a9a3bdee1d2c1f3b7f75315db2d86b0a17f23fa8e7d0
description: Monitor site activity with administrative views and Admin Insights.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตรวจกิจกรรมของไซต์

ตรวจสอบการใช้งานไซต์และกิจกรรมด้วยมุมมองและแหล่งข้อมูลสําหรับการดูแลระบบที่สร้างไว้ล่วงหน้าเหล่านี้

- **มุมมองผู้ดูแลระบบ:** ชุดแดชบอร์ดแบบฝังที่คุณสามารถเข้าถึงได้จากหน้าสถานะ โดยจะแสดงข้อมูลเกือบจะเรียลไทม์เกี่ยวกับสิ่งที่เกิดขึ้นบนไซต์ของคุณ คุณสามารถใช้เพื่อดูกิจกรรมของไซต์ได้ แต่คุณไม่สามารถเปลี่ยนแปลงหรือสมัครรับข้อมูลได้

- **ข้อมูลเชิงลึกของผู้ดูแล:** แหล่งข้อมูลและเวิร์กบุ๊กเริ่มต้นที่เผยแพร่ในโปรเจกต์ข้อมูลเชิงลึกของผู้ดูแลบนไซต์ของคุณ ข้อมูลจะอัปเดตทุกวันและสามารถใช้สร้างแดชบอร์ดผู้ดูแลแบบกําหนดเองสําหรับองค์กรของคุณได้

หากต้องการตรวจสอบข้อมูลของคุณเพื่อความปลอดภัยหรือการวิเคราะห์ที่กําหนดเอง ให้รับบันทึกเหตุการณ์ของกลุ่มผู้ใช้และไซต์โดยใช้ฟีเจอร์เพิ่มเติมเหล่านี้

- **Tableau Cloud Manager (TCM) REST API:** เมธอดข้อมูลแพลตฟอร์มจะได้รับบันทึกเหตุการณ์ของกลุ่มผู้ใช้และไซต์ ผู้ใช้ที่มีบทบาทผู้ดูแลระบบคลาวด์สามารถเข้าถึงเหตุการณ์เหล่านี้ได้โดยใช้ไคลเอ็นต์ใดๆ ที่สามารถเรียกใช้ API ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลอ้างอิงเกี่ยวกับ TCM REST API ใน[ข้อมูลบนแพลตฟอร์ม](https://help.tableau.com/current/api/cloud-manager/th-th/docs/platform_data.html)
- **บันทึกกิจกรรม:** บันทึกกิจกรรมจะส่งบันทึกเหตุการณ์ของไซต์ไปยังบักเก็ต Amazon Simple Storage Service (S3) เพื่อทําการวิเคราะห์ หากต้องการใช้บันทึกกิจกรรม คุณต้องมีบัญชี Amazon Web Services (AWS), บัคเก็ต Amazon S3 เพื่อรับข้อมูล และคีย์ AWS Key Management Service (KMS) หากต้องการข้อมูลเพิ่มเติม โปรดดู [บันทึกกิจกรรม](https://help.tableau.com/v0.0/online/th-th/activity_log_overview.htm)

## บทความอื่นๆ ในส่วนนี้