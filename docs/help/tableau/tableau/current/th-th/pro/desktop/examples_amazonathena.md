---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0859ec161ff5dc6737b8169ddf17ad26a569f4aaeefa08db432eb9aad7b2f82
title: Amazon Athena
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eac7833579bee333c4b82c76e0bdd4460c6c9d59473eab2d51c499bba8adfd93
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Amazon Athena

บทความนี้จะอธิบายถึงวิธีในการเชื่อมต่อ Tableau กับข้อมูลของ Amazon Athena และวิธีการตั้งค่าแหล่งข้อมูล หากต้องการข้อมูลเกี่ยวกับการใช้ OAuth/OIDC กับ Amazon Athena โปรดดู[ตั้งค่า Amazon Athena IAM OAuth](https://help.tableau.com/current/pro/desktop/th-th/amazon_athena_idp.htm)

**หมายเหตุ:** หากต้องการเชื่อมต่อกับ Amazon Athena คุณจะต้องมีพอร์ต 443 (SSL) และ 444 ที่เปิดเอาไว้

## ก่อนที่คุณจะเริ่มต้น

ก่อนที่คุณจะเริ่มต้น ให้รวบรวมข้อมูลการเชื่อมต่อนี้

- ชื่อของเซิร์ฟเวอร์ที่โฮสต์ฐานข้อมูลที่คุณต้องการเชื่อมต่อ รูปแบบควรเป็นดังนี้: athena.\[ภูมิภาค\].amazonaws.com ตัวอย่าง: `athena.us-east-1.amazonaws.com`
- ชื่อของไดเรกทอรีที่พักข้อมูล S3 ตัวอย่างเช่น `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- คีย์การเข้าถึง Amazon Web Services (AWS) (รหัสคีย์การเข้าถึงและคีย์การเข้าถึงแบบลับ) หากต้องการข้อมูลเพิ่มเติม โปรดดู [คีย์การเข้าถึง](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys)บนเว็บไซต์ AWS
- (ไม่บังคับ) คำสั่ง SQL เริ่มต้นที่จะทำงานทุกครั้งที่ Tableau เชื่อมต่อ

> [!TIP]
> 
> **เคล็ดลับ:** เพื่อสนับสนุนผู้ใช้และกลุ่มงานหลายราย คุณสามารถเพิ่มกลุ่มงานในฟิลด์เซิร์ฟเวอร์ได้ ตัวอย่าง: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### ต้องมีไดรเวอร์

ตัวเชื่อมต่อนี้ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล หากไม่ได้มีการติดตั้งไดรเวอร์ในคอมพิวเตอร์ของคุณ Tableau จะแสดงข้อความในกล่องโต้ตอบการเชื่อมต่อพร้อมลิงก์ไปยังหน้า[ดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers) ซึ่งคุณจะพบลิงก์ของไดรเวอร์และคำแนะนำในการติดตั้ง

## ทำการเชื่อมต่อและตั้งค่าแหล่งข้อมูล

1. เปิดใช้งาน Tableau และเลือก Amazon Athena ในส่วนเชื่อมต่อ หากต้องการดูรายการการเชื่อมต่อข้อมูลทั้งหมด โปรดเลือกเพิ่มเติมในส่วนไปยังเซิร์ฟเวอร์ จากนั้นทำตามขั้นตอนต่อไปนี้
    
    1. ป้อนชื่อเซิร์ฟเวอร์
    2. ป้อนชื่อของไดเรกทอรีที่พักข้อมูล S3
    3. ป้อน ID คีย์การเข้าถึง AWS ของคุณในฟิลด์ชื่อผู้ใช้
    4. ป้อน ID คีย์การเข้าถึง AWS แบบลับของคุณในฟิลด์ชื่อผู้ใช้
    5. (ไม่บังคับ) เลือก เริ่มต้น SQL เพื่อระบุคำสั่ง SQL ที่จะเรียกใช้เมื่อเริ่มต้นทุกการเชื่อมต่อ เช่น เมื่อคุณเปิดเวิร์กบุ๊ก รีเฟรชการแยกข้อมูล เข้าสู่ระบบ Tableau Server หรือเผยแพร่ไปยัง Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู[เรียกใช้ SQL เริ่มต้น](https://help.tableau.com/current/pro/desktop/th-th/connect_basic_initialsql.htm)
    6. เลือกเข้าสู่ระบบ
        
        หาก Tableau ไม่สามารถทำการเชื่อมต่อได้ ให้ตรวจสอบว่าข้อมูลเข้าสู่ระบบนั้นถูกต้อง หากคุณยังไม่สามารถเชื่อมต่อได้ คอมพิวเตอร์ของคุณกำลังพบปัญหาขณะค้นหาเซิร์ฟเวอร์ โปรดติดต่อผู้ดูแลเครือข่ายหรือผู้ดูแลฐานข้อมูลเพื่อขอความช่วยเหลือ
2. บนหน้าแหล่งข้อมูล ให้ทำดังนี้
    
    1. (ไม่บังคับ) เลือกแหล่งข้อมูลตามค่าเริ่มต้นในส่วน**การเชื่อมต่อ**
    2. เลือกแคตตาล็อกและฐานข้อมูลที่คุณต้องการใช้งาน
    3. ลากตารางอย่างน้อยหนึ่งตารางไปยังพื้นที่ทำงานของคุณ
    4. เลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์
        
        ใช้ SQL แบบปรับแต่งเองเพื่อเชื่อมต่อกับการค้นหาเฉพาะแทนที่จะเป็นแหล่งข้อมูลทั้งหมด หากต้องการข้อมูลเพิ่มเติม โปรดดู [เชื่อมต่อกับการค้นหา SQL แบบปรับแต่งเอง](https://help.tableau.com/current/pro/desktop/th-th/customsql.htm)

> [!TIP]
> 
> **เคล็ดลับ**: หากคุณเห็นเพียง **AwsDataCatalog** เป็นค่าเริ่มต้นในเมนูดรอปดาวน์ของ Catalog คุณสามารถเพิ่ม `MetadataRetrievalMethod=ProxyAPI` ไปที่ไฟล์ athena.properties เพื่อแก้ไขปัญหาได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดการเชื่อมต่อ JDBC เองโดยใช้ Properties File](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)

## ปรับแต่งการเชื่อมต่อ JDBC

Amazon Athena ใช้การเชื่อมต่อ JDBC ที่คุณสามารถปรับแต่งได้โดยใช้ไฟล์พร็อพเพอร์ตี้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ปรับแต่งการเชื่อมต่อ JDBC โดยใช้ไฟล์พร็อพเพอร์ตี้](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)ในชุมชนของ Tableau

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ

- [เชื่อมต่อกับข้อมูล S3 ของคุณด้วยตัวเชื่อมต่อ Amazon Athena ใน Tableau 10.3](Https://www.tableau.com/th-th/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (และใหม่กว่า) - บล็อกโพสต์ของ Tableau พร้อมลิงก์ไปยังทรัพยากรของ Amazon Athena
- [Tableau Desktop ไม่สามารถเชื่อมต่อกับ Amazon Athena ผ่านพร็อกซีโดยมีรหัสข้อผิดพลาดดังนี้ 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=th-th) - บทความฐานความรู้ของ Tableau พร้อมขั้นตอนในการแก้ไขปัญหา

## บทความอื่นๆ ในส่วนนี้