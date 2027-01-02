---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cfcfb58a12aab0ecc8d1dc8fe441b8b07f2b6d7c3243163e03802e09dd118dd
title: กำหนดค่า SAML ด้วย Salesforce
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/th-th/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d32072ad57c2707c068980f1f457c4670c4b187e111cf6aee4755ccaa2d856f
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า SAML ด้วย Salesforce

หากคุณได้กำหนดค่า Salesforce เป็นผู้ให้บริการข้อมูลประจำตัว SAML (IdP) ของคุณ ให้ใช้ข้อมูลในหัวข้อนี้ร่วมกับเอกสารประกอบของ Salesforce เพื่อเพิ่ม Tableau Cloud หรือ Tableau Cloud Manager (TCM) ไปยังแอปพลิเคชันแบบลงชื่อเพียงครั้งเดียวของคุณ

**หมายเหตุ:** 

- ขั้นตอนเหล่านี้สะท้อนถึงแอปพลิเคชัน Salesforce และสามารถเปลี่ยนแปลงได้โดยที่เราไม่ทราบ หากขั้นตอนที่อธิบายไว้ที่นี่ไม่ตรงกับหน้าจอที่คุณเห็นใน Salesforce คุณสามารถใช้[ขั้นตอนการกำหนดค่า SAML](https://help.tableau.com/current/online/th-th/saml_config_site.htm#SAML) ทั่วไปและร่วมกับเอกสารของ Salesforce ได้
- ตั้งแต่เดือนกุมภาพันธ์ 2022 เป็นต้นไป การตรวจสอบสิทธิ์หลายปัจจัย (MFA) กับ Salesfoce ถือเป็นข้อกำหนดของ Tableau Cloud และ Salesforce
- ขั้นตอนการกำหนดค่าใน IdP อาจอยู่ในลำดับที่แตกต่างไปจากที่คุณเห็นใน Tableau Cloud หรือ TCM

## ขั้นตอนที่ 1: กำหนดค่า SAML ใน Tableau Cloud หรือ TCM

หากต้องการกำหนดค่าแอปพลิเคชัน Salesforce คุณจะต้องใช้ข้อมูลในการตั้งค่า SAML ของ Tableau Cloud หรือ TCM

1. เข้าสู่ระบบเว็บไซต์ Tableau Cloud ของคุณในฐานะผู้ดูแลเว็บไซต์ แล้วเลือก การตั้งค่า > การรับรองสิทธิ์
2. บนแท็บการตรวจสอบสิทธิ์ คลิกปุ่มการกำหนดค่าใหม่ เลือก OpenID Connect (OIDC) ใหม่ จากรายการดรอปดาวน์การตรวจสอบสิทธิ์ จากนั้นป้อนชื่อสำหรับการกำหนดค่า
    
    ![ภาพหน้าจอของหน้าการตั้งค่าการตรวจสอบสิทธิ์เว็บไซต์ Tableau Cloud -- หน้าการกำหนดค่าใหม่](/tableau/current/th-th/online/th-th/Img/saml_config_site3.png)
    
    **หมายเหตุ:** การกำหนดค่าที่สร้างก่อนเดือนมกราคม 2025 (Tableau 2024.3) ไม่สามารถเปลี่ยนชื่อได้

อีกวิธีหนึ่ง ใน TCM ให้ทำดังต่อไปนี้:

1. เข้าสู่ระบบ TCM ของคุณในฐานะผู้ดูแลระบบคลาวด์ แล้วเลือกการตั้งค่า > การตรวจสอบสิทธิ์
2. เลือกช่องทำเครื่องหมายเปิดใช้งานวิธีการตรวจสอบสิทธิ์เพิ่มเติม และเลือก SAML จากรายการดรอปดาวน์การตรวจสอบสิทธิ์
3. คลิกที่ลูกศรดรอปดาวน์การกำหนดค่า (จำเป็น)

## ขั้นตอนที่ 2: กำหนดค่า “แอปพลิเคชัน Tableau Cloud” ใน IdP ของคุณ

หากต้องการผสานรวมผู้ให้บริการเข้ากับองค์กร Salesforce ของคุณ ให้ใช้แอปไคลเอ็นต์ภายนอกที่ใช้ SAML 2.0 หากต้องการข้อมูลเพิ่มเติม โปรดดู[กําหนดการตั้งค่าและนโยบาย SAML 2.0 ของแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5)ในความช่วยเหลือของ Salesforce

หรือคุณสามารถทําตามขั้นตอนที่อธิบายไว้ใน[กําหนดค่า SSO จาก Salesforce เป็น Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (เลิกใช้งานแล้ว) หากแอปที่เชื่อมต่อของ Salesforce ยังคงพร้อมใช้งานสําหรับคุณ

## ขั้นตอนที่ 3: เพิ่มผู้ใช้ไปยังไซต์ Tableau Cloud หรือ TCM ที่เปิดใช้งาน SAML

1. หลังจากที่คุณทำตามขั้นตอนการกำหนดค่า Salesforce แล้ว ให้กลับไปที่เว็บไซต์ Tableau Cloud หรือ TCM
2. กำหนดค่า SAML ให้เสร็จสมบูรณ์โดยเพิ่มผู้ใช้ที่คุณกำหนดไว้ในหน้าการกำหนดโปรไฟล์แอปพลิเคชัน Salesforce ลงใน Tableau Cloud หรือ TCM โดยเลือกผู้ใช้ Tableau Cloud หรือ TCM ที่มีอยู่ หรือเพิ่มผู้ใช้ใหม่ที่คุณต้องการอนุมัติสำหรับ SAML
    
    เมื่อคุณเพิ่มหรือนำเข้าผู้ใช้ คุณจะต้องระบุประเภทการตรวจสอบสิทธิ์ด้วย ในหน้าผู้ใช้ คุณสามารถเปลี่ยนประเภทการตรวจสอบสิทธิ์ของผู้ใช้ได้ทุกเมื่อหลังจากเพิ่มผู้ใช้รายดังกล่าว หากต้องการข้อมูลเพิ่มเติม โปรดดู รายการใดรายการหนึ่งต่อไปนี้
    
    - หัวข้อ[เพิ่มผู้ใช้ไปยังไซต์](https://help.tableau.com/current/online/th-th/sites_addusers.htm)หรือ[นำเข้าผู้ใช้](https://help.tableau.com/current/online/th-th/users_import.htm)สำหรับ Tableau Cloud
    - หัวข้อ[จัดการผู้ใช้ด้วย Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_users.htm) สำหรับ TCM