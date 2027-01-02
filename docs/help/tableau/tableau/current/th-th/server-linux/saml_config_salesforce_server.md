---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 429aa938ddfe7f04d593142cbab547f7e181569f5420c0e4dc58cbc8e1bf4d0c
title: กำหนดค่า SAML ด้วย Salesforce IdP บน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f3db53a960e5b0ff4c1dbff41cb1c6317e93f35c8c1877f192fa834d9e49720
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า SAML ด้วย Salesforce IdP บน Tableau Server

หัวข้อนี้จะแสดงขั้นตอนแผนงานที่อธิบายวิธีกำหนดค่า SAML บน Tableau Server ด้วย Salesforce IdP

หัวข้อนี้ยังอธิบายวิธีเปิดใช้งาน Lightning Web Component (LWC) ด้วย โดย LWC จะช่วยให้ผู้ดูแลระบบ Salesforce ฝังการแสดงเป็นภาพของ Tableau ภายในหน้า Lightning เมื่อกำหนดค่า SSO สำหรับ LWC การแสดงเป็นภาพของ Tableau บน Tableau Server ประสบการณ์ผู้ใช้จะราบรื่น โดยหลังจากที่ผู้ใช้เข้าสู่ระบบ Salesforce แล้ว มุมมอง Tableau แบบฝังจะทำงานโดยไม่ต้องตรวจสอบสิทธิ์เพิ่มเติมกับ Tableau Server

## เปิดใช้ Salesforce ในฐานะผู้ให้บริการข้อมูลประจำตัว SAML

หากคุณยังไม่ได้กำหนดค่า Salesforce เป็น IdP ให้ทำตามขั้นตอน[เปิดใช้ Salesforce เป็นผู้ให้บริการข้อมูลประจำตัว SAML](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) บนเว็บไซต์ความช่วยเหลือเกี่ยวกับ Salesforce

ในระหว่างขั้นตอนการเปิดใช้ Salesforce เป็น SAML IdP คุณจะระบุใบรับรองหรือ Salesforce จะสร้างใบรับรองที่ได้รับการรับรองด้วยตนเองสำหรับใช้กับ SAML ก็ได้ ดาวน์โหลดใบรับรองนี้ (ไฟล์ .crt) และไฟล์ข้อมูลเมตาของผู้ให้บริการที่เกี่ยวข้อง (.xml) โดยคุณจะต้องมีเนื้อหาเหล่านี้ในขั้นตอนถัดไป

## กำหนดค่า SAML บน Tableau Server

ทำตามขั้นตอนใน[กำหนดค่า SAML ทั่วทั้งเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/config_saml.htm)โดยใช้ใบรับรองและไฟล์ข้อมูลเมตาที่ดาวน์โหลดไว้ในขั้นตอนก่อนหน้า

คุณจะสร้าง ID เอนทิตี SAML และ URL การเข้าสู่ระบบ สำหรับ Tableau Server ซึ่งเป็นส่วนหนึ่งของขั้นตอนการกำหนดค่า โดยคุณจะต้องมีเนื้อหาเหล่านี้ในขั้นตอนถัดไป

