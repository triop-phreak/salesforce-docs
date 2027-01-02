---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f57e0ad4ce70d8df6d524aef60b0d5dad2eddba4e3545687ec974580a24b9f27
title: คู่มือการนำ Tableau Desktop และ Tableau Prep ไปใช้งาน
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/desktopdeploy/desktop_deploy_welcome.md
canonical_url: https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 618e7ed4dacb3ca57c49e1dc5931724cbe9afd856da04b397f3609538e471a23
description: Overview of the deployment guide for Tableau Desktop, Prep, Public Edition, and Reader.
products:
  - Tableau Prep
  - Tableau Desktop
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# คู่มือการนำ Tableau Desktop และ Tableau Prep ไปใช้งาน

คู่มือนี้ประกอบไปด้วยข้อมูลเกี่ยวกับวิธีการวางแผน ติดตั้ง และอัปเกรด Tableau Desktop, Tableau Prep, Tableau Desktop Public Edition และ Tableau Reader สำหรับตัวคุณหรือสำหรับผู้ใช้หลายคน

หากต้องการกำหนดจำนวน Creator, Explorer และ Viewer โปรดดู[วิธีตัดสินใจเลือกกลุ่มผู้ใช้ที่เหมาะสมสำหรับองค์กรของคุณ](https://www.tableau.com/th-th/pricing/how-to-decide)

> [!TIP]
> 
> **หมายเหตุ** หากคุณกำลังมองหาข้อมูลเกี่ยวกับวิธีการติดตั้ง Tableau Server โปรดดูที่ส่วน [ติดตั้งและกำหนดค่า](https://help.tableau.com/current/server/th-th/install.htm) ในความช่วยเหลือ Tableau Server หากคุณกำลังมองหาข้อมูลเกี่ยวกับวิธีการตั้งค่า Tableau Cloud โปรดดู [การตั้งค่าเว็บไซต์ Tableau Cloud ใหม่](https://help.tableau.com/current/online/th-th/to_site_startup.htm) ในความช่วยเหลือ Tableau Cloud

## ใครบ้างควรใช้คู่มือนี้

คู่มือนี้ประกอบไปด้วยข้อมูลสำหรับบุคคลสองกลุ่ม นั่นคือ

- หากคุณกำลังติดตั้งด้วยตนเองจากอินเทอร์เฟซผู้ใช้ โปรดดูที่ [ติดตั้งจากอินเทอร์เฟซผู้ใช้](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_download_and_install.htm)
- หากคุณเป็นผู้เชี่ยวชาญด้าน IT หรือผู้ดูแลระบบที่รับผิดชอบการติดตั้ง Tableau สำหรับผู้ใช้หลายคนในองค์กรของคุณ คุณจะสามารถพบรายละเอียดทางเทคนิคและวิธีการติดตั้งอัตโนมัติของคุณเพิ่มเติมได้ใน การติดตั้ง [ติดตั้งจากบรรทัดคำสั่ง](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_automate.htm)

หัวข้ออื่นๆ ในคู่มือนี้จะสามารถช่วยให้คุณวางแผนการติดตั้ง ยกเลิกการใช้งาน หรือจัดการคีย์ผลิตภัณฑ์ของคุณ หรือจัดการการตั้งค่าอื่นๆ หลังการติดตั้งเสร็จสิ้นลงแล้วได้

## ฟีเจอร์ใหม่ของ Tableau Desktop และ Tableau Prep

หากคุณเคยใช้ Tableau แล้ว คุณคงจะสนใจในความเปลี่ยนแปลงที่เรามีในแต่ละเวอร์ชันเป็นแน่ โปรดใช้[ข้อมูลสรุปรุ่นของ Tableau](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash) เพื่อค้นหาและเปรียบเทียบฟีเจอร์ของ Tableau ตามเวอร์ชันของผลิตภัณฑ์

หากต้องการข้อมูลเกี่ยวกับการแก้ไขที่เพิ่มมาในแต่ละรุ่น โปรดดูที่หน้า[ปัญหาที่ทราบ](https://issues.salesforce.com/)

## นโยบายการสนับสนุน

Tableau จะเปลี่ยนแปลงนโยบายการสนับสนุนจาก 30 เดือนเป็น 24 เดือนสำหรับผลิตภัณฑ์ทั้งหมดโดยเริ่มจาก 2021.4 เวอร์ชันใหม่ทั้งหมดจะมีการสนับสนุน 24 เดือนจากองค์กร “สนับสนุน” ของเรา รวมไปถึงการเผยแพร่การบำรุงรักษาด้วย