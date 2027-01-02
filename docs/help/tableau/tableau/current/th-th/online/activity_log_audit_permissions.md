---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06b948c9779b1221dc7637a2514146b985839ba22fc01b69cdb9144218b4b835
title: การตรวจสอบสิทธิโดยใช้บันทึกกิจกรรม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/th-th/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ad81644f2272b0423e985b13a8ecbcecd9f826707bb35e31c2917e5fa380e3d
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตรวจสอบสิทธิโดยใช้บันทึกกิจกรรม

การตรวจสอบสิทธิ์ช่วยให้ผู้ดูแลระบบสามารถตรวจสอบว่าผู้ใช้รายใดได้แก้ไขการควบคุมการเข้าถึงเนื้อหา Tableau มีสองวิธีในการปรับเปลี่ยนการควบคุมการเข้าถึง: การเปลี่ยนแปลงที่_ชัดเจน_ (โดยการเปลี่ยนความสามารถในการอนุญาตในโปรเจกต์หรือรายการเนื้อหา) และการเปลี่ยนแปลงที่_มีผลบังคับใช้_ (โดยการเปลี่ยนบทบาทของไซต์ผู้ใช้ การเป็นสมาชิกกลุ่ม การย้ายเนื้อหา และอื่นๆ) การเปลี่ยนแปลงทั้งหมดเหล่านี้จะได้รับการบันทึก ดังนั้นผู้ดูแลระบบสามารถรับรองความปลอดภัยและการควบคุมการเข้าถึงได้

หากต้องการข้อมูลเพิ่มเติมว่ากฎของสิทธิ์ได้รับการประเมินอย่างไร โปรดดู[สิทธิ์ที่มีผล](https://help.tableau.com/current/online/th-th/permission_effective.htm)

## รูปแบบของบันทึก

ทุกการดำเนินการที่แก้ไขสิทธิ์การเข้าถึงเนื้อหาของผู้ใช้หรือกลุ่มจะได้รับรายการบันทึก รายการบันทึกแต่ละรายการจะอยู่ในรูปแบบ JSON และมีคีย์พิเศษที่บ่งชี้ถึงส่วนต่างๆ ของข้อมูล รายการบันทึกมีสองส่วน:

- ข้อมูลเมตา: มีข้อมูลที่บ่งบอกว่าการดำเนินการเกิดขึ้นเมื่อไรและที่ใด รวมถึงผู้ใช้คนไหนที่ดำเนินการ
- การดำเนินการ: มีข้อมูลว่าเนื้อหาใดที่มีสิทธิที่เปลี่ยนแปลงไป ความสามารถที่เปลี่ยนแปลงไป และความสามารถถูกเปลี่ยนแปลงเป็นอะไร

**หมายเหตุ:** การเปลี่ยนแปลงระเบียนบันทึกกิจกรรมที่ทำผ่าน Permissions Dialog UI และ REST API หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับเมธอด API โปรดดู[เมธอดสิทธิ์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_permissions.htm)

รายการบันทึกกิจกรรมไม่ได้จัดรูปแบบ และคีย์ไม่ได้เรียงตามลำดับเฉพาะใดๆ ในบันทึก เมื่อตรวจสอบสิทธิ์ คุณสามารถรวมข้อมูลบันทึกกิจกรรมกับแหล่งข้อมูลอื่นได้ เช่น [ข้อมูลเชิงลึกของผู้ดูแลระบบ](https://help.tableau.com/current/online/th-th/adminview_insights.htm) เพื่อเชื่อมโยง ID กับชื่อและทำให้ตีความเหตุการณ์ได้ง่ายขึ้น

### ตัวอย่าง

ต่อไปนี้เป็นตัวอย่างรายการบันทึกที่แสดงกลุ่มที่ได้รับอนุญาตให้เชื่อมต่อกับแหล่งข้อมูล

{  
	"actorUserId": 39872,  
	"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
	"authorizableType": "DATASOURCE",  
	"capabilityId": 32,  
	"capabilityValue": "connect",  
	"contentId": 2099835,  
	"contentName": "Superstore ExtractNeal3",  
	"eventTime": "2023-01-31T22:44:23.650058Z",  
	"granteeId": 22,  
	"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
	"granteeType": "Group",  
	"granteeValue": "GROUP\_ALLOW",  
	"initiatingUserId": 39872,  
	"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
	"isError": false,  
	"eventCategory": "security",  
	"eventType": "set\_permissions",  
	"eventVersion": "1.0",  
	"permissionType": "explicit",  
	"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

รายการบันทึกจะรวบรวมข้อมูลที่จำเป็นเกี่ยวกับเหตุการณ์ รวมถึง:

- `eventType` แสดงเหตุการณ์สิทธิ์ที่ตั้งไว้ที่เกิดขึ้น
- `permissionType` แสดงการเปลี่ยนแปลงสิทธิ์อย่างชัดเจน
- `contentId` แสดง ID ของเนื้อหาที่แก้ไข
- `authorizableType` แสดงประเภทเนื้อหา ในกรณีนี้คือแหล่งข้อมูล
- `capabilityValue` แสดงความสามารถที่เปลี่ยนไป
- `granteeId` แสดงผู้รับที่ได้รับผลกระทบ
- `actorUserId` แสดง ID ของผู้ใช้ที่ทำการเปลี่ยนแปลง
- `eventTime` แสดงวันที่และเวลาของการเปลี่ยนแปลง

## เหตุการณ์

รายการบันทึกประกอบด้วยเหตุการณ์หลายประเภทสำหรับการเปลี่ยนแปลงสิทธิ์ เช่น `content_owner_change` เมื่อมีการเปลี่ยนแปลงเจ้าของเนื้อหาหรือ `set_permissions` เมื่อมีการสร้างหรืออัปเดตกฎของสิทธิ์ การดำเนินการที่แตกต่างกันทำให้เกิดเหตุการณ์ที่แตกต่างกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับประเภทเหตุการณ์ แอตทริบิวต์ และเวลาบันทึกเหตุการณ์ โปรดดู[การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_schema.htm)