(ไม่บังคับ) หลังจากที่กำหนดค่า SAML แบบทั่วทั้งเซิร์ฟเวอร์แล้ว คุณสามารถกำหนดค่า SAML เฉพาะเว็บไซต์บน Tableau Server ได้ โปรดดู[กำหนดค่า SAML ที่เฉพาะเจาะจงสำหรับไซต์](https://help.tableau.com/current/server-linux/th-th/saml_site_specific.htm)

## เพิ่ม Tableau Server เป็นแอปไคลเอ็นต์ภายนอกหรือแอปที่เชื่อมต่อใน Salesforce

หากต้องการเปิดใช้งานการผสานรวม Tableau กับ Salesforce คุณก่อนอื่นคุณจะต้องกำหนดค่าการผสานรวมแอปพลิเคชันใน Salesforce เราขอแนะนำอย่างยิ่งให้ใช้แอปไคลเอ็นต์ภายนอก หากพร้อมใช้งาน คุณสามารถใช้แอปที่เชื่อมต่อของ Salesforce ได้

### แอปไคลเอ็นต์ภายนอก (แนะนํา)

ทำตามขั้นตอนที่อธิบายไว้ในหัวข้อ[ผสานรวมผู้ให้บริการ SSO ของ SAML เป็นแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5)ในความช่วยเหลือของ Salesforce

### แอปที่เชื่อมต่อ (เลิกใช้งานแล้ว)

> [!WARNING]
> 
> **สำคัญ:** ตั้งแต่ Salesforce รุ่นฤดูใบไม้ผลิปี 26 เป็นต้นไป การสร้างแอปที่เชื่อมต่อจะถูกจํากัด คุณสามารถใช้แอปที่เชื่อมต่อที่มีอยู่ต่อไปได้ในระหว่างและหลังฤดูใบไม้ผลิ '26 แต่ขอแนะนําให้ใช้แอปไคลเอ็นต์ภายนอก หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลต่อไปนี้ในความช่วยเหลือของ Salesforce: [ไม่สามารถสร้างแอปที่เชื่อมต่อใหม่ได้อีกต่อไปในฤดูใบไม้ผลิปี '26](https://help.salesforce.com/s/articleView?id=005228017), [สร้างแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) และ[แอปที่เชื่อมต่อไปยังการย้ายแอปสำหรับไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

ทำตามขั้นตอนที่อธิบายไว้ในหัวข้อ[ผสานรวมผู้ให้บริการในฐานะแอปที่เชื่อมต่อกับ SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) ในความช่วยเหลือเกี่ยวกับ Salesforce

ในขั้นตอนนี้ คุณจะสร้างแอปใหม่ที่เชื่อมต่อ (Tableau Server) โดยรายละเอียดสำคัญบางส่วนมีดังนี้

- เลือก “เปิดใช้ SAML”
- ป้อน ID เอนทิตีและ URL การเข้าสู่ระบบที่คุณสร้างไว้เมื่อกำหนดค่า Tableau ในส่วนก่อนหน้า ตามค่าเริ่มต้น URL การเข้าสู่ระบบคือ `https://<tableauserver>/wg/saml/SSO/index.html`
- สำหรับใบรับรอง IdP อย่าลืมเลือกใบรับรองเดียวกันกับที่คุณระบุหรือสร้างไว้เมื่อเปิดใช้ Salesforce เป็นผู้ให้บริการ SAML
- หากต้องการอนุญาตให้ผู้ใช้เข้าสู่ระบบ Tableau Server จากองค์กรของคุณ ให้จัดการการเข้าถึงแอปที่เชื่อมต่อของคุณโดยกำหนดโปรไฟล์หรือชุดสิทธิ์ที่เหมาะสม

## เปิดใช้งาน Lightning Web Component

หากต้องการเปิดใช้ LWC สำหรับ SAML SSO บน Tableau Server คุณต้องเปิดใช้การตรวจสอบสิทธิ์ในเฟรม ก่อนที่จะเปิดใช้งาน LWC ให้อัปเกรด Tableau Server เป็นรุ่นที่บำรุงรักษาล่าสุด โดยรายละเอียดเวอร์ชันเพิ่มเติมสองประการมีความสำคัญดังนี้

- หากคุณไม่ได้ใช้เวอร์ชันการบำรุงรักษารุ่นล่าสุด และผู้ใช้ของคุณกำลังใช้เบราว์เซอร์ Chrome เพื่อเข้าถึง Salesforce Lightning ให้ดูบทความ Tableau KB ชื่อ [Embedded Views Fail to Load After Updating to Chrome 80 (มุมมองที่ฝังโหลดไม่สำเร็จหลังจากอัปเดตเป็น Chrome 80)](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=th-th)
- หากใช้ LWC กับ SAML เฉพาะเว็บไซต์บน Tableau Server คุณต้องเรียกใช้ Tableau Server 2020.4 หรือใหม่กว่า

หลังจากที่คุณกำหนดค่า SAML บน Tableau Server แล้ว ให้เรียกใช้คำสั่ง TSM ต่อไปนี้เพื่อเปิดใช้การตรวจสอบสิทธิ์ในเฟรม

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## ฝังมุมมอง Tableau ลงใน Salesforce

หลังจากที่กำหนดค่า Tableau Server สำหรับ SSO แล้ว คุณสามารถติดตั้ง LWC ในองค์กร Salesforce และมุมมอง Tableau แบบฝังได้ โปรดดู[ฝังมุมมอง Tableau ลงใน Salesforce](https://help.tableau.com/current/pro/desktop/th-th/embed_ex_lwc.htm)