---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e40f117cf7c118d67ef5970e4dad09f5e37c037cd0ad45a85441678ec6e2e5e4
title: ขอบเขตการเข้าถึงสำหรับแอปที่เชื่อมต่อ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/connected_apps_scopes.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/connected_apps_scopes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 859dd18eb0cac9f5c043534878641524cce0d1b36616751502f3e028ad2f76d9
description: Reference of access scopes that authorize REST API methods for connected apps via JWT.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขอบเขตการเข้าถึงสำหรับแอปที่เชื่อมต่อ

ตั้งแต่Tableau Serverเวอร์ชัน 2022.3 โดยการใช้แอปที่เชื่อมต่อของ Tableau คุณจะสามารถเรียกใช้และเข้าถึง REST API ของ Tableau โดยอัตโนมัติผ่านแอปพลิเคชันที่กำหนดเองของคุณในนามของผู้ใช้ Tableau Server ได้ การเข้าถึง REST API is enabled by a JSON Web Token (JWT) ที่กำหนดไว้เป็นส่วนหนึ่งของคำขอเข้าสู่ระบบเริ่มต้น JWT จะต้องมีขอบเขตที่กำหนด REST API ที่พร้อมใช้งานสำหรับแอปพลิเคชันที่กำหนดเองของคุณและผู้ใช้ผ่านแอปที่เชื่อมต่อ

อนุญาตการเข้าถึง REST API โดยใช้แอปที่เชื่อมต่อเพื่อ:

- เพิ่มระดับการรักษาความปลอดภัย—การใช้ JWT เป็นโทเค็นตัวส่งจะมีความปลอดภัยในตัวมากกว่าการจัดเก็บและการจัดเก็บรหัสผ่านผู้ใช้ที่มีสิทธิ์ของผู้ดูแลผ่านไฟล์ .env ในที่เก็บข้อมูลลับ
- เพิ่มประสิทธิภาพ—การใช้ JWT เป็นโทเค็นตัวส่งจะช่วยให้การเลียนแบบกับคำขอหนึ่งไปยังเอนด์พอยต์การเข้าสู่ระบบทำได้ง่ายขึ้นแทนการใช้คำขอสองรายการ
- ขยายและทำให้เป็นงานอัตโนมัติสำหรับการรวมกับ Tableau ที่ซับซ้อนและการค้นหาส่วนหลัง—เช่น การเรียกดูเนื้อหาแบบไดนามิกและการกรองขั้นสูง

## การดำเนินการขอบเขต

