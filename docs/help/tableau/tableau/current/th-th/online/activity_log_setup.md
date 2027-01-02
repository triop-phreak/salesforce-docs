---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f70ef6f185b1538ea1d9009f7e81adf0ff48399413650350d4c2094b2d93c55
title: ตั้งค่าบันทึกกิจกรรม
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/th-th/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 617a870c50df96d09703c776a0e0ff2dddeb458bd9d53c2a370a284d60c7578e
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตั้งค่าบันทึกกิจกรรม

> [!TIP]
> 
> **สำคัญ:** ตั้งแต่วันที่ 16 มีนาคม ถึง 31 มีนาคม 2026 ฟีเจอร์บันทึกกิจกรรมใน Tableau Cloud ได้ย้ายไปยัง Hyperforce หากต้องการรายละเอียดเกี่ยวกับการอัปเดตนโยบายที่จำเป็นและโครงสร้างโฟลเดอร์ใหม่ โปรดดู[เกี่ยวกับการย้ายไปยัง Hyperforce](#hyperforce-migration)

บันทึกกิจกรรมจะบันทึกเหตุการณ์การปรับใช้ Tableau ของคุณอย่างละเอียดเพื่อให้คุณนำไปใช้กับการปฏิบัติตามข้อกำหนด การติดตาม และการตรวจสอบ คุณต้องทำตามขั้นตอนต่อไปนี้ให้เสร็จสิ้นเพื่อใช้บันทึกกิจกรรม

## ข้อกำหนดเบื้องต้น

คุณต้องมีสิ่งต่อไปนี้หากต้องการใช้บันทึกกิจกรรม

- Tableau Cloud ที่มี Advanced Management
- บัญชี Amazon Web Services (AWS)
- บักเก็ต Amazon Simple Storage Service (S3) เพื่อรับข้อมูล
    
    - คุณต้องสร้างบักเก็ต Amazon S3 โดยเป็นส่วนหนึ่งของกระบวนการตั้งค่า ขณะนี้ Amazon S3 เป็นตัวเลือกเดียวที่รองรับการผสานรวมการซิงค์ที่เก็บข้อมูลบนระบบคลาวด์โดยตรง
    - คุณต้องสร้างบักเก็ต Amazon S3 ในภูมิภาค AWS เดียวกันกับที่คุณโฮสต์ไซต์ Tableau Cloud หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตำแหน่งของข้อมูล โปรดดู [ความปลอดภัยใน Cloud](https://help.tableau.com/current/online/th-th/to_security.htm#data-location) และ [ที่อยู่ IP สำหรับการให้สิทธิ์ผู้ให้บริการข้อมูล](https://help.tableau.com/current/online/th-th/to_keep_data_fresh.htm#safelist)
        
        **สำคัญ:** พ็อดในภูมิภาคยุโรป - ไอร์แลนด์ย้ายไปยังภูมิภาคยุโรป - เยอรมนี ซึ่งเป็นส่วนหนึ่งของการโยกย้ายของ Tableau Cloud ไปยัง Hyperforce หากไซต์ของคุณอยู่ในพ็อดยุโรป - ไอร์แลนด์ คุณจะต้องกำหนดค่าบันทึกกิจกรรมใหม่เพื่อใช้บัคเก็ต AWS S3 ในภูมิภาคใหม่ ยุโรป - เยอรมนี หากต้องการข้อมูลเพิ่มเติมโปรดดู[การเปลี่ยนแปลงภูมิภาค AWS สำหรับไซต์ในยุโรป - พ็อดไอร์แลนด์](#hyperforce)ด้านล่าง
- คีย์ภูมิภาคเดียว AWS Key Management Service (KMS) สำหรับบักเก็ต Amazon S3 ที่คุณสร้างระหว่างการตั้งค่า

## เกี่ยวกับการย้ายไปยัง Hyperforce

ในเดือนมีนาคม 2026 ฟีเจอร์บันทึกกิจกรรมได้ย้ายไปยัง Hyperforce เพื่อปรับปรุงการปฏิบัติตามข้อกำหนดและปรับปรุงความปลอดภัย ความเป็นส่วนตัว และความพร้อมใช้งานในภูมิภาค การเปลี่ยนแปลงโครงสร้างพื้นฐานนี้ได้ย้ายบันทึกกิจกรรมไปยังสถาปัตยกรรมระดับภูมิภาค ซึ่งต้องใช้บทบาท IAM เฉพาะภูมิภาคสำหรับการส่งมอบบันทึก

### ข้อกำหนดของนโยบาย

นโยบาย S3, KMS และ VPC ต้องใช้บทบาท IAM และ ID เฉพาะสำหรับภูมิภาคที่โฮสต์ไซต์ของคุณ ค่า Hyperforce เฉพาะภูมิภาคเหล่านี้จะแทนที่บทบาท IAM ใน Tableau (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) และ ID (`AROAQ4OMZWJUBZG3DRFW5`) ก่อนหน้า ใช้[การแมปบทบาทตามภูมิภาค](#role-mapping-by-region)เพื่อค้นหาค่าที่ถูกต้องสำหรับไซต์ของคุณ

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการย้าย โปรดดู[การเปลี่ยนแปลงบันทึกกิจกรรม Tableau Cloud เนื่องจากการย้ายไปยัง Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) ในส่วนความช่วยเหลือของ Salesforce

### โครงสร้างโฟลเดอร์

การย้ายไปยัง Hyperforce ได้อัปเดตการจัดระเบียบไฟล์เหตุการณ์ในบัคเก็ต S3 เป็นลำดับชั้นตามวันที่และเวลาที่เหตุการณ์ได้รับการประมวลผล

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>ก่อนการย้ายข้อมูล</th><th>หลังการย้ายข้อมูล</th></tr><tr><th>รูปแบบการจัดเก็บ</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>ตัวอย่างเส้นทาง S3</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### แอตทริบิวต์เหตุการณ์

เหตุการณ์บันทึกกิจกรรมที่บันทึกไว้ใน Hyperforce จะรวมแอตทริบิวต์ `eventProcessedTime` แอตทริบิวต์นี้แสดงการประทับเวลาโดยประมาณของเวลาที่เหตุการณ์พร้อมใช้งานในบันทึกกิจกรรม หากต้องการข้อมูลเพิ่มเติม โปรดดู[การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_schema.htm)

## ขั้นตอนที่ 1 สร้างบัญชี AWS

หากคุณยังไม่มีบัญชี Amazon Web Services (AWS) คุณสามารถ [ลงชื่อสมัครใช้บัญชี AWS](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) ได้ที่เว็บไซต์ AWS

## ขั้นตอนที่ 2 สร้างบักเก็ต Amazon S3 แล้วตั้งค่าสิทธิ์

1. สร้างบักเก็ต Amazon S3 เพื่อรับข้อมูลบันทึกของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[การสร้างบักเก็ต](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html)ที่เว็บไซต์ AWS
2. กำหนดค่าบักเก็ต Amazon S3 ด้วยการตั้งค่าดังนี้
    
    1. ใต้ความเป็นเจ้าของออบเจ็กต์ ให้เลือกปิดใช้งาน ACL (แนะนำ) เพื่อรับประกันว่าเจ้าของบักเก็ตจะเป็นเจ้าของออบเจ็กต์ทุกรายการที่เขียน
    2. ใต้ประวัติการแก้ไขบักเก็ต ให้เลือกเปิดใช้งาน ประวัติการแก้ไขบักเก็ตต้องเปิดใช้งานไว้เพื่อทำซ้ำออบเจ็กต์
    3. ใต้การเข้ารหัสบักเก็ต ให้เลือกเปิดใช้งาน
    4. เลือก AWS Key Management Service (SSE-KMS)
    5. เลือกป้อน ARN ของคีย์ AWS KMS
    6. คลิกปุ่มสร้างคีย์ที่ปรากฏขึ้นเพื่อให้สร้างคีย์ AWS Key Management Service (KMS) ใหม่
        
        **หมายเหตุ:** ไม่รองรับคีย์หลายภูมิภาคของ KMS
    7. เลือกประเภทคีย์สมมาตร และเข้ารหัสหรือถอดรหัสการใช้คีย์
    8. ตั้งชื่อคีย์โดยใช้ชื่อแทน แล้วคลิกไปจนถึงหน้าตรวจสอบ
    9. เพิ่มคำสั่งนี้ไปยังรายการคำสั่งนโยบายคีย์ ใช้ตาราง[การแมปบทบาทตามภูมิภาค](#role-mapping-by-region)เพื่อค้นหาบทบาทเฉพาะภูมิภาคของคุณ แล้วแทนที่ `HYPERFORCE-IAM-ROLE`
        
        {
            "Sid": "AllowTableauS3ReplicationSourceRoleToUseTheKey",
            "Effect": "Allow",
            "Principal": {
                "AWS": \[
                    "HYPERFORCE-IAM-ROLE"
                \]
            },
            "Action": \[
                "kms:GenerateDataKey",
                "kms:Encrypt"
            \],
            "Resource": "\*"
        }
        
        **หมายเหตุ:** คำสั่งนี้อนุญาตให้บทบาท IAM ของ Hyperforce เข้ารหัสออบเจ็กต์ที่อยู่ในบักเก็ต Amazon S3 หากต้องการข้อมูลเพิ่มเติม โปรดดู[การใช้การเข้ารหัสฝั่งเซิร์ฟเวอร์ด้วยคีย์ AWS KMS (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) ที่เว็บไซต์ AWS
        
        - “kms:GenerateDataKey” ใช้เพื่อสร้างคีย์ข้อมูลเพื่อเข้ารหัสออบเจ็กต์ที่ทำซ้ำ
        - “kms:Encrypt” ใช้เพื่อเข้ารหัสออบเจ็กต์ที่ทำซ้ำซึ่งสร้างขึ้นในบักเก็ต S3 เป้าหมาย
        - “Resource”: “\*” ให้สิทธิแก่คีย์ KMS เพื่อบทบาทการทำซ้ำเท่านั้นและไม่อนุญาตให้ยกระดับสิทธิ
    10. คลิกเสร็จสิ้นเพื่อสร้างคีย์ KMS
    11. คลิกสร้างบักเก็ตเพื่อสร้างบักเก็ต Amazon S3
3. อัปเดตสิทธิ์ในนโยบายของบักเก็ต Amazon S3

1. เปิดบักเก็ต Amazon S3 แล้วคลิกที่แท็บสิทธิ์
2. ค้นหาส่วนนโยบายของบักเก็ต แล้วคลิกที่แก้ไข
3. เพิ่มคำสั่งนี้ไปยังรายการคำสั่งนโยบายของบัคเก็ต
    
    - แทนที่ `S3-BUCKET-NAME` ด้วยชื่อของบัคเก็ต
    - ใช้ตาราง[การแมปบทบาทตามภูมิภาค](#role-mapping-by-region)เพื่อค้นหาบทบาทเฉพาะภูมิภาคของคุณ แล้วแทนที่ `HYPERFORCE-IAM-ROLE`
    
    {
        "Sid": "TableauS3ReplicationRoleAccess",
        "Effect": "Allow",
        "Principal": {
            "AWS": \[
                "HYPERFORCE-IAM-ROLE"
            \]
        },
        "Action": \[
            "s3:ReplicateObject",
            "s3:ReplicateDelete"
        \],
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \]
    }
    
    **หมายเหตุ:** คำสั่งนี้อนุญาตให้บทบาท IAM ของ Hyperforce ทำซ้ำออบเจ็กต์ในบักเก็ต หากต้องการข้อมูลเพิ่มเติม โปรดดู[การให้สิทธิเมื่อบัคเก็ตต้นทางและปลายทางเป็นของบัญชี AWS ที่แตกต่างกัน](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct)ที่เว็บไซต์ AWS
    
    - การใช้ “\*” และ “<path>/\*” เพื่อให้สิทธิ์การเข้าถึงคำนำหน้าทั้งหมดในบัคเก็ตและพาธที่ระบุ
    - สิทธิ์ "s3:ReplicateObject" และ "s3:ReplicateDelete" คือสิทธิ์ขั้นต่ำที่จำเป็นในการทำซ้ำออบเจ็กต์และลบเครื่องหมายให้เสร็จสิ้น
4. ไม่บังคับ หากบักเก็ตปลายทางของคุณมีนโยบายที่จำกัดการเข้าถึงผ่านตำแหน่งข้อมูล Amazon Virtual Private Cloud (VPC) คุณต้องเปลี่ยนนโยบายบักเก็ตเพิ่มเติมจาก TableauS3ReplicationRoleAccess ที่คุณเพิ่งเพิ่มเข้าไป หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[ฉันจะอนุญาตปลายทาง VPC หรือที่อยู่ IP ที่เฉพาะเจาะจงให้เข้าถึงบัคเก็ต Amazon S3 ของฉันได้อย่างไร](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/)ที่เว็บไซต์ AWS
    
    หากนโยบายบักเก็ตปัจจุบันมีข้อจำกัด VPC ดังต่อไปนี้
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    จากนั้นแก้ไขรายการ “เงื่อนไข” ใช้ตาราง[การแมปบทบาทตามภูมิภาค](#role-mapping-by-region)เพื่อค้นหาบทบาทและ ID บทบาทเฉพาะภูมิภาคของคุณ จากนั้นแทนที่ `HYPERFORCE-IAM-ROLE` และ `HYPERFORCE-IAM-ROLE-ID`
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    นโยบายที่แก้ไขแล้วควรมีลักษณะดังนี้
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotLike": {
                "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
            },
            "ArnNotLike": {
                "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
            },
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    นโยบายนี้อนุญาตอย่างชัดเจนให้บทบาท IAM ของ Hyperforce เป็น ReplicateObject และ ReplicateDelete นอกจากนี้ยังแยกบทบาทออกจากคำสั่งปฏิเสธ VPC ที่ชัดเจนที่มีอยู่อีกด้วย
5. คลิกบันทึกการเปลี่ยนแปลง

## การแมปบทบาทตามภูมิภาค

ใช้ตารางนี้เพื่อค้นหาบทบาทและ ID เฉพาะภูมิภาคของคุณเมื่อกำหนดค่านโยบาย S3, KMS และ VPC

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">ตำแหน่ง</th><td><b>ภูมิภาค Hyperforce</b></td><td style="font-weight: bold;">พ็อด (<b>ชื่อพ็อด</b>)</td><td><b>บทบาท IAM ของ Hyperforce</b></td><td><b>ID บทบาท IAM ของ Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">เอเชียแปซิฟิก</td><td><p>ออสเตรเลีย</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>อินเดีย</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>อินโดนีเซีย</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>ญี่ปุ่น</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>สิงคโปร์</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>เกาหลีใต้</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">แคนาดา</td><td><p>ควิเบก</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">ยุโรป</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">เยอรมนี</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>สวิตเซอร์แลนด์</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">สหราชอาณาจักร</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">สหรัฐอเมริกา - ตะวันตก</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">ออริกอน</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">สหรัฐอเมริกา - ตะวันออก</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">เวอร์จิเนีย</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## ขั้นตอนที่ 3 กำหนดค่า Tableau Cloud

1. นำทางสู่ไซต์ Tableau ของคุณ
2. ในหน้าการตั้งค่า ให้เลือกแท็บการผสาน
3. ในส่วนบันทึกกิจกรรม ให้เลือกปุ่มเปิดใช้งาน
4. ให้ป้อนข้อมูลต่อไปนี้ลงในกล่องโต้ตอบตั้งค่าการเชื่อมต่อ
    
    1. ในกล่องหมายเลขบัญชี AWS ให้ป้อนหมายเลขบัญชี AWS 12 หลัก นี่คือหมายเลขบัญชี AWS ที่เชื่อมโยงกับตำแหน่งบักเก็ต Amazon S3 ของคุณ
    2. ในกล่องชื่อบักเก็ต S3 ให้ป้อนชื่อบักเก็ต Amazon S3 ที่ซึ่งจะนำส่งไฟล์บันทึกกิจกรรม นี่คือบักเก็ต Amazon S3 ที่คุณสร้างใน[ขั้นตอนที่ 2 สร้างบักเก็ต Amazon S3 แล้วตั้งค่าสิทธิ์](#Step2CreateS3Bucket) ซึ่งต้องเป็นชื่อที่ถูกต้องตามข้อกำหนดของชื่อบักเก็ต AWS
    3. ในกล่อง ARN ของคีย์ KMS ให้ป้อน Amazon Resource Name (ARN) ของคีย์ KMS ที่คุณสร้างใน[ขั้นตอนที่ 2 สร้างบักเก็ต Amazon S3 แล้วตั้งค่าสิทธิ์](#Step2CreateS3Bucket) หมายเลขบัญชีใน ARN ต้องตรงกับหมายเลขบัญชี AWS ที่ระบุไว้โดยต้องจัดเรียงในรูปแบบที่ถูกต้อง (เช่น arn:aws:kms:_<region>_:_<account-id>_:key/_<key-id>_)
5. คลิกส่ง
    
    คอลัมน์สถานะการเชื่อมต่อจะแสดงข้อความ กำลังดำเนินการ เมื่อระบบพยายามทำซ้ำไฟล์ข้อความไปยังบักเก็ต Amazon S3 เพื่อทดสอบการเชื่อมต่อ
    
    หลังจากที่คัดลอกไฟล์ไปยังบักเก็ต Amazon S3 เป้าหมายเรียบร้อยแล้ว คอลัมน์สถานะจะระบุว่าอยู่ระหว่างการตรวจสอบยืนยันและแสดงวิดเจ็ตเพื่ออินพุต ‘เนื้อหาไฟล์ทดสอบ’ คุณอาจต้องรีเฟรชหน้าเพื่อดูอัปเดต

## ตรวจสอบการทำซ้ำไฟล์การรักษาความปลอดภัย

1. ไปที่บักเก็ต Amazon S3 เป้าหมายแล้วค้นหาโฟลเดอร์ที่ขึ้นต้นด้วย siteLuid (ส่วนที่เหลือของชื่อของตัวระบุที่ไม่ซ้ำกันของไซต์)
2. ค้นหาไฟล์ข้อความที่มีชื่อว่า `SECURITY_VERIFICATION_FILE.txt`
3. ดาวน์โหลดและเปิดไฟล์ข้อความ
4. คัดลอกเนื้อหาข้อความภายในไฟล์
5. กลับสู่หน้าการตั้งค่า แล้ววางเนื้อหาข้อความลงในฟิลด์อินพุตเนื้อหาไฟล์ข้อความ แล้วคลิกส่ง
6. หากเนื้อหาที่ส่งนั้นถูกต้อง สถานะการเชื่อมต่อจะเปลี่ยนเป็นทำงานอยู่ โดยตอนนี้ได้เปิดใช้งานบันทึกกิจกรรมแล้ว และข้อมูลจะเริ่มทำซ้ำไปยังบักเก็ต Amazon S3 เป้าหมาย
7. หากเนื้อหาที่ส่งไปนั้นไม่ถูกต้อง ข้อความแสดงข้อผิดพลาดจะปรากฏขึ้น ให้ตรวจสอบว่าได้คัดลอกเนื้อหาอย่างถูกต้องโดยไม่มีตัวอักษรหรือช่องว่างใดๆ เพิ่มเติม

## การแก้ปัญหา

### ไฟล์การตรวจสอบความปลอดภัยไม่ปรากฏขึ้นใช่หรือไม่

- คุณอาจต้องรอประมาณ 15 นาทีเพื่อให้ไฟล์ปรากฏขึ้นในบักเก็ต Amazon S3 เป้าหมายเนื่องจากข้อจำกัดของ Amazon S3
    
    หากสถานะการเชื่อมต่อระบุว่า "กำลังดำเนินการ" หมายความว่าไฟล์ยังคงดำเนินการทำซ้ำอยู่ หากต้องการข้อมูลเพิ่มเติม โปรดดู[การแก้ไขปัญหาการทำซ้ำ](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)ที่เว็บไซต์ AWS
- สถานะการเชื่อมต่อที่ล้มเหลวหมายความไฟล์ไม่สามารถทำซ้ำให้เสร็จสิ้นได้
    
    โปรดยืนยันว่าสิทธิ์ของนโยบายบักเก็ต Amazon S3 และนโยบายของคีย์ AWS Key Management Service (KMS) มีคำสั่งที่เหมาะสม หากต้องการข้อมูลเพิ่มเติม โปรดดูหัวข้อต่อไปนี้ที่เว็บไซต์ AWS
    
    - [การแก้ไขปัญหาเกี่ยวกับการทำซ้ำ](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [การกำหนดค่าการทำซ้ำเมื่อบักเก็ตต้นทางและปลายทางเป็นของบัญชีที่แตกต่างกัน](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [ฉันได้ตั้งค่าการทำซ้ำระหว่างบักเก็ตของฉัน แต่ออบเจ็กต์ใหม่กลับไม่ทำซ้ำ ฉันจะแก้ไขปัญหานี้ได้อย่างไร](https://help.tableau.com/current/online/th-th/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=To troubleshoot objects that aren,object to the source bucket.>)

### การตั้งค่าอื่นๆ ที่จำเป็นสำหรับไฟล์บันทึกเพื่อเข้าถึงบักเก็ต Amazon S3

- บักเก็ต Amazon S3 เปิดใช้งานการควบคุมเวอร์ชันบักเก็ต (ในหัวข้อพร็อพเพอร์ตี้ > การควบคุมเวอร์ชันบักเก็ต)
- บักเก็ต Amazon S3 เปิดใช้งานบล็อกการเข้าถึงสาธารณะทั้งหมด (ในหัวข้อสิทธิ์ > บล็อกการเข้าถึงสาธารณะ (การตั้งค่าบักเก็ต))
- บักเก็ต Amazon S3 มีสิทธิ์ ACL ต่อไปนี้สำหรับ “เจ้าของบักเก็ต” เท่านั้น (ในหัวข้อสิทธิ์ > รายการควบคุมการเข้าถึง (ACL)):
    
    - ออบเจกต์: รายการ, เขียน
    - บักเก็ต ACL: อ่าน, เขียน
- นโยบายสิทธิ์ของคีย์ KMS มีคำสั่งใน[ขั้นตอนที่ 2 สร้างบักเก็ต Amazon S3 แล้วตั้งค่าสิทธิ์](#Step2CreateS3Bucket) ขั้นตอนที่ 2 i. (ในหัวข้อพร็อพเพอร์ตี้ > การเข้ารหัสเริ่มต้น คลิกที่ ARN ในหัวข้อ AWS KMS Key ARN เพื่อไปที่นโยบายคีย์ KMS)
- บักเก็ต Amazon S3 เปิดใช้งานการเข้ารหัสเริ่มต้นและเปิดใช้งานคีย์บักเก็ต (ในหัวข้อพร็อพเพอร์จี้ > การเข้ารหัสเริ่มต้น)
- นโยบายสิทธิ์บักเก็ตของ Amazon S3 (ในหัวข้อสิทธิ์ > นโยบายบักเก็ต) ตรงกับนโยบายในคำแนะนำทุกประการ ตรวจสอบให้แน่ใจว่าคุณได้แทนที่ค่าตัวอย่าง “S3-BUCKET-NAME” ด้วยบักเก็ต Amazon S3 ที่คุณเพิ่งสร้างขึ้น

### การเปลี่ยนแปลงภูมิภาค AWS สำหรับไซต์ในยุโรป - พ็อดไอร์แลนด์

ในช่วงเดือนสิงหาคม 2024 ถึงมีนาคม 2025 ไซต์ Tableau Cloud ได้ถูกย้ายไปยัง [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) ของ Salesforce ในการย้ายดังกล่าว พ็อดในภูมิภาคไอร์แลนด์ได้ย้ายไปยังภูมิภาคเยอรมนี หากไซต์ของคุณอยู่ในพ็อดในภูมิภาคไอร์แลนด์ คุณจะต้องกำหนดค่าบันทึกกิจกรรมใหม่เพื่อใช้บัคเก็ต AWS S3 ในภูมิภาคเยอรมนีที่เป็นภูมิภาคใหม่