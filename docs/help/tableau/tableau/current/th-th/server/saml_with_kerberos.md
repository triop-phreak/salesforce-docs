---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 108c62d20a1decdb9af19fa3da783a3d744a75502542a29aadcd3fa351fa8d8a
title: ใช้ SAML SSO กับ Kerberos Database Delegation
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server/th-th/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9af716dfa2391ddffa09b0f1e117e5fdc4ecba3bac1f848554bb3ee1a2a9012a
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ SAML SSO กับ Kerberos Database Delegation

ในสภาพแวดล้อม Windows Active Directory (AD) คุณสามารถเปิดใช้งานการลงชื่อเพียงครั้งเดียว SAML (SSO) กับ Tableau Server ได้พร้อมกับการมอบสิทธิ์ฐานข้อมูล Kerberos สิ่งนี้ทำให้ผู้ใช้ที่ได้รับอนุญาตสามารถเข้าถึง Tableau Server ได้โดยตรง เช่นเดียวกับข้อมูลเบื้องหลังที่กำหนดไว้ในเวิร์กบุ๊กและแหล่งข้อมูลที่เผยแพร่

## ภาพรวมของกระบวนการ

![ภาพแนวคิดของการตรวจสอบสิทธิ์กับ Tableau Server ผ่าน SAML และการเข้าถึงข้อมูลเบื้องหลังผ่าน Kerberos](/tableau/current/th-th/server/th-th/Img/saml-auth-kerb-db-delegation.png "ภาพแนวคิดของ SAML ที่ทำงานกับ Kerberos")

ในสถานการณ์ทั่วไป

1. หนึ่งในนักวิเคราะห์ Tableau ของคุณเผยแพร่แดชบอร์ดไปยัง Tableau Server แดชบอร์ดนั้นมีการเชื่อมต่อกับคลัสเตอร์ Hadoop เช่น แดชบอร์ดที่กำหนดค่าให้ยอมรับข้อมูลเข้าสู่ระบบ Kerberos
    
    จากนั้นผู้เผยแพร่เวิร์กบุ๊กจะส่งลิงก์ให้เพื่อนร่วมงานตรวจสอบ
2. เมื่อเพื่อนร่วมงานคลิกลิงก์ Tableau Server จะตรวจสอบสิทธิ์ผู้ใช้ผ่านกระบวนการ SAML SSO จากนั้นจะดูที่รูปแบบการให้สิทธิ์ของผู้ใช้ และหากได้รับอนุญาต จะใช้แท็บคีย์ของ Tableau Server เพื่อเข้าถึงฐานข้อมูลเบื้องหลังในนามของผู้ใช้ สิ่งนี้จะเติมแดชบอร์ดด้วยข้อมูล Hadoop ที่ผู้ใช้ได้รับอนุญาตให้ดู

## กำหนดค่า Tableau Server สำหรับ SAML ด้วย Kerberos

การใช้ SAML กับ Kerberos จะทำงานโดยปกติเมื่อคุณทำตามขั้นตอนเพื่อเปิดใช้แต่ละรายการแยกกัน

1. กำหนดค่า Tableau Server สำหรับ SAML ตามที่อธิบายไว้ใน [กำหนดค่า SAML ทั่วทั้งเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/config_saml.htm)
2. กำหนดค่า Tableau Server และฐานข้อมูลเบื้องหลังของคุณเพื่อยอมรับข้อมูลเข้าสู่ระบบ Kerberos ตามที่อธิบายไว้ใน [เปิดใช้งานการมอบหมาย Kerberos](https://help.tableau.com/current/server/th-th/kerberos_delegation.htm) และบทความที่เกี่ยวข้อง