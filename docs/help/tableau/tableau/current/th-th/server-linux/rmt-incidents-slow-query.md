---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b950c8eea6485d37c11384e8f471fbb9023be01e449f39ca4bbedd9c73df07c
title: การค้นหาที่ช้า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31bfeded1be5e5fcd9a1e08ca193246a9b997a28f93a16013cd6f992f3e66549
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เหตุการณ์การค้นหาที่ช้า

เหตุการณ์_การค้นหาที่ช้า_จะถูกทริกเกอร์เมื่อใช้เวลานานเกินไปในการหาข้อมูลใดๆ ตามค่าเริ่มต้น เหตุการณ์การค้นหาที่ช้าจะทริกเกอร์คำเตือนหากใช้เวลาในการดำเนินการค้นหาข้อมูลใดๆ ใช้เวลาอย่างน้อย 30 วินาที

คุณสามารถกำหนดค่าเกณฑ์ด้วยการใช้อินเทอร์เฟซเว็บของเซิร์ฟเวอร์ RMT หรืออัปเดตไฟล์การกำหนดค่า `config.json`

วิธีการกำหนดเกณฑ์ของเหตุการณ์การค้นหาที่ช้า ให้ไปที่เมนู**ผู้ดูแลระบบ** แล้วเลือก**การกำหนดค่า** และไปที่แท็บ**เหตุการณ์**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>คีย์</th><th>จำเป็นหรือไม่</th><th>คำอธิบาย</th></tr></thead><tbody><tr><td><b>ความรุนแรง</b></td><td>จำเป็น</td><td><p>ดูที่ <a href="https://help.tableau.com/current/server-linux/th-th/rmt-incidents-index-incidents.htm#incident-severity-levels">ระดับความรุนแรงของเหตุการณ์</a></p></td></tr><tr><td><b>ระยะเวลา</b></td><td>จำเป็น</td><td>ระยะเวลาขั้นต่ำของการค้นหาที่จะพิจารณาว่าช้า ค่าเป็นหน่วยวินาที</td></tr></tbody></table>

ตัวอย่างส่วนย่อย `config.json` ที่กำหนดค่าเหตุการณ์การค้นหาที่ช้า:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

เหตุการณ์การค้นหาที่ช้านี้จะทริกเกอร์หากใช้เวลาในการดำเนินการค้นหาข้อมูลใช้เวลาอย่างน้อย 45 วินาที

เหตุการณ์สามารถกำหนดค่าต่อสภาพแวดล้อมได้ ตัวอย่างเช่น สำหรับสภาพแวดล้อมที่ตัวระบุเป็น “สภาพแวดล้อมที่พักข้อมูล” เพื่อทริกเกอร์คำเตือนเมื่อการค้นหาข้อมูลใช้เวลาดำเนินการเกิน 30 นาที การกำหนดค่าจะเป็น:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| คีย์ | ประเภทข้อมูล | จำเป็นหรือไม่ | คำอธิบาย |
| --- | --- | --- | --- |
| `counter` | สตริง | จำเป็น | เหตุการณ์การค้นหาที่ช้าใช้ตัวระบุ `DataQueryDuration` |
| `severity` | สตริง | ไม่บังคับ | ดูที่ [ระดับความรุนแรงของเหตุการณ์](https://help.tableau.com/current/server-linux/th-th/rmt-incidents-index-incidents.htm#incident-severity-levels) ค่าเริ่มต้น: `Warning` |
| `threshold` | หมายเลข | จำเป็น | ระยะเวลาขั้นต่ำของการค้นหาที่จะพิจารณาว่าช้า ค่าเป็นหน่วยมิลลิวินาที |

## ใครสามารถดำเนินการนี้ได้บ้าง

Resource Monitoring Toolผู้ดูแลระบบResource Monitoring Tool หรือผู้ใช้ ที่มีบทบาท **การจัดการเซิร์ฟเวอร์/สภาพแวดล้อม**