แอปที่เชื่อมต่อใช้ขอบเขตที่อนุญาตการเข้าถึงเนื้อหาหรือการดำเนินการดูแลระบบผ่าน[เมธอด REST API ที่รองรับการรับรองสิทธิ์ของ JWT](#scopes) (ด้านล่าง) ขอบเขตเป็นสตริงที่คั่นด้วยโคลอนที่เริ่มต้นด้วยเนมสเปซ `tableau` ตามด้วยทรัพยากร Tableau ที่ได้รับอนุญาตการเข้าถึง เช่น `datasources` และลงท้ายด้วยการดำเนินการที่ได้รับอนุญาตบนทรัพยากร เช่น `update`

การดำเนินการที่ขอบเขตสามารถทำได้มีดังต่อไปนี้

- `create`
- `read`
- `run`
- `update`
- `download`
- `delete`

ตัวอย่างเช่น ขอบเขตที่อนุญาตให้แอปพลิเคชันที่กำหนดเองเรียกใช้เมธอด [อัปเดตแหล่งข้อมูล](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_data_sources.htm#update_data_source) จะมีลักษณะดังนี้ `tableau:datasources:update`

## ประเภทขอบเขต

ประเภทของขอบเขตที่คุณใช้จะขึ้นอยู่กับเนื้อหาหรือการดำเนินการดูแลระบบที่คุณต้องการเปิดใช้งาน โดยทั่วไปแล้ว ขอบเขตจะจัดอยู่ในประเภทใดประเภทหนึ่งต่อไปนี้ ได้แก่ การอ่านเนื้อหา รายบุคคล ไวลด์การ์ด และข้ามหมวดหมู่

- **ขอบเขตการอ่านเนื้อหา:** ขอบเขตการอ่านเนื้อหา `tableau:content:read` จะเปิดใช้งานเมธอด GET ที่รองรับสำหรับเนื้อหาของ Tableau เมื่อคุณใช้ขอบเขตนี้ คุณจะเปิดใช้งานการดำเนินการข้ามหมวดหมู่ REST API หากกล่าวให้เฉพาะเจาะจงอย่างยิ่ง เมื่อใช้ขอบเขตนี้ คุณสามารถเปิดใช้งานเมธอด GET สำหรับแหล่งข้อมูล เมตริก มุมมอง เวิร์กบุ๊ก โปรเจ็กต์ และไซต์ได้ ตั้งแต่ Tableau Server 2023.3 คุณยังระบุขอบเขตนี้ใน JWT ที่จะใช้เพื่อสร้างโทเค็นข้อมูลเข้าสู่ระบบเพื่อใช้กับ [API เมตาดาต้า](https://help.tableau.com/current/api/metadata_api/th-th/docs/meta_api_auth.html)อีกด้วย ตั้งแต่ Tableau Server 2025.1 เป็นต้นไป คุณยังระบุขอบเขตนี้ใน JWT ที่จะใช้เพื่อสร้างโทเค็นข้อมูลเข้าสู่ระบบเพื่อใช้กับ [บริการข้อมูล VizQL](https://help.tableau.com/current/api/vizql-data-service/th-th/index.html) ได้อีกด้วย
    
    **หมายเหตุ:** หากต้องการเปิดใช้งานเมธอด GET สำหรับการดำเนินการดูแลระบบ เช่น ผู้ใช้และกลุ่ม คุณสามารถใช้ขอบเขตรายบุคคลได้
- **ขอบเขตรายบุคคล:** หากต้องการเปิดใช้งานเนื้อหาและการดำเนินการดูแลระบบที่รองรับ คุณสามารถใช้ขอบเขตรายบุคคลได้ โดยทั่วไปแล้ว ขอบเขตรายบุคคลจะเชื่อมโยงกับเมธอดเดียวและหมวดหมู่ REST API
    
    ตัวอย่าง:
    
    - หากต้องการเปิดใช้การดำเนินการเผยแพร่หรืออัปเดตแหล่งข้อมูล คุณสามารถใช้ขอบเขตรายบุคคล `tableau:datasources:create` หรือ `tableau:datasources:update` ตามลำดับได้
    - สำหรับการดำเนินการดูแลระบบ เช่น เพิ่มหรือลบผู้ใช้ คุณสามารถใช้ขอบเขตรายบุคคล`tableau:users:create` หรือ `tableau:users:delete` ตามลำดับได้
    
    **หมายเหตุ:** มีขอบเขตรายบุคคลบางรายการที่สามารถเปิดใช้งานการดำเนินการข้ามหมวดหมู่ REST API ได้ ตัวอย่างเช่น `tableau:views:download` จะเปิดใช้งานการดำเนินการในหมวดหมู่ REST API ของข้อมูลมุมมองและเวิร์กบุ๊ก
- **[ขอบเขตไวลด์การ์ด:](#wildcard)** สำหรับบางขอบเขต คุณสามารถแทนที่การดำเนินการด้วยอักขระไวลด์การ์ด (\*) เพื่อเปิดใช้งานการดำเนินการที่รองรับภายในหมวดหมู่ REST API ที่เฉพาะเจาะจงได้
    
    ตัวอย่าง:
    
    - คุณสามารถใช้ขอบเขตไวลด์การ์ด `tableau:projects:*` เพื่อเปิดใช้งานการสร้าง การลบ การอัปเดตการดำเนินการในหมวดหมู่ REST API ของโปรเจ็กต์ได้
    - คุณสามารถใช้ขอบเขตไวลด์การ์ด `tableau:users:*` เพื่อเปิดใช้งานการรับ/แสดงรายการ การเพิ่ม การลบ การอัปเดตการดำเนินการในหมวดหมู่ REST API ของผู้ใช้ได้
    - คุณสามารถใช้ขอบเขตไวลด์การ์ด `tableau:tasks:*` เพื่อเปิดใช้งานการรับ/แสดงรายการ การเพิ่ม การลบ การอัปเดต และการเรียกใช้การดำเนินการของหมวดหมู่ REST API สำหรับการแยกข้อมูลและการสมัครใช้บริการได้ นอกจากนี้ ขอบเขตนี้ยังเปิดใช้งานการอัปเดตแหล่งข้อมูล (หากแยก) และอัปเดตเวิร์กชีต
- **[ขอบเขตข้ามหมวดหมู่:](#cross)** นอกเหนือจากขอบเขตการอ่านเนื้อหาแล้ว ยังมีขอบเขตเพิ่มเติมอีกสองสามขอบเขตที่หากใช้ จะเปิดใช้งานการดำเนินการที่รองรับในหมวดหมู่ REST API ต่างๆ
    
    ตัวอย่าง:
    
    - ถ้าใช้ขอบเขต `tableau:tasks:run` คุณจะเปิดใช้งานการดำเนินการในหมวดหมู่ REST API ของแหล่งข้อมูลและเวิร์กบุ๊ก
    - ถ้าใช้ขอบเขต `tableau:views:download` คุณจะเปิดใช้งานการดำเนินการในหมวดหมู่ REST API ของมุมมองข้อมูลและเวิร์กบุ๊ก
    - ถ้าใช้ขอบเขตสิทธิ์ เช่น `tableau:permissions:update` หรือ `tableau:permissions:delete` คุณจะเปิดใช้งานการดำเนินการในหมวดหมู่ REST API ของแหล่งข้อมูล เวิร์กบุ๊ก และโปรเจ็กต์

## สรุปของวิธีการอนุญาตการเข้าถึง REST API

รายการต่อไปนี้ให้สรุปขั้นตอนในการส่งคำขอการเข้าถึง REST API ผ่าน JWT:

1. **สร้างแอปที่เชื่อมต่อp** โดยใช้วิธีใดวิธีหนึ่งดังต่อไปนี้:
    - [กำหนดค่าแอปที่เชื่อมต่อกับ Direct Trust](https://help.tableau.com/current/server-linux/th-th/connected_apps_direct.htm)
    - [กำหนดค่าแอปที่เชื่อมต่อกับการพิทักษ์ OAuth 2.0](https://help.tableau.com/current/server-linux/th-th/connected_apps_eas.htm)
2. **สร้าง JWT ที่ถูกต้อง**—ที่รันไทม์ แอปพลิเคชันที่กำหนดเองของคุณจะสร้าง JWT ที่ถูกต้องซึ่งกำหนดค่าพร้อมกับขอบเขตที่คุณได้ใส่ไว้
3. **สร้างคำขอ[เข้าสู่ระบบ](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_authentication.htm#sign_in)**—แอปพลิเคชันที่กำหนดเองของคุณจะสร้างคำขอ “เข้าสู่ระบบ” โดยใช้ JWT เพื่อส่งกลับโทเค็นข้อมูลเข้าสู่ระบบ Tableau และ ID ไซต์ (LUID)
4. **ใช้โทเค็นการเข้าถึง Tableau ในคำขอต่อจากนั้น**—ในการเรียกใช้ REST API ต่อจากนั้น ใช้ 1) โทเค็นข้อมูลเข้าสู่ระบบ Tableau เป็นค่าส่วนหัว [`X-Tableau-Auth`](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#using_auth_token) และ 2) ID ไซต์ (LUID) ใน URI ของคำขอ

### ตัวอย่าง

ตัวอย่างเช่น สมมติว่าคุณสร้างแอปที่เชื่อมต่อโดยใช้ Direct Trust โดยการใช้ Direct Trust แอปพลิเคชันที่กำหนดเองของคุณที่เรียกใช้ REST API จะสร้าง JWT ที่ถูกต้องโดยใช้ ID ไคลเอ็นต์และข้อมูลลับไคลเอ็นต์ที่สร้างโดยแอปที่เชื่อมต่อ

**ขอบเขตใน JWT**

เพื่ออนุญาตการเข้าถึง REST API ได้สำเร็จ JWT ยังจะต้องมีขอบเขตที่กำหนดความสามารถของ REST API ตัวอย่างเช่น เมื่อต้องการเปิดใช้งานเมธอดที่เกี่ยวข้องกับแหล่งข้อมูลหลายเมธอด คุณควรรวมขอบเขตต่อไปนี้ลงใน JWT:

`"tableau:content:read","tableau:datasources:create","tableau:datasources:update","tableau:datasources:download","tableau:tasks:run"`

หรือ

`"tableau:content:read","tableau:datasources:*","tableau:tasks:run"`

**หมายเหตุ:** ต้องส่งผ่านค่าขอบเขตเป็นประเภทรายการ

**URI คำขอเข้าสู่ระบบ**

ในการเรียกใช้ REST API แอปพลิเคชันที่กำหนดเองของคุณจะต้องส่งคำขอ “เข้าสู่ระบบ” เพื่อสร้างโทเค็นข้อมูลเข้าสู่ระบบ Tableau ก่อน

```
POST https://myco/api/3.17/auth/signin
```

**เนื้อความของคำขอ**

เพื่ออนุญาตการเข้าถึง REST API โดยใช้ JWT เนื้อความของคำขอเข้าสู่ระบบจะต้องมี JWT ที่ถูกต้องอย่างในตัวอย่างด้านล่าง

```
<tsRequest>
   <credentials jwt="eyJpc3MiOiI4ZTFiNzE3Mi0zOWMzLTRhMzItODg3ZS1mYzJiNDExOWY1NmQiLCJhbGciOiJIUzI1NiIsImtpZCI6ImIwMTE1YmY5LTNhNGItNGM5MS1iMDA5LWNmMGMxNzBiMWE1NiJ9.eyJhdWQiOiJ0YWJsZWF1Iiwic3ViIjoicm1vaGFuQHRhYmxlYXUuY29tIiwic2NwIjpbInRhYmxlYXU6c2l0ZXM6cmVhZCJdLCJpc3MiOiI4ZTFiNzE3Mi0zOWMzLTRhMzItODg3ZS1mYzJiNDExOWY1NmQiLCJleHAiOjE2NDg2Njg0MzksImp0aSI6IjY1ZWFmMmYxLTNmZTgtNDc5Ny1hZmRiLTMyODMzZDVmZGJkYSJ9.mUv2o4gtBTrMVLEXY5XTpzDQTGvfE2LGi-3O2vdGfT8">
    <site contentUrl="mycodotcom"/>
   </credentials>
</tsRequest>
```

**เนื้อความการตอบกลับ**

คำขอ “เข้าสู่ระบบ” จะสร้างเนื้อความการตอบกลับซึ่งรวมโทเค็นข้อมูลเข้าสู่ระบบ Tableau

```
<tsResponse>
   <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
    <site id="9a8b7c6d5-e4f3-a2b1-c0d9-e8f7a6b5c4d" contentUrl=""/>
    <user id="9f9e9d9c-8b8a-8f8e-7d7c-7b7a6f6d6e6d" />
   </credentials>
</tsResponse>
```

หลังจากสร้างโทเค็นข้อมูลเข้าสู่ระบบ Tableau แล้ว ให้เพิ่มส่วนหัวของคำขอ REST API ที่ตามมาทั้งหมด

**ส่วนหัว**

X-Tableau-Auth:12ab34cd56ef78ab90cd12ef34ab56cd

คำขอ REST API ในภายหลังทั้งหมดที่ใช้โทเค็นการเข้าถึง Tableau จะถูกผูกโยงโดยขอบเขตใน JWT

## เมธอด REST API ที่รองรับการรับรองสิทธิ์ของ JWT

ขอบเขตสำหรับแอปที่เชื่อมต่อจะให้สิทธิ์แอปพลิเคชันที่กำหนดเองของคุณเข้าถึงความสามารถของ Tableau REST API ในนามของผู้ใช้

### วิธีการค้นหาขอบเขต

คุณสามารถค้นหาขอบเขตที่จำเป็นสำหรับเมธอดที่รองรับ JWT ได้ในบล็อกพร็อพเพอร์ตี้ในความช่วยเหลือเกี่ยวกับ [Tableau REST API](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api.htm) หากขอบเขตไม่อยู่ในบล็อกพร็อพเพอร์ตี้ของเมธอด JWT จะไม่สามารถควบคุมการเข้าถึงเมธอดนั้นได้

ตัวอย่างเช่น ขอบเขตที่อนุญาตให้คุณเรียกใช้เมธอด[ค้นหาไซต์](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_site.htm#query_site)ใน Tableau REST API คือ `tableau:sites:read`

**หมายเหตุ:**

- รองรับทั้งวิธีการ[เข้าสู่ระบบ](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_authentication.htm#sign_in)และ[ออกจากระบบ](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_authentication.htm#sign_out)โดยการให้สิทธิ์ JWT แต่ไม่กำหนดให้มีขอบเขตที่จะใช้ เริ่มตั้งแต่Tableau Server 2023.3
- สำหรับขอบเขตที่รองรับโดย API ฝังตัว เวอร์ชัน 3 ให้ดูที่บทความหนึ่งใดต่อไปนี้:
    - [กำหนดค่าแอปที่เชื่อมต่อกับ Direct Trust](https://help.tableau.com/current/server-linux/th-th/connected_apps_direct.htm)
    - [กำหนดค่าแอปที่เชื่อมต่อกับการพิทักษ์ OAuth 2.0](https://help.tableau.com/current/server-linux/th-th/connected_apps_eas.htm)
- ตั้งแต่ Tableau Server 2025.3 เป็นต้นไป ชุดย่อยของขอบเขตที่แสดงยังรองรับการให้สิทธิ์ REST API ผ่านโทเค็นการเข้าถึงแบบรวม (UAT) ซึ่งหมายความว่าแอปที่เชื่อมต่อและขอบเขต UAT จะเหมือนกัน

### ประเภทขอบเขต

#### เกี่ยวกับขอบเขตไวด์การ์ด (\*)

ขอบเขตไวด์การ์ดใช้อักขระไวด์การ์ด (\*) แทนการดำเนินการเฉพาะ เพื่อเปิดใช้งานการดำเนินการที่รองรับหลายรายการภายในหมวดหมู่ Tableau REST API ที่ระบุ

#### ตัวอย่าง

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 25%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 75%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">การกำหนดขอบเขต</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">เปิดใช้งานเมธอดแล้ว</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:datasources:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดสร้าง อัปเดต และอัปเดตแหล่งข้อมูลการเชื่อมต่อ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:metrics:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานการดำเนินการค้นหา การอัปเดต และการลบเมตริก</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:workbooks:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานการดำเนินการเผยแพร่ การอัปเดต การดาวน์โหลด และการแสดงภาพตัวอย่างเวิร์กบุ๊ก</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:groups:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานการดำเนินการค้นหา การอัปเดต และการลบกลุ่ม</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:projects:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดสร้าง ลบ และอัปเดตโปรเจกต์</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:users:*</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดสร้างรับ/แสดงรายการ เพิ่ม ลบ และอัปเดตผู้ใช้</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tableau:tasks:*</code><p><b>หมายเหตุ:</b> ขอบเขตนี้ยังเป็นแบบข้ามหมวดหมู่ด้วย</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">เปิดใช้งานเมธอดรับ/แสดงรายการ เพิ่ม ลบ อัปเดต และเรียกใช้สำหรับทาสก์แยกข้อมูลและสมัครใช้บริการ<p>เปิดใช้งานเมธอดอัปเดตสำหรับแหล่งข้อมูลสำหรับเวิร์กบุ๊ก</p></td></tr></tbody></table>

#### เกี่ยวกับขอบเขตแบบข้ามหมวดหมู่

ขอบเขตแบบข้ามหมวดหมู่เปิดใช้งานการดำเนินการที่รองรับหลายรายการในหมวดหมู่ Tableau REST API หลายรายการ

#### ตัวอย่าง

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 25%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 75%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">การกำหนดขอบเขต</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">เปิดใช้งานเมธอดแล้ว</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:content:read</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดอ่าน/แสดงรายการสำหรับเนื้อหา Tableau รวมถึงแหล่งข้อมูล เมตริก มุมมอง เวิร์กบุ๊ก โปรเจกต์ และไซต์</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:tasks:run</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดเรียกใช้สำหรับแหล่งข้อมูล เวิร์กบุ๊ก และการแยกข้อมูล</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tableau:views:download</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เปิดใช้งานเมธอดดาวน์โหลดเพื่อดูข้อมูลและเวิร์กบุ๊ก</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tableau:tasks:*</code><p><b>หมายเหตุ:</b> ขอบเขตนี้เป็นไวด์การ์ดด้วย</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">เปิดใช้งานเมธอดรับ/แสดงรายการ เพิ่ม ลบ อัปเดต และเรียกใช้สำหรับทาสก์แยกข้อมูลและสมัครใช้บริการ<p>เปิดใช้งานเมธอดอัปเดตสำหรับแหล่งข้อมูลสำหรับเวิร์กบุ๊ก</p></td></tr></tbody></table>

## แก้ปัญหาขอบเขต

### 401001 - ข้อผิดพลาดในการเข้าสู่ระบบ

หากคุณพบข้อผิดพลาด 401001 เนื้อหาการตอบกลับ**เข้าสู่ระบบ**จะถูกต่อท้ายด้วยรหัสข้อผิดพลาดเฉพาะแอปที่เชื่อมต่อเพิ่มเติมต่อไปนี้: 16, 10084 หรือ 10085

ตัวอย่างเช่น ในเนื้อหาการตอบกลับต่อไปนี้ "10084" คือรหัสข้อผิดพลาดของแอปที่เชื่อมต่อซึ่งคุณสามารถใช้เพื่อช่วยแก้ปัญหาเกี่ยวกับการเข้าสู่ระบบ Tableau Server โดยใช้ JWT สำหรับการตรวจสอบสิทธิ์ REST API

<error code="401001">  
  "summary": "Signin Error",
  "detail": "Error signing in to Tableau Cloud (10084)"
</error>

เพื่อช่วยแก้ไขปัญหา โปรดดูคำอธิบายของรหัสข้อผิดพลาดที่เกี่ยวข้องและสาเหตุที่เป็นไปได้

- **16: ไม่พบผู้ใช้** — ข้อผิดพลาดนี้อาจเกิดขึ้นได้เนื่องจาก "`sub` " ไม่ถูกต้อง (ชื่อผู้ใช้) ถูกระบุ

- **10084: ไม่สามารถแยกวิเคราะห์โทเค็นการเข้าถึง** — ข้อผิดพลาดนี้อาจเกิดขึ้นได้จากสาเหตุต่อไปนี้:
    
    - JWT ไม่ถูกต้องหรือมีปัญหาที่ไม่คาดคิด
    - "`aud` " ไม่ถูกต้อง (กลุ่มเป้าหมาย) ถูกระบุ
    - เพื่อความไว้วางใจโดยตรง มีปัญหาในการลงนามข้อมูลลับ
- **10085: ไม่สามารถดึงข้อมูลลับเพื่อตรวจสอบลายเซ็นสำหรับ ID ไคลเอ็นต์** — ข้อผิดพลาดนี้อาจเกิดขึ้นได้จากสาเหตุต่อไปนี้:
    
    - ID ไคลเอ็นต์ไม่ถูกต้องใน "`iss` " ถูกระบุ
    - เพื่อความเชื่อถือโดยตรง "`kid` " ไม่ถูกต้อง (ID ข้อมูลลับ) ถูกระบุ
    - สำหรับEAS ไม่สามารถดึงข้อมูลคีย์จาก JWKSource ได้

### 401002 - ข้อผิดพลาดการเข้าถึงที่ไม่ได้รับอนุญาต

หากคุณพบข้อผิดพลาด 401002 และยืนยันว่าคุณมีสิทธิ์ที่เหมาะสมในการส่งคำขอ ตรวจสอบให้แน่ใจว่าขอบเขตที่รวมอยู่ใน JWT นั้นถูกต้องและตรงกับคำขอที่คุณพยายามสร้าง สำหรับรายการปลายทางและขอบเขตที่รองรับ โปรดดูส่วน[เมธอด REST API ที่รองรับการรับรองสิทธิ์ของ JWT](#scopes) ด้านบน