---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91eccf728f7ca0a8ec2ec927ba1df7b8eb471c54548e73d3c715c8830f44eebb
title: กำหนดค่า SAML สำหรับคอมโพเนนต์เว็บของ Tableau Viz Lightning
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/saml_config_TOL_LWC.md
canonical_url: https://help.tableau.com/current/online/th-th/saml_config_TOL_LWC.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba2348350a8fa4abb8d0fddc7cc3325032a838cfd8a5312ca97734bffd543c5f
description: Configure SAML for the Tableau Viz Lightning Web Component on Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า SAML สำหรับคอมโพเนนต์เว็บของ Tableau Viz Lightning

Tableau ให้บริการคอมโพเนนต์เว็บแบบ Lightning (LWC) สำหรับฝังการแสดงผลของ Tableau ในหน้า Salesforce Lightning

หัวข้อนี้อธิบายวิธีการเปิดใช้งานประสบการณ์ SSO สำหรับการแสดงผลของ Tableau แบบฝังในหน้า Salesforce Lightning SSO สำหรับกรณี LWC การแสดงผลของ Tableau ต้องใช้การกำหนดค่า SAML SAML IdP ที่ใช้สำหรับการรับรองสิทธิ์ Tableau ต้องเป็น Salesforce IdP หรือ IdP เดียวกันกับที่ใช้ในอินสแตนซ์ของ Salesforce ของคุณ

ในกรณีนี้ ผู้ดูแลระบบ Salesforce สามารถลาก LWC การแสดงผลของ Tableau แล้ววางลงในหน้า Lightning เพื่อฝังการแสดงผลได้ มุมมองใดๆ ที่มีให้ใช้งานบน Tableau Cloud สามารถแสดงในแดชบอร์ดได้โดยป้อน URL แบบฝังลงในมุมมอง

เมื่อกำหนดค่าการลงชื่อเพียงครั้งเดียว (SSO) สำหรับ LWC การแสดงผลของ Tableau บน Tableau Cloud ประสบการณ์ของผู้ใช้จะราบรื่น หลังจากผู้ใช้เข้าสู่ระบบ Salesforce มุมมอง Tableau แบบฝังจะทำงานได้โดยไม่ต้องตรวจสอบสิทธิ์เพิ่มเติมใน Tableau Cloud

เมื่อไม่ได้กำหนดค่า SSO ผู้ใช้จะต้องตรวจสอบสิทธิ์อีกครั้งกับ Tableau Cloud เพื่อดูการแสดงผลแบบฝังจาก Tableau Cloud

