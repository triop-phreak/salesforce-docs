---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8c890b7eed134934338eae2313636b899f8b9d0852e72a33f9f7e510633ce97
title: Hyper Query Processing (เบต้า)
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4cbfe5032f3b80e54dab14a674f411ae77c59fce408a4174d7b6dd209815eb4
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Hyper Query Processing (เบต้า)

**หมายเหตุ:** เนื่องจาก Hyper Query Processing เป็นรุ่นเบต้า ชื่อจึงสามารถเปลี่ยนแปลงได้ก่อนเปิดตัวตามปกติ

ขณะนี้ตัวเชื่อมต่อแพลตฟอร์มข้อมูลลูกค้า (CDP) ขับเคลื่อนด้วย Hyper Query Processing Engine โดยรองรับการวิเคราะห์เชิงโต้ตอบด้วยการประมวลผลการค้นหาข้อมูลที่รวดเร็ว และทำให้ประสบการณ์การเชื่อมต่อกับข้อมูลง่ายขึ้นเพื่อการสำรวจข้อมูลที่รวดเร็วขึ้น Hyper Query Processing Engine ช่วยเพิ่มความเร็วในการค้นหาเมื่อทำการค้นหาข้อมูลแพลตฟอร์มข้อมูลลูกค้าจาก Tableau ด้วยการเชื่อมต่อแบบสดและการแยกข้อมูลของ Tableau

> [!IMPORTANT]
> 
> **ฟีเจอร์เบต้า:** Hyper Query Processing รุ่นเบต้ามีฟังก์ชันพิเศษโดยไม่มีค่าใช้จ่าย คุณสามารถเลือกที่จะลองใช้บริการนี้ได้โดยอาศัยดุลยพินิจของคุณแต่เพียงผู้เดียว การใช้บริการรุ่นเบต้าจะอยู่ภายใต้ข้อกำหนดของบริการรุ่นเบต้าที่เกี่ยวข้องซึ่งระบุไว้ใน[ข้อตกลงและข้อกำหนด](https://www.salesforce.com/company/legal/agreements/)

## เปิดใช้งาน Hyper Query Processing ใน Tableau Server

ทำตามขั้นตอนต่อไปนี้เพื่อเปิดใช้งาน Hyper Query Processing

1\. เชื่อมต่อกับ Salesforce CDP

2\. ทำตามคำแนะนำบนหน้าจอเพื่อติดตั้งไดรเวอร์ hyper jdbc

`-Salesforce-cdp-hyper-beta-1.15.0.jar` หรือดาวน์โหลดไฟล์ .jar จาก[ที่นี่](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)

3\. ย้ายไฟล์ที่ดาวน์โหลดไปยังพาธไดเร็กทอรีใดก็ได้ต่อไปนี้ ทั้งนี้ขึ้นอยู่กับระบบของคุณ

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. หลังจากที่คุณย้ายไดรเวอร์ไปยังพาธที่ถูกต้องแล้ว ให้เชื่อมต่ออีกครั้ง ตัวเชื่อมต่อแพลตฟอร์มข้อมูลลูกค้าของคุณจะพร้อมใช้งานใน Tableau Server แล้ว

**หมายเหตุ:** การสนับสนุน Hyper Query Processing จะเป็นรุ่นเบต้า มีให้บริการสำหรับ Tableau Server Tableau Desktop และ Tableau Online จะได้รับการสนับสนุนตั้งแต่เดือนธันวาคม 2022 วันที่เหล่านี้อาจมีการเปลี่ยนแปลงได้

### ดูเพิ่มเติม

- ความช่วยเหลือของ Tableau: [เชื่อมต่อ Tableau Server กับแพลตฟอร์มข้อมูลลูกค้า](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc_cdp.htm)
- ความช่วยเหลือของ Salesforce: [ตั้งค่า Tableau ใน Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- ความช่วยเหลือของ Salesforce: [เปิดใช้งาน Customer Data Platform ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- ความช่วยเหลือของ Salesforce: [การใช้ข้อมูลของ Customer Data Platform ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)