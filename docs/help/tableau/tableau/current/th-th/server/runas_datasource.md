---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ead24fb8f258d503c73dcd4394a85dfd2a62cfeec0dcae786799d0b68cf672ed
title: กำหนดค่าการตั้งค่าการเชื่อมต่อแหล่งข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/th-th/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 742012f863b6e24dd7f9d52e05b6fdf498755e0ef9a11d70b34bfc2eb405d04f
description: Configure data source connection settings for Windows-authenticated data.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าการตั้งค่าการเชื่อมต่อแหล่งข้อมูล

หากต้องการตรวจสอบสิทธิ์ผู้ใช้โดยอัตโนมัติเมื่อเวิร์กบุ๊กที่พวกเขาเข้าถึงเชื่อมต่อกับแหล่งข้อมูลแบบสดที่ได้รับการตรวจสอบสิทธิ์ของ Windows ให้กำหนดค่าการเชื่อมต่อข้อมูล Tableau ด้วยตัวเลือกใช้การตรวจสอบสิทธิ์ของ Windows ที่เลือกดังนี้

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">การตรวจสอบสิทธิ์ของ Windows</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">ชื่อผู้ใช้และรหัสผ่าน</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">ตรวจสอบสิทธิ์ด้วยบัญชีบริการ “เรียกใช้งานในฐานะผู้ใช้” ของเซิร์ฟเวอร์</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">ผู้ใช้ Tableau Server แต่ละรายจะได้รับข้อความแจ้งให้กรอกข้อมูลเข้าสู่ระบบฐานข้อมูล</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/th-th/Img/auth1.png" style="text-align: left;" alt="กล่องโต้ตอบที่มีฟิลด์ว่างสำหรับเข้าสู่ระบบ Microsoft SQL Server เพื่อใช้ในการรับรองความถูกต้อง"></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/th-th/Img/auth2.png" style="text-align: left;" alt="กล่องโต้ตอบพร้อมชื่อผู้ใช้และรหัสผ่านที่ถูกป้อนเพื่อเข้าสู่ระบบ Microsoft SQL Server เพื่อตรวจสอบสิทธิ์"></td></tr></tbody></table>

การทำความเข้าใจวิธีที่บัญชีบริการ “เรียกใช้งานในฐานะ” เข้าถึงข้อมูลในนามของผู้ใช้ในองค์กรเป็นสิ่งสำคัญ ในบางกรณี ผู้ใช้อาจเข้าถึงข้อมูลที่บัญชีผู้ใช้ของตนไม่ได้รับสิทธิ์อย่างชัดแจ้งได้โดยไม่ได้ตั้งใจ ก่อนอนุญาตให้ผู้ใช้เข้าถึงข้อมูลด้วยบัญชีบริการ “เรียกใช้งานในฐานะ” ให้ตรวจสอบ[การเข้าถึงข้อมูลด้วยบัญชีบริการ “เรียกใช้งานในฐานะ”](https://help.tableau.com/current/server/th-th/runas_access.htm)