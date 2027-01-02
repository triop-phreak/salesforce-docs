---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a9bcbdf6b4a38887ae7dfcbb25000c7300b47ff2ac0dea66a64d2289ab22aef
title: สร้างพาเล็ตสีที่กำหนดเอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 005cf425d24d18e18d2e47b7caa001cc552fb8b053b164b7ec22fe961f30d4c0
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างพาเล็ตสีที่กำหนดเอง

Tableau Desktop มาพร้อมกับพาเล็ตสีที่ออกแบบไว้ล่วงหน้ามากมายซึ่งมีประสิทธิภาพในการแสดงข้อมูลเป็นภาพ คุณยังมีตัวเลือกในการสร้างและใช้พาเล็ตสีที่คุณกําหนดเองได้ ซึ่งอาจเป็นประโยชน์ในการสร้างแบรนด์

ใน Tableau เวอร์ชัน 2025.3 ขึ้นไป คุณสามารถสร้างพาเล็ตสีที่กําหนดเองได้โดยตรงในโฟลว์งานของคุณใน Tableau Desktop ใน Tableau Desktop เวอร์ชันก่อนๆ คุณสามารถสร้างพาเล็ตสีที่กําหนดเองได้โดยแก้ไขไฟล์ Preferences.tps ที่ติดตั้งมาพร้อมกับ Tableau เวอร์ชันที่คุณใช้งาน

ใน Tableau เวอร์ชัน 2026.1 หรือใหม่กว่า ผู้ใช้บนไซต์ที่เปิดใช้งาน Tableau Agent สามารถสร้างพาเล็ตสีที่กำหนดเองได้โดยใช้คำอธิบายในภาษาที่เป็นธรรมชาติ ตัวอย่างเช่น คุณสามารถขอให้ Tableau Agent สร้างพาเล็ตสีตามธีมเฉพาะได้ เช่น "พระอาทิตย์ขึ้น"

Tableau มีพาเล็ตสี 3 ประเภท:

แบ่งตามหมวดหมู่: สําหรับฟิลด์แบบแยกกันโดยไม่มีการเรียงลําดับ (เช่น ชื่อผลิตภัณฑ์และหมวดหมู่) ให้กําหนดสีที่ไม่ซ้ำกันให้กับแต่ละรายการ

แบบสีแตกต่างกัน: สําหรับฟิลด์แบบต่อเนื่อง ให้ใช้สีที่ตัดกันสองสีที่แผ่กระจายออกมาจากจุดกึ่งกลางที่เป็นกลาง (เช่น สีขาวหรือสีเทาอ่อน) เพื่อแสดงข้อมูลเชิงปริมาณที่มีค่าบวกและค่าลบ หรือการเบี่ยงเบนจากเส้นฐาน ความเข้มของสีหมายถึงขนาด

ตามลําดับ: สําหรับฟิลด์แบบต่อเนื่อง ให้ใช้สีเดียวที่มีความเข้มต่างกันเพื่อแสดงช่วงของค่าเชิงปริมาณ เหมาะสําหรับข้อมูลที่มีการเปลี่ยนแปลงอย่างต่อเนื่องตามธรรมชาติ (เช่น ต่ำไปสูง เป็นบวกทั้งหมดหรือเป็นลบทั้งหมด)

## สร้างพาเล็ตสีที่กําหนดเองโดยตรงในเวิร์กบุ๊ก Tableau (Tableau เวอร์ชัน 2025.3 ขึ้นไป)

ใน Tableau Desktop คุณสามารถสร้างพาเล็ตสีที่กําหนดเองได้ 2 วิธี วิธีที่ใช้บ่อยที่สุดคือผ่านกล่องการเข้ารหัสสีบนการ์ดเครื่องหมาย หรือผ่านเมนูจัดรูปแบบเวิร์กบุ๊ก ซึ่งเข้าถึงได้ผ่านทางแถบเครื่องมือ

### เข้าถึงพาเล็ตสีที่กําหนดเองผ่าน “สี” บนการ์ดเครื่องหมาย

บนเวิร์กชีต Tableau ให้ลากแล้ววางฟิลด์ลงบนสีบนการ์ดเครื่องหมาย

เลือกสีบนการ์ดเครื่องหมาย

เลือกแก้ไขสี...  
![ตัวเลือก “แก้ไขสี” จากการ์ดเครื่องหมาย](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_EditColors.png)  

ในกล่องโต้ตอบ “แก้ไขสี” ให้ขยายรายการดรอปดาวน์ของพาเล็ตสี เลื่อนลงมาด้านล่างและเลือกสร้างพาเล็ตสีที่กําหนดเอง

#### สร้างพาเล็ตสีที่กําหนดเองด้วย Tableau Agent (Tableau เวอร์ชัน 2026.1 ขึ้นไป)