**หมายเหตุ**: ผู้ใช้ที่กำหนดค่าด้วย[การตรวจสอบสิทธิ์ Salesforce](https://help.tableau.com/current/online/th-th/security_auth_sfdc.htm) จะต้องตรวจสอบสิทธิ์อีกครั้งกับ Tableau Cloud เพื่อดูการแสดงผลแบบฝังใน Tableau Cloud

## ข้อกำหนด

- SAML IdP ที่ใช้สำหรับการตรวจสอบสิทธิ์ Tableau ต้องเป็น Salesforce IdP หรือ IdP เดียวกันกับที่ใช้สำหรับอินสแตนซ์ Salesforce
- ต้องกำหนดค่า SAML บน Tableau Cloud โปรดดู [เปิดใช้งานการตรวจสอบสิทธิ์ SAML ในไซต์หรือ TCM](https://help.tableau.com/current/online/th-th/saml_config_site.htm)
- ต้องกำหนดค่า SAML สำหรับ Salesforce
- ติดตั้ง Tableau Viz Lightning Web Component โปรดดู[ฝังมุมมอง Tableau ลงใน Salesforce](https://help.tableau.com/current/pro/desktop/th-th/embed_ex_lwc.htm)

## การกำหนดค่ากระบวนการทำงานของการตรวจสอบสิทธิ์

คุณอาจจำเป็นต้องกำหนดค่าเพิ่มเติมเพื่อปรับประสบการณ์การลงเข้าสู่ระบบให้เหมาะสมสำหรับผู้ใช้ที่เข้าถึง Lightning ด้วยมุมมอง Tableau แบบฝัง

ประสบการณ์ผู้ใช้การตรวจสอบสิทธิ์ที่ราบรื่นเป็นสิ่งที่มีความสำคัญ ดังนั้นคุณจำเป็นต้องดำเนินการกำหนดค่าเพิ่มเติมบางอย่าง ในบริบทคำว่า “ราบรื่น” หมายความว่าผู้ใช้ที่เข้าถึงหน้า Salesforce Lightning ที่เปิดใช้งาน Tableau Viz LWC SSO จะไม่จำเป็นต้องดำเนินการใดๆ เพื่อดูมุมมอง Tableau ที่ฝังไว้ ในสถานการณ์ที่มีความราบรื่นนี้ หากผู้ใช้ได้ลงชื่อเข้าใช้ Salesforce แล้ว หลังจากนั้นมุมมอง Tableau ที่ฝังไว้จะปรากฏขึ้นโดยที่ผู้ใช้ไม่ต้องดำเนินการใดๆ เพิ่มเติมอีก สถานการณ์นี้เปิดใช้งานโดย_การตรวจสอบสิทธิ์แบบอินเฟรม_

หากต้องการประสบการณ์ผู้ใช้ที่ราบรื่น คุณจะต้องเปิดใช้งานการตรวจสอบสิทธิ์แบบอินเฟรมบนTableau Cloud และที่ IdP ของคุณ รายละเอียดด้านล่างจะอธิบายถึงวิธีในการตรวจสอบสิทธิ์แบบอินเฟรม

ในทางกลับกัน จะมีบางสถานการณ์ที่ผู้ใช้โต้ตอบกับหน้า Lightning ซึ่งผู้ใช้จำเป็นจะต้องคลิกปุ่ม “เข้าสู่ระบบ” เพื่อดูมุมมอง Tableau ที่ฝังไว้ สถานการณ์ที่ผู้ใช้ต้องดำเนินการอื่นเพื่อดูมุมมอง Tableau ที่ฝังไว้นี้เรียกว่าการตรวจสอบสิทธิ์แบบป๊อปอัป

![ป๊อปอัปการเข้าสู่ระบบ Tableau Online](/tableau/current/th-th/online/th-th/Img/lwc-pop-up.png)

การตรวจสอบสิทธิ์แบบป๊อปอัปจะเป็นประสบการณ์ผู้ใช้ตามค่าเริ่มต้นหากคุณไม่ได้เปิดใช้งานการตรวจสอบสิทธิ์แบบอินเฟรม

## เปิดใช้การตรวจสอบสิทธิ์ในเฟรมบน Tableau Cloud

ก่อนที่จะเปิดใช้การตรวจสอบสิทธิ์ในเฟรมบน Tableau Cloud คุณต้องกำหนดค่าและเปิดใช้ SAML ไว้แล้ว

1. เข้าสู่ระบบไซต์ Tableau Cloud ของคุณในฐานะผู้ดูแลไซต์ แล้วเลือกการตั้งค่า > การตรวจสอบสิทธิ์
2. บนแท็บ**การตรวจสอบสิทธิ์** คลิกปุ่มการกำหนดค่าใหม่ เลือก SAML จากรายการดรอปดาวน์การตรวจสอบสิทธิ์ จากนั้นป้อนชื่อสำหรับการกำหนดค่า
3. ไปที่ **4\. เลือกค่าเริ่มต้นสำหรับมุมมองแบบฝัง (ไม่บังคับ)** และเลือกปุ่มตัวเลือก**ตรวจสอบสิทธิ์โดยใช้เฟรมอินไลน์ (iFrame)**

![เลือกค่าเริ่มต้นสำหรับการตั้งค่ามุมมองแบบฝังพร้อมตัวเลือกในการตรวจสอบสิทธิ์โดยใช้เฟรมอินไลน์ที่เลือกไว้](/tableau/current/th-th/online/th-th/Img/lwc-embedd-tol.png)

**ข้อควรระวัง:** การฝังเฟรมในบรรทัดอาจมีความเสี่ยงต่อการโจมตีแบบหลอกให้คลิก _การหลอกให้คลิก_ เป็นประเภทของการโจมตีหน้าเว็บอย่างหนึ่งที่ผู้โจมตีพยายามหลอกล่อให้ผู้ใช้คลิกหรือป้อนเนื้อหาโดยแสดงหน้าเพื่อโจมตีในเลเยอร์แบบโปร่งใสบนหน้าที่ไม่เกี่ยวข้อง ในบริบทของ Tableau Cloud ผู้โจมตีอาจพยายามใช้การโจมตีแบบหลอกให้คลิกเพื่อดักจับข้อมูลเข้าสู่ระบบของผู้ใช้หรือเพื่อให้ผู้ใช้ที่ผ่านการตรวจสอบสิทธิ์เปลี่ยนการตั้งค่า หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการโจมตีแบบหลอกให้คลิก โปรดดู[การหลอกให้คลิก](https://www.owasp.org/index.php/Clickjacking)บนเว็บไซต์ Open Web Application Security Project

## เปิดใช้งานการตรวจสอบสิทธิ์ในเฟรมด้วย SAML IdP ของคุณ

ตามที่อธิบายไว้ข้างต้น ประสบการณ์ผู้ใช้การตรวจสอบสิทธิ์ที่ราบรื่นกับ Salesforce Mobile จำเป็นต้องมีการรองรับ IdP สำหรับการตรวจสอบสิทธิ์ในเฟรม ฟังก์ชันนี้อาจเรียกอีกอย่างว่า “การฝัง iframe” หรือ “การป้องกันเฟรม” ที่ IdP

### โดเมนรายการที่อนุญาตของ Salesforce

ในบางกรณี IdP จะอนุญาตเฉพาะการเปิดใช้งานการตรวจสอบสิทธิ์ในเฟรมตามโดเมนเท่านั้น ในกรณีดังกล่าว ให้ตั้งค่าโดเมนตัวแทนของ Salesforce ดังต่อไปนี้เมื่อคุณเปิดใช้งานการตรวจสอบสิทธิ์ในเฟรม

`*.force`

`*.visualforce`

### Salesforce IdP

Salesforce IdP รองรับการตรวจสอบสิทธิ์ในเฟรมโดยค่าเริ่มต้น คุณไม่จำเป็นต้องเปิดใช้งานหรือกำหนดค่าการตรวจสอบสิทธิ์ในเฟรมในการกำหนดค่า Salesforce อย่างไรก็ตาม คุณต้องกำหนดค่า Tableau Cloud สำหรับการตรวจสอบสิทธิ์ในเฟรมตามที่อธิบายไว้ข้างต้น

### IdP ของ Okta

ดู_ฝัง Okta ใน iframe_ ในหัวข้อศูนย์ช่วยเหลือ Okta [ตัวเลือกการปรับแต่งทั่วไป](https://help.okta.com/th/prod/Content/Topics/Settings/settings-customization-general.htm)

### Ping IdP

ดูหัวข้อการสนับสนุน Ping [วิธีปิดการใช้งานส่วนหัว “X-Frame-Options=SAMEORIGIN” ใน PingFederate](https://support.pingidentity.com/s/article/How-to-Disable-the-X-Frame-Options-SAMEORIGIN-Header-in-PingFederate)

### OneLogin IdP

ดู_การป้องกันเฟรม_ในบทความฐานความรู้ OneLogin [การตั้งค่าบัญชีสำหรับเจ้าของบัญชี](https://onelogin.service-now.com/kb_view_customer.do?sysparm_article=KB0010304#:~:text=Framing%20protection%20allows%20granular%20customization,a%20user%20agent%20can%20access)

### ADFS และ EntraID IdP

Microsoft ได้บล็อกการตรวจสอบสิทธิ์ในเฟรมทั้งหมดและไม่สามารถเปิดใช้งานได้ Microsoft รองรับเฉพาะการตรวจสอบสิทธิ์แบบป๊อปอัปในหน้าต่างที่สองแทน ด้วยเหตุนี้ บางเบราว์เซอร์จึงสามารถบล็อกพฤติกรรมป๊อปอัปได้ ซึ่งจะทำให้ผู้ใช้ต้องยอมรับป๊อปอัปสำหรับไซต์`force.com`และ`visualforce.com`

## Salesforce Mobile App

หากผู้ใช้ของคุณโต้ตอบกับ Lightning บน Salesforce Mobile App เป็นหลัก คุณควรตระหนักถึงสถานการณ์ต่อไปนี้

- Salesforce Mobile App ต้องการให้คุณกำหนดค่า SSO/SAML เพื่อดู Tableau แบบฝัง
- Salesforce Mobile App ต้องการการตรวจสอบสิทธิ์ในเฟรม การตรวจสอบสิทธิ์แบบป๊อปอัปไม่ทำงาน ผู้ใช้บน Salesforce Mobile App จะเห็นปุ่มเข้าสู่ระบบ Tableau แต่จะไม่สามารถเข้าสู่ระบบ Tableau ได้
- Mobile App จะไม่ทำงานบน ADFS และ Azure AD IdP
- ผู้ใช้ที่มีอุปกรณ์ Android จะต้องเข้าสู่ระบบเพื่อดูการแสดงเป็นภาพของ Tableau แบบฝังในครั้งแรก จากนั้น SSO จะทำงานตามที่คาดไว้