หากไซต์ของคุณเปิดใช้งาน Tableau Agent คุณสามารถสร้างพาเล็ตสีที่กำหนดเองได้โดยใช้พรอมต์ในภาษาที่เป็นธรรมชาติ

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับการเชื่อมต่อไซต์กับ Tableau Agent โปรดดู[สร้างมุมมองและสำรวจข้อมูลด้วย Tableau Agent](https://help.tableau.com/current/pro/desktop/th-th/desktop_einstein.htm#get-started-with-tableau-agent)

1. โปรดทำตามขั้นตอนเพื่อสร้างพาเล็ตที่กำหนดเอง

1. ในกล่องโต้ตอบ “สร้างพาเล็ตที่กำหนดเอง” ให้เลือกสร้างอัตโนมัติ
2. อธิบายพาเล็ตที่คุณต้องการเพิ่มโดยใช้ภาษาที่เป็นธรรมชาติ ตัวอย่างเช่น "พระอาทิตย์ขึ้นเหนือภูเขา"
3. เลือกสร้างพาเล็ต

Tableau จะสร้างสวอตช์สีโดยอัตโนมัติตามคำอธิบายพาเล็ต คุณสามารถเรียงลำดับตัวอย่างใหม่ได้โดยการลากและวาง หรือลบสวอตช์ออกจากพาเล็ตโดยวางเมาส์เหนือพาเล็ตแล้วคลิกไอคอน "X" ที่ปรากฏขึ้น ทำซ้ำขั้นตอนที่ 2 ถึง 4 ที่อธิบายไว้เพื่อผนวกสวอตช์ใหม่เข้ากับเซตที่มีอยู่

1. เมื่อคุณสร้างสวอตช์เสร็จแล้ว ให้เลือกเพิ่มสวอตช์  
      
    ![กล่องโต้ตอบ “สร้างสวอตช์อัตโนมัติ” ในเวิร์กโฟลว์สร้างพาเล็ตที่กำหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/formatting_colorpalette_AI.png)
2. ตั้งชื่อพาเล็ตสีที่กำหนดเอง
3. กดบันทึก

##### เคล็ดลับในการสร้างพาเล็ตสีด้วย Tableau Agent

เพื่อให้ได้ผลลัพธ์ที่ดีที่สุดเมื่อสั่งให้ Tableau Agent สร้างพาเล็ตสีที่กำหนดเอง ให้ทำตามคำแนะนำเหล่านี้

- **อธิบายให้ชัดเจนและเฉพาะเจาะจง:** แทนที่จะใช้คำเดียว ให้อธิบายธีมหรือชุดสีโดยละเอียดในพรอมต์ของคุณเพื่อให้ Agent มีบริบทเพิ่มเติม
- **เน้นใช้ภาษาที่บรรยายภาพ**: ตรวจสอบว่าคำขอของคุณใช้ภาษาที่เกี่ยวข้องโดยตรงกับสีและหลีกเลี่ยงคำอธิบายที่คลุมเครือ
- **ระวังขีดจำกัดจำนวนอักขระ:** พรอมต์จำกัดความยาวสูงสุดที่ 1,024 อักขระ
- **ยืนยันสิทธิ์การเข้าถึง**: ฟีเจอร์ Tableau Agent พร้อมใช้งานเฉพาะบนไซต์ที่เปิดใช้งาน Agent เมื่อคุณเข้าสู่ระบบเท่านั้น หากคุณพบข้อผิดพลาดในการเข้าถึง โปรดติดต่อผู้ดูแลของคุณเพื่อยืนยันว่าฟีเจอร์นี้เปิดใช้งานสำหรับไซต์ของคุณและคุณเข้าสู่ระบบอย่างถูกต้อง

**หมายเหตุการตรวจสอบที่สำคัญ:** ตรวจสอบพาเล็ตที่สร้างโดย AI ก่อนเพิ่มเสมอ พาเล็ตเหล่านี้อาจไม่เป็นไปตามมาตรฐานการช่วยเหลือพิเศษ ข้อกำหนดด้านคอนทราสต์สี หรือหลักเกณฑ์ด้านเครื่องหมายการค้าเฉพาะเจาะจงโดยอัตโนมัติ ตรวจสอบให้แน่ใจว่าสวอตช์ตรงตามความต้องการด้านการสร้างแบรนด์และการแสดงผลของคุณ

#### สร้างพาเล็ตสีที่กำหนดเองที่แบ่งตามหมวดหมู่

พาเล็ตสีที่แบ่งหมวดหมู่ประกอบด้วยสีที่แตกต่างกันมากมายซึ่งสามารถกำหนดให้กับมิติข้อมูลแบบแยกกันได้ ตัวอย่างเช่น เมื่อมีการวางมิติข้อมูลแบบแยกกัน เช่น Region บนการ์ดสี Tableau จะใช้คําอธิบายสีที่แบ่งตามหมวดหมู่  
![สร้างกล่องโต้ตอบพาเล็ตที่กําหนดเองสําหรับพาเล็ตสีที่แบ่งตามหมวดหมู่](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_CreateCategorical.png)  

1. ตั้งชื่อพาเล็ตสีที่กําหนดเอง
2. เลือกว่าคุณต้องการสร้างพาเล็ตจากพาเล็ตสีที่โหลดไว้ล่วงหน้าหรือไม่เลือกพาเลตใดเลย
3. เลือกวางสวอตช์ เพื่อป้อนรหัสฐานสิบหกหรือค่า RGB หลายค่า หรือเลือกเพิ่มสวอตช์ เพื่อเพิ่มทีละสี

จากกล่องโต้ตอบ “เพิ่มสวอตช์” คุณสามารถทําสิ่งต่อไปนี้ได้:

- เลือกสีจากพาเล็ตสีเข้มหรือสีอ่อน
- ป้อนรหัสฐานสิบหก
- เลือกเครื่องหมายบวกเพื่อเพิ่มสีจากเครื่องมือเลือกสีของระบบ  
      
    ![เพิ่มกล่องโต้ตอบสีที่เปิดขึ้นเมื่อคุณเลือกเพิ่มสวอตช์](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_AddColorSwatch.png)

จากกล่องโต้ตอบเครื่องมือเลือกสี คุณสามารถทําสิ่งต่อไปนี้ได้:

- ป้อนรหัสฐานสิบหก
- ป้อนค่า Red/Green/Blue (RBG) และ Hue/Saturation/Value (HSV)
- เลือกสีจากสเปกตรัมของเครื่องมือเลือกสี  
    ![](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_ColorPicker.png)

1. เลือกตกลง
2. เพิ่มสวอตช์ต่อไปจนกว่าจะสร้างพาเล็ตสีที่กําหนดเองเสร็จ และบันทึกงานของคุณ

เมื่อคุณไปที่กล่องการเข้ารหัสสีบนการ์ดเครื่องหมาย คุณสามารถกําหนดสีจากพาเล็ตสีที่คุณกําหนดเองให้กับฟิลด์ในการแสดงเป็นภาพของคุณได้

#### สร้างพาเล็ตสีที่กำหนดเองที่เรียงตามความอ่อนเข้ม

พาเล็ตที่เรียงตามความอ่อนเข้มจะแสดงสีเดียว โดยมีความเข้มของสีต่างกันไป คุณจะต้องระบุสีปลายทางอย่างน้อยสองสีในช่วงสีลำดับ Tableau จะทำการประมาณค่าเฉดสีที่อยู่ระหว่างนั้น  
  
![สร้างกล่องโต้ตอบพาเล็ตที่กําหนดเองสําหรับพาเล็ตที่เรียงตามความอ่อนเข้ม](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_CreateSequential.png)

1. ตั้งชื่อพาเล็ตสีที่กําหนดเอง
2. เลือกว่าคุณต้องการสร้างพาเล็ตจากพาเล็ตสีที่โหลดไว้ล่วงหน้าหรือไม่เลือกพาเลตใดเลย
3. ป้อนรหัสฐานสิบหก (โดยไม่มีเครื่องหมาย #) ในช่องรหัสฐานสิบหก เลือกสวอตช์ที่ว่างเพื่อใช้เครื่องมือเลือกสี หรือเลือกวางสวอตช์ เพื่อป้อนรหัสฐานสิบหกหรือค่า RGB หลายค่า

#### สร้างพาเล็ตสีที่กำหนดเองที่สีแตกต่างกัน

พาเล็ตสีที่แตกต่างกันจะรวม 2 พาเล็ตที่เรียงตามความอ่อนเข้มเข้าด้วยกัน โดยใช้สีตรงกลางร่วมกันแต่จะแตกต่างกันในช่วงปลาย พาเล็ตประเภทนี้ใช้ความเข้มของสี (ความสว่างหรือความมืด) เพื่อระบุขนาดของตัวเลข ในขณะที่เฉดสีเฉพาะ (เช่น สีส้มหรือสีน้ำเงิน) จะแสดงถึงช่วงของค่า พาเล็ตสีที่แตกต่างกันมักใช้เพื่อแสดงความแตกต่างระหว่างค่าที่เป็นบวกและเป็นลบ  
  
![สร้างกล่องโต้ตอบพาเล็ตที่กําหนดเองสําหรับพาเล็ตสีที่แตกต่างกัน](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_CreateDiverging.png)

1. ตั้งชื่อพาเล็ตสีที่กําหนดเอง
2. เลือกว่าคุณต้องการสร้างพาเล็ตที่กำหนดเองจากพาเล็ตสีที่โหลดไว้ล่วงหน้าหรือไม่เลือกพาเลตใดเลย
3. ป้อนรหัสฐานสิบหก (โดยไม่มีเครื่องหมาย #) ในช่องรหัสฐานสิบหก เลือกสวอตช์ที่ว่างเพื่อใช้เครื่องมือเลือกสี หรือเลือกวางสวอตช์ เพื่อป้อนรหัสฐานสิบหกหรือค่า RGB หลายค่า

#### วางสวอตช์

วางรหัสฐานสิบหกหรือค่า RGB หลายค่า โดยคั่นด้วยเครื่องหมายจุลภาค เพื่อเพิ่มครั้งละหลายๆ สวอตช์  
  
![](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_ImportSwatches.png)

### เข้าถึงพาเล็ตสีที่กําหนดเองผ่านเมนู “จัดรูปแบบ”

1. ในเมนู “จัดรูปแบบ” ให้เลือกเวิร์กบุ๊ก
2. แผงการจัดรูปแบบเวิร์กบุ๊กจะแทนที่แผงข้อมูลทางด้านซ้ายและมีชุดรายการดรอปดาวน์ซึ่งคุณสามารถเปลี่ยนฟอนต์ รูปแบบบรรทัด และพาเล็ตสีในเวิร์กบุ๊กได้
3. เลื่อนไปที่พาเล็ตสีและขยายเมนูถัดจากประเภทพาเล็ตสีที่คุณต้องการเพิ่ม ได้แก่ แบ่งตามหมวดหมู่, สีแตกต่างกัน หรือตามความอ่อนเข้ม  
      
    ![](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_ColorPalettes.png)
4. เลื่อนดูพาเล็ตสีทั้งหมดที่มีอยู่ไปจนถึงด้านล่าง แล้วเลือกสร้างพาเล็ตสีที่กําหนดเอง

### ลบหรือแก้ไขพาเล็ตสีที่กําหนดเอง

1. บนเวิร์กชีต Tableau ให้เลือก “สี” บนการ์ดเครื่องหมาย
2. เลือกแก้ไขสี...
3. ในกล่องโต้ตอบ “แก้ไขสี” ให้ขยายเมนูดรอปดาวน์พาเล็ตสีและเลือกพาเล็ตสีที่คุณต้องการลบหรือแก้ไข
4. สําหรับพาเล็ตสีที่แบ่งตามหมวดหมู่ ให้เลือกไอคอนดินสอเพื่อแก้ไขพาเล็ต หรือเลือกไอคอนถังขยะเพื่อลบพาเล็ตนั้น  
    สําหรับพาเล็ตสีที่แตกต่างกันหรือพาเล็ตที่เรียงตามความอ่อนเข้ม ให้ขยายเมนูทางด้านขวาของพาเล็ตที่เลือก แล้วเลือกแก้ไขพาเล็ตที่กําหนดเอง หรือลบพาเล็ต  
      
    ![กล่องโต้ตอบ “แก้ไขสี” จะขยายขึ้นเพื่อแสดงฟังก์ชันแก้ไขและลบสําหรับพาเล็ตสีที่แบ่งตามหมวดหมู่](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_Categorical.png)  
      
    ![กล่องโต้ตอบ “แก้ไข” สีสําหรับพาเล็ตเชิงคุณภาพพร้อมตัวเลือกในการแก้ไขหรือลบพาเล็ตที่กําหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **ข้อควรระวัง**: คุณไม่สามารถกู้คืนพาเล็ตสีที่กําหนดเองที่ลบไปแล้วได้ พาเล็ตเหล่านั้นจะถูกเก็บไว้ในไฟล์การตั้งค่าสําหรับ Tableau หากคุณลบพาเล็ตสีที่กําหนดเองภายใน Tableau Desktop พาเล็ตสีนั้นจะถูกลบออกจากไฟล์การตั้งค่าด้วย

1. ในกล่องโต้ตอบ “แก้ไขพาเล็ตที่กําหนดเอง” คุณสามารถเปลี่ยนสีได้โดยเลือกสวอตช์ หากต้องการลบสีออกจากพาเล็ต ให้เลือก X ที่ปรากฏขึ้นเมื่อวางเมาส์เหนือสีนั้น  
      
    ![ความสามารถในการลบสวอตช์ออกจากพาเล็ตสีที่กําหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/CustomColor_AddSwatch.png)

## สร้างพาเล็ตสีที่กําหนดเองโดยแก้ไขไฟล์การตั้งค่า (Tableau Desktop 2025.2 และก่อนหน้า)

ในTableau Desktop 2025.2 และก่อนหน้า คุณสามารถสร้างและใช้พาเล็ตสีที่คุณกําหนดเองได้โดยแก้ไขไฟล์ Preferences.tps ที่มาพร้อมกับ Tableau

เมื่อคุณแก้ไข Preferences.tps เพื่อเพิ่มสี ให้ใช้รูปแบบ HTML มาตรฐานสำหรับสีใหม่ (ค่าเลขฐานสิบหก #RRGGBB หรือรูปแบบ Red Green Blue) เมื่อคุณบันทึกเวิร์กบุ๊กและรีสตาร์ท Tableau Desktop ชื่อพาเล็ตสีที่คุณเพิ่มใน Preferences.tps จะปรากฏในรายการดรอปดาวน์ “เลือกพาเล็ตสี” (กล่องโต้ตอบ “แก้ไขสี”) คุณสามารถใช้พาเล็ตสีที่กำหนดเองใหม่ได้เช่นเดียวกับพาเล็ตสีอื่นๆ

### เกี่ยวกับไฟล์การตั้งค่า

คุณสามารถเพิ่มพาเล็ตสีที่กำหนดเองได้มากเท่าที่คุณต้องการลงในไฟล์ Preferences.tps โดยแต่ละพาเล็ตมีสีได้มากตามใจคุณ แม้ว่าจะไม่มีการจำกัดจำนวนสีที่สามารถเพิ่มลงในแต่ละพาเล็ตสีที่กำหนดเอง แต่กล่องโต้ตอบ “แก้ไขสี” จะแสดงได้เพียง 20 สีเท่านั้น หากคุณต้องการกำหนดสีให้กับรายการข้อมูลต่างๆ ด้วยตนเองมากกว่า 20 สี คุณอาจต้องสร้างพาเล็ตสีที่กำหนดเองหลายชุดโดยมีสีไม่เกิน 20 สีในแต่ละพาเล็ตสี

เมื่อคุณแก้ไข Preferences.tps เพื่อเพิ่มสี ให้ใช้รูปแบบ HTML มาตรฐานสำหรับสีใหม่ (ค่าเลขฐานสิบหก #RRGGBB หรือรูปแบบ Red Green Blue) เมื่อคุณบันทึกเวิร์กบุ๊กและรีสตาร์ท Tableau Desktop ชื่อพาเล็ตสีที่คุณเพิ่มใน Preferences.tps จะปรากฏในรายการดรอปดาวน์เลือกพาเล็ตสี (กล่องโต้ตอบ “แก้ไขสี”) คุณสามารถใช้พาเล็ตสีที่กำหนดเองใหม่ได้เช่นเดียวกับพาเล็ตสีอื่นๆ

**หมายเหตุ**: เมื่อคุณแก้ไขไฟล์ Preferences.tps ต้องใช้เครื่องหมายคำพูดแบบตรง(`' '` หรือ `" "`) เพื่อคั่นชื่อและประเภทพาเล็ตสี อย่าใช้เครื่องหมายคำพูดแบบโค้ง (“ ” หรือ ‘ ’)

### แก้ไขไฟล์การตั้งค่า

ไฟล์ Preferences.tps จะอยู่ในโฟลเดอร์ “ที่เก็บใน Tableau ของฉัน” ที่สร้างขึ้นเมื่อคุณติดตั้ง Tableau Desktop ซึ่งน่าจะอยู่ในเอกสาร ไฟล์ค่ากำหนดนี้เป็นไฟล์ XML พื้นฐานซึ่งคุณสามารถเปิดในโปรแกรมแก้ไขข้อความเพื่อแก้ไขได้ ไฟล์การตั้งค่าที่ยังไม่ได้แก้ไขจะมีลักษณะดังนี้

![เมนูการตั้งค่าใน Notepad พร้อมตัวเลือกการนำทางพื้นฐาน](/tableau/current/th-th/public/desktop/th-th/Img/custom_color4.png)

**วิธีแก้ไขไฟล์การตั้งค่ามีดังนี้**

1. ไปที่โฟลเดอร์ “ที่เก็บใน Tableau ของฉัน” ในไดเรกทอรีเอกสารของคุณ แล้วเปิดไฟล์ **Preferences.tps** ด้วยโปรแกรมแก้ไขข้อความ
2. แทรกแท็กเปิดและปิด `preferences` ในระหว่างแท็กเปิดและปิด `workbook` ดังนั้นจึงจะมีลักษณะดังนี้
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **หมายเหตุ**: หากไฟล์ **Preferences.tps** ของคุณมีแท็กค่ากำหนดอยู่แล้ว คุณไม่จำเป็นต้องเพิ่มอีกครั้ง

1. ทำตามขั้นตอนต่อไปนี้เพื่อสร้างพาเล็ตสีที่กำหนดเองโดยการแทรกแท็ก `color-palette` ระหว่างแท็ก `preferences` ตัวอย่าง:
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    พาเล็ตสีสามารถแบ่งตามหมวดหมู่ได้ (`type="regular"`) ตามลำดับ (`type="ordered-sequential"`) หรือแยกออกจากกัน (`type="ordered-diverging"`)
2. หากต้องการเพิ่มพาเล็ตสีอื่น ให้แทรกชุดอื่นของแท็ก `color-palette`
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. คุณจะต้องรีสตาร์ท Tableau Desktop เพื่อดูจพาเล็ตสีใหม่

### สร้างพาเล็ตสีตามหมวดหมู่

พาเล็ตสีที่แบ่งหมวดหมู่ประกอบด้วยสีที่แตกต่างกันมากมายซึ่งสามารถกำหนดให้กับสมาชิกในมิติข้อมูลแบบแยกกันได้ ตัวอย่างเช่น เมื่อคุณใส่มิติข้อมูลแบบแยกกัน เช่น ภูมิภาค บนการ์ดสี ระบบจะใช้คำอธิบายสีที่แบ่งหมวดหมู่

![คำอธิบายที่มีสี่ภูมิภาคที่มีรหัสสี](/tableau/current/th-th/public/desktop/th-th/Img/custom_color12.png)

ในไฟล์ค่ากำหนด พาเล็ตสีตามหมวดหมู่คือ `type="regular"`

สร้างพาเล็ตสีตามหมวดหมู่ที่กำหนดเอง

ต่อไปนี้เป็นตัวอย่างข้อมูลที่ต้องเพิ่มระหว่างแท็ก `preferences` เพื่อเพิ่มพาเล็ตสีตามหมวดหมู่ โปรดทราบว่าแอตทริบิวต์ `type` จะระบุว่าเป็นปกติ ซึ่งบ่งบอกว่าพาเล็ตสีนี้เป็นพาเล็ตสีตามหมวดหมู่

**วิธีสร้างพาเล็ตสีตามหมวดหมู่ที่กำหนดเองมีดังนี้**

1. ในไฟล์ **Preferences.tps** ให้วางข้อมูลต่อไปนี้ระหว่างแท็ก "preferences" ตรวจสอบว่าได้ใช้เครื่องหมายคำพูดแบบตรง ไม่ใช่เครื่องหมายคำพูดแบบโค้ง เพื่อจำกัดชื่อและประเภทพาเล็ตสี
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>                 
    <color>#1d437d</color>                  
    <color>#e8762b</color>             
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. บันทึกไฟล์ **Preferences.tps** แล้วรีสตาร์ท Tableau Desktop
3. เปิดแหล่งข้อมูล เช่น แหล่งข้อมูล Superstore - ตัวอย่าง
4. จากแผงข้อมูล ให้ลากมิติข้อมูลแบบแยกกัน เช่น **ภูมิภาค**ไปยัง**สี**
5. คลิกลูกศรเมนูคำอธิบายสี แล้วเลือก**แก้ไขสี**
    
    ![เมนูบริบทพร้อมตัวเลือกในการแก้ไขสี จัดรูปแบบคำอธิบาย แสดงและแก้ไขชื่อเรื่อง ไฮไลต์รายการที่เลือก เรียงลำดับและซ่อนการ์ด](/tableau/current/th-th/public/desktop/th-th/Img/custom_color9.png)
6. ในกล่องโต้ตอบ “แก้ไขสี” ให้เลือกพาเล็ตสีใหม่ที่คุณกำหนดเองจากรายการดรอปดาวน์ของพาเล็ตสี
    
    ![กล่องโต้ตอบแก้ไขสีพร้อมตัวเลือกสำหรับการเลือกรายการข้อมูลและการกำหนพาเล็ตสี](/tableau/current/th-th/public/desktop/th-th/Img/custom_color13.png)
7. คลิกปุ่ม**กำหนดพาเล็ตสี**เพื่อกำหนดสีที่กำหนดเองให้กับแต่ละฟิลด์ที่เกี่ยวข้อง
8. คลิก**ตกลง**
    
    ![กล่องโต้ตอบแก้ไขสีสำหรับข้อมูลภูมิภาคพร้อมตัวเลือกในการกำหนดและรีเซ็ตพาเล็ตสี](/tableau/current/th-th/public/desktop/th-th/Img/custom_color5.png)

### สร้างพาเล็ตสีที่เรียงตามความอ่อนเข้ม

พาเล็ตสีอีกประเภทหนึ่งคือพาเล็ตสีที่เรียงตามความอ่อนเข้ม พาเล็ตสีประเภทนี้จะใช้สำหรับฟิลด์แบบต่อเนื่อง โดยปกติแล้วจะเป็นการวัดผล โดยปกติแล้ว พาเล็ตสีประเภทนี้จะแสดงสีเดียว โดยมีความเข้มของสีต่างกันไป

คุณจะต้องระบุสีปลายทางอย่างน้อยสองสีในช่วงสีลำดับ Tableau จะทำการประมาณค่าเฉดสีที่อยู่ระหว่างนั้น

![กล่องโต้ตอบสำหรับเลือกพาเล็ตสีสำหรับข้อมูลการขาย](/tableau/current/th-th/public/desktop/th-th/Img/custom_color2.png)

สร้างพาเล็ตสีที่เรียงตามความอ่อนเข้มที่กำหนดเอง

ต่อไปนี้เป็นตัวอย่างข้อมูลที่ต้องเพิ่มระหว่างแท็ก `preferences` เพื่อเพิ่มพาเล็ตสีที่เรียงตามความอ่อนเข้ม โปรดทราบว่าแอตทริบิวต์ `type` จะระบุว่าเป็น `ordered-sequential` ซึ่งบ่งบอกว่าพาเล็ตสีนี้เป็นพาเล็ตสีที่เรียงตามความอ่อนเข้ม

**วิธีสร้างพาเล็ตสีที่เรียงตามความอ่อนเข้มที่กำหนดเองมีดังนี้**

1. ในไฟล์ Preferences.tps ให้วางข้อมูลต่อไปนี้ระหว่างแท็ก `preferences` ตรวจสอบว่าได้ใช้เครื่องหมายคำพูดแบบตรง ไม่ใช่เครื่องหมายคำพูดแบบโค้ง เพื่อจำกัดชื่อและประเภทพาเล็ตสี
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
                    <color>#eb912b</color>  
                    <color>#eb9c42</color>  
                    <color>#ebad67</color>  
                    <color>#eabb86</color>  
                    <color>#eacba8</color>  
                    <color>#ebd8c2</color>  
                    </color-palette>
2. บันทึกไฟล์ Preferences.tps แล้วรีสตาร์ท Tableau Desktop
3. เปิดแหล่งข้อมูล เช่น แหล่งข้อมูล Superstore - ตัวอย่าง
4. จากแผงข้อมูล ให้ลากการวัดผล เช่น **ยอดขาย**ไปยัง**สี**
5. คลิกลูกศรเมนูคำอธิบายสี แล้วเลือก**แก้ไขสี**
6. ในกล่องโต้ตอบ “แก้ไขสี” ให้เลือกพาเล็ตสีที่คุณกำหนดเองจากรายการดรอปดาวน์ของพาเล็ตสี
7. หากคุณต้องการกำหนดการไล่ระดับสีภายในกล่อง ให้เลือกกล่องกาเครื่องหมาย**สีแบบขั้นบันได** และในกล่องข้อความขั้นบันได ให้พิมพ์จำนวนขั้นบันไดของสีที่คุณต้องการแสดงในแถบ
8. คลิกที่ปุ่ม**ขั้นสูง**
9. เลือกกล่องกาเครื่องหมาย**เริ่มต้น** และในกล่องข้อความ ให้พิมพ์หมายเลขต่ำสุดที่คุณต้องการสำหรับความต่อเนื่อง
10. คลิกปุ่ม**ใช้**เพื่อดูผลลัพธ์ และทำการปรับเปลี่ยนตามจำเป็น สีจะมีตั้งแต่ความเข้มสูงไปจนถึงความเข้มต่ำ (หรือกลับกัน) โดยขึ้นอยู่กับลำดับที่คุณระบุในไฟล์ Preferences.tps ค่าเริ่มต้นสำหรับพาเล็ตสีที่เรียงตามความอ่อนเข้มใน Tableau คือการทำให้ส่วนที่สูงที่สุดของส่วนต่อเนื่องมีสีเข้มและส่วนที่ต่ำที่สุดมีสีจาง แต่หากเลือกกล่องกาเครื่องหมายกลับกัน จะทำตรงกันข้าม
    
    ![กล่องโต้ตอบการแก้ไขสีพร้อมด้วยพาเล็ตสี แถบเลื่อน และการตั้งค่าการควบคุมช่วง และตัวแก้ไขข้อความพร้อมการตั้งค่าพาเล็ตสีที่กำหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/custom_color6_0.png)

### สร้างพาเล็ตสีที่แตกต่างกัน

พาเล็ตสีประเภทที่สามคือพาเล็ตสีที่แตกต่างกัน แทนที่จะเป็นการไล่เฉดสีจากสุดขั้วหนึ่งไปยังอีกสุดขั้วหนึ่ง พาเล็ตสีที่แตกต่างกันก็เหมือนกับสองพาเล็ตที่เรียงตามความอ่อนเข้มโดยมีสีเดียวกันตรงกลางแต่มีสีที่ต่างกันอย่างมาก พาเล็ตสีประเภทนี้จะแสดงค่า 2 ช่วงโดยใช้ความเข้มของสี (เข้มและสว่าง) เพื่อแสดงขนาดของตัวเลข และใช้สีจริง (ส้มหรือฟ้า) เพื่อแสดงว่าตัวเลขนั้นมาจากช่วงใด พาเล็ตสีที่แตกต่างกันมักใช้เพื่อแสดงความแตกต่างระหว่างตัวเลขที่เป็นบวกและลบ

![สเกลการไล่สีบ่งชี้กำไรรวม 523,589 ดอลลาร์สหรัฐ](/tableau/current/th-th/public/desktop/th-th/Img/divergent_standard.png)

สร้างพาเล็ตสีที่แตกต่างกันที่กำหนดเอง

ต่อไปนี้เป็นตัวอย่างข้อมูลที่ต้องเพิ่มระหว่างแท็ก `preferences` เพื่อเพิ่มพาเล็ตสีที่แตกต่างกัน โปรดทราบว่าแอตทริบิวต์ `type` จะระบุว่าเป็นสีที่แตกต่างกันตามลำดับ ซึ่งบ่งบอกว่าพาเล็ตสีนี้เป็นพาเล็ตสีที่แตกต่างกัน

**วิธีสร้างพาเล็ตสีที่แตกต่างกันที่กำหนดเอง**

1. ในไฟล์ **Preferences.tps** ให้วางข้อมูลต่อไปนี้ระหว่างแท็ก `preferences` ตรวจสอบว่าได้ใช้เครื่องหมายคำพูดแบบตรง ไม่ใช่เครื่องหมายคำพูดแบบโค้ง เพื่อจำกัดชื่อและประเภทพาเล็ตสี
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. บันทึกไฟล์ **Preferences.tps** แล้วรีสตาร์ท Tableau Desktop
3. เปิดแหล่งข้อมูล เช่น แหล่งข้อมูล Superstore - ตัวอย่าง
4. คลิกปุ่ม**กำหนดพาเล็ตสี** สีในพาเล็ตจะถูกนำใช้ตามลำดับที่ปรากฏในไฟล์การตั้งค่า

![กล่องโต้ตอบแก้ไขสีที่แสดงพาเล็ตสีที่แตกต่างกันโดยมีช่วงราคาที่เฉพาะเจาะจง และตัวแก้ไขข้อความพร้อมการตั้งค่าพาเล็ตสีที่กำหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/custom_color7_0.png)

### ใช้พาเล็ตสีที่เลิกใช้แล้ว (คลาสสิก)  

ในเวอร์ชัน 10.0 Tableau ได้สร้างพาเล็ตสีใหม่ อัปเดตพาเล็ตสีที่มีอยู่บางส่วน (เช่น Tableau 10 และ Tableau 20) และเลิกใช้พาเล็ตสีอื่นๆ หากคุณต้องการใช้พาเล็ตสีที่เลิกใช้แล้วต่อไป คุณสามารถแก้ไขไฟล์ Preferences.tps เพื่อเพิ่มค่าฐานสิบหกสำหรับพาเล็ตสีได้ คุณสามารถเพิ่มพาเล็ตสีได้มากเท่าที่คุณต้องการ

ค่าฐานสิบหกสำหรับพาเล็ตสีที่เลิกใช้งานแล้ว

ตารางด้านล่างนี้จะแสดงรายการพาเล็ตสีที่เลิกใช้แล้ว พร้อมด้วยโค้ด XML และค่าฐานสิบหกที่คุณสามารถใช้ในไฟล์ Preferences.tps เพื่อคืนค่าพาเล็ตสีดังกล่าวได้ หากคุณใช้โค้ดตามที่เป็นอยู่ ชื่อพาเล็ตสีจะขึ้นต้นด้วยคลาสสิกเพื่อบ่งชี้ว่ามาจากเวอร์ชันก่อนหน้า 10.0 ในหลายกรณี พาเล็ตสีที่เลิกใช้แล้วจะมีเวอร์ชันที่อัปเดตด้วย

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">ชื่อพาเล็ตสีเวอร์ชัน 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าฐานสิบหกเวอร์ชัน 9.x</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">ปัจจุบันเรียกว่า <b>Tableau Classic 10</b></p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-10.png" alt="พาเล็ตสีจำนวน 10 สี"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>ตอนนี้เรียกว่า <b>Tableau Classic Medium</b></p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-10-medium.png" alt="พาเล็ตสีจำนวน 10 สี"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;
<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-10-light.png" alt="พาเล็ตสีพาสเทลจำนวน 10 สี"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;
<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>ตอนนี้เรียกว่า <b>Tableau Classic 20</b></p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-20.png" alt="พาเล็ตสีจำนวน 20 สี"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเทา 5</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-gray5.png" alt="พาเล็ตสีของเฉดสีเทา"></p><p>แทนที่ด้วย<span class="uicontrol">สีเทาซีแอตเทิล</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>บอดสี 10</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-color-blind.png" alt="พาเล็ตสีที่สามารถเข้าถึงได้แม้จะตาบอดสี"></p><p>อัปเดตเป็น<span class="uicontrol">สี Color Blind</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;
<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>ไฟจราจร</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-traffic-light.png" alt="พาเล็ตสี Tableau ของไฟจราจร"></p><p>อัปเดตเป็น<span class="uicontrol">สีไฟจราจร</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;
<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีม่วง-สีเทา 6</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-purple_pink_gray_6.png" alt="พาเล็ตสี 6 เฉดสีม่วง ชมพู และเทา"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;
<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีม่วง-สีเทา 12</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-purple_pink_gray_12.png" alt="พาเล็ตสี 12 เฉดสีม่วง ชมพู และเทา"></p><p>อัปเดตเป็น<span class="uicontrol">สีม่วง-ชมพู-เทา</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;
<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเขียว-สีส้ม 6</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-green-orange-cyan-yellow-6.png" alt="พาเล็ตสี 6 เฉดสีเขียว ส้ม และเหลือง"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;
<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเขียว-สีส้ม 12</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-green-orange-cyan-yellow-12.png" alt="พาเล็ตสี 12 เฉดสีเขียว ส้ม และเหลือง"></p><p>อัปเดตเป็น<span class="uicontrol">สีเขียว-สีส้ม-สีทีล</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;
<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีฟ้า-สีแดง 6</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-blue-red-brown-6.png" alt="พาเล็ตสี 5 เฉดสี ได้แก่ สีน้ำเงิน สีแดง และสีน้ำตาล"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;
<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีฟ้า-สีแดง 12</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-blue-red-brown-12.png" alt="พาเล็ตสี 12 เฉดสี ได้แก่ สีแดง สีน้ำตาล และสีน้ำเงิน"></p><p>อัปเดตเป็น<span class="uicontrol">สีฟ้า-แดง-น้ำตาล</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;
<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>ตามรอบ</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-cyclic.png" alt="พาเล็ตสีแบบไล่ระดับสี "></p><p>อัปเดตเป็น<span class="uicontrol">สี Hue Circle</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเขียว</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-green.png" alt="การไล่ระดับสีเขียว"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเทา</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-gray.png" alt="การไล่ระดับสีเทา"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีฟ้า</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-blue.png" alt="การไล่ระดับสีน้ำเงิน"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red.png" alt="การไล่ระดับสีแดง"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีส้ม</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-orange.png" alt="การไล่ระดับสีส้ม"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;
<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>พื้นที่สีแดง</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-area-red.png" alt="การไล่ระดับสีแดง"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>พื้นที่สีเขียว</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-area-green.png" alt="การไล่ระดับสีเขียว"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>พื้นที่สีน้ำตาล</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-area-brown.png" alt="การไล่ระดับสีน้ำตาลอบอุ่น"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-เขียวที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-green.png" alt="การไล่ระดับสีจากสีแดงไปสีเขียว"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ฟ้าที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-blue.png" alt="การไล่ระดับสีจากสีแดงไปสีน้ำเงิน"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ดำที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-black.png" alt="การไล่ระดับสีจากสีแดงไปสีดำ"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>พื้นที่สีแดง-เขียวที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-area-red-green.png" alt="การไล่ระดับสีจากสีแดงไปสีเขียว"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt; <br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีส้ม-ฟ้าที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-orange-blue.png" alt="การไล่ระดับสีจากสีส้มไปสีน้ำเงิน"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีเขียว-ฟ้าที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-green-blue.png" alt="การไล่ระดับสีจากสีเขียวไปสีน้ำเงิน"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ขาว-เขียวที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-white-green.png" alt="การไล่ระดับสีจากสีแดงไปสีขาวไปสีเขียว"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ขาว-ดำที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-white-black.png" alt="การไล่ระดับสีจากสีแดงไปสีขาวไปสีดำ"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีส้ม-ขาว-ฟ้าแก่ที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-orange-white-blue.png" alt="การไล่ระดับสีจากสีส้มไปสีขาวไปสีน้ำเงิน"></p><p>อัปเดตแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ขาว-ดำอ่อน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-white-black-light.png" alt="การไล่ระดับสีจากสีแดงไปสีขาวไปสีดำ"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีส้ม-ขาว-ฟ้าอ่อนที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-orange-white-blue-light.png" alt="การไล่ระดับสีจากสีส้มไปไปสีขาวไปสีน้ำเงิน"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>สีแดง-ขาว-เขียวอ่อนที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-white-green-light.png" alt="การไล่ระดับสีจากสีแดงไปสีขาวไปสีเขียว"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>สีแดง-เขียวอ่อนที่แตกต่างกัน</p><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/tableau-red-green-light.png" alt="การไล่ระดับสีจากสีแดงไปสีเขียว"></p><p>เลิกใช้งานแล้ว</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>