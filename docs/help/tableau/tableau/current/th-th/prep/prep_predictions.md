---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 019bfe040dc983c34282a3fea9071e0a209ba8f38a6d52b42ed3c8a97f66dd3d
title: เพิ่มการคาดการณ์ Einstein Discovery ไปยังโฟลว์ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/th-th/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a937b456efcf7892ef16c1f1882192484dc42556378f71b27c1d36bc92bc9d2
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มการคาดการณ์ Einstein Discovery ไปยังโฟลว์ของคุณ

_รองรับใน Tableau Prep Builder เวอร์ชัน 2021.1.3 และใหม่กว่า และบนเว็บใน Tableau Cloud และ Tableau Server เวอร์ชัน 2021.2.0 และใหม่กว่า_

ใช้แบบจำลองที่ขับเคลื่อนด้วย Einstein Discovery เพื่อให้คะแนนการคาดการณ์แบบกลุ่มสำหรับข้อมูลในโฟลว์ของคุณ การคาดการณ์สามารถช่วยให้คุณตัดสินใจได้ดีขึ้น และดำเนินการเพื่อปรับปรุงผลลัพธ์ทางธุรกิจของคุณ

เมื่อปรับใช้แบบจำลองเหล่านี้ ระบบจะเพิ่มฟิลด์ใหม่สำหรับผลลัพธ์ที่คาดการณ์ (ในรูปแบบของคะแนนความน่าจะเป็นหรือค่าเฉลี่ยโดยประมาณ) ไปยังโฟลว์ของคุณโดยอัตโนมัติ คุณยังสามารถเพิ่มฟิลด์ตัวคาดการณ์ระดับบนสุดและการปรับปรุงระดับบนสุดไปยังข้อมูลโฟลว์ของคุณโดยเลือกตัวเลือกเหล่านี้เมื่อปรับใช้แบบจำลองของคุณได้อีกด้วย ตัวคาดการณ์ระดับบนสุดแสดงปัจจัยที่มีผลต่อการคาดการณ์มากที่สุด การปรับปรุงระดับบนสุดแสดงการดำเนินการที่แนะนำให้ทำเพื่อปรับปรุงผลลัพธ์การคาดการณ์

ตัวอย่างเช่น ในการคาดการณ์การรักษาพนักงาน คุณสามารถสร้างแบบจำลองโดยใช้ข้อมูลเก่า (ที่คุณทราบผลลัพธ์แล้ว) ใน Einstein Discovery ได้ จากนั้นปรับใช้แบบจำลองนั้นกับชุดข้อมูลในโฟลว์ของคุณแล้วสร้างผลลัพธ์ที่คาดการณ์ ผลลัพธ์การคาดการณ์จะปรับใช้ที่ระดับแถว ซึ่งช่วยให้คุณได้รับข้อมูลเชิงลึกจากการวิเคราะห์ของคุณใน Tableau

หากคุณต้องการปรับใช้แบบจำลองหลายหลายแบบกับชุดข้อมูลของคุณ คุณสามารถรวมขั้นตอนการคาดการณ์หลายขั้นตอนไว้ในโฟลว์ของคุณได้ ขั้นตอนการคาดการณ์แต่ละขั้นตอนจะปรับใช้แบบจำลองการคาดการณ์หนึ่งแบบไปยังโฟลว์ ตั้งแต่เวอร์ชัน 2021.2 เป็นต้นไป คุณสามารถเข้าสู่ระบบเซิร์ฟเวอร์ Einstein Discovery หลายเซิร์ฟเวอร์ในโฟลว์เดียวเพื่อเลือกแบบจำลองที่คุณต้องการได้ เวอร์ชันก่อนหน้าจำกัดให้คุณเข้าสู่ระบบเซิร์ฟเวอร์ Einstein Discovery หนึ่งเซิร์ฟเวอร์ต่อโฟลว์เท่านั้น

**หมายเหตุ**: คุณต้องมีใบอนุญาต Salesforce และบัญชีผู้ใช้ที่ได้รับการกำหนดค่าให้เข้าถึง Einstein Discovery เพื่อใช้ฟีเจอร์นี้ ดูข้อมูลเพิ่มเติมที่ [ข้อกำหนดเบื้องต้น](#Prerequisites)

## Einstein Discovery คืออะไร

Einstein Discovery จะเสริมการวิเคราะห์ข้อมูลทางธุรกิจของคุณด้วยแบบจำลองทางสถิติและการเรียนรู้ของเครื่องแบบมีผู้สอนเพื่อระบุ เปิดเผย และแสดงภาพข้อมูลเชิงลึกของข้อมูลธุรกิจของคุณ โดยจะค้นหาข้อมูลหลายล้านแถวอย่างรวดเร็วเพื่อดูความสัมพันธ์ที่สำคัญ คาดการณ์ผลลัพธ์ และแนะนำวิธีปรับปรุงผลลัพธ์ที่คาดการณ์เหล่านั้น

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Einstein Discovery โปรดดู [การเริ่มใช้งาน Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) และ [อธิบาย คาดการณ์ และดำเนินการด้วย Einstein Discovery](https://help.tableau.com/current/prep/th-th/%3Chttp://%E0%B8%AD%E0%B8%98%E0%B8%B4%E0%B8%9A%E0%B8%B2%E0%B8%A2 คาดการณ์ และดำเนินการด้วย Einstein Discovery ใน Salesforce>) ในความช่วยเหลือเกี่ยวกับ Salesforce คุณยังสามารถเพิ่มพูนความรู้ได้ด้วยเส้นทาง[รับข้อมูลเชิงลึกเกี่ยวกับ Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) ใน [Trailhead](https://trailhead.salesforce.com/en/home)

**หมายเหตุ**: Einstein Discovery ใน Tableau ขับเคลื่อนโดย [salesforce.com](Https://www.salesforce.com/) หากต้องการทราบข้อกำหนดที่เกี่ยวข้อง โปรดศึกษาข้อตกลงของคุณกับ [salesforce.com](Https://www.salesforce.com/)

## ข้อกำหนดเบื้องต้น

หากต้องการกำหนดค่าและใช้การคาดการณ์ Einstein Discovery ในโฟลว์ของคุณ คุณต้องมีใบอนุญาต สิทธิ์เข้าถึง และสิทธิ์ใช้งาน Salesforce และ Tableau

#### ข้อกำหนดของ Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">ข้อกำหนด</th><th class="table--plain" style="text-align: left;">คำอธิบาย</th></tr></thead><tbody><tr><td class="table--plain"><p><b>ใบอนุญาต Salesforce</b></p></td><td class="table--plain"><p>ใบอนุญาตรายการใดรายการหนึ่งต่อไปนี้</p><ul><li>Einstein Discovery ในใบอนุญาต Tableau</li><li>ใบอนุญาต Tableau CRM Plus</li><li>ใบอนุญาต Einstein Predictions</li></ul><p>ใบอนุญาตเหล่านี้พร้อมให้บริการโดยมีค่าใช้จ่ายเพิ่มเติม</p></td></tr><tr><td class="table--plain"><p><b>บัญชีผู้ใช้ Salesforce</b></p></td><td class="table--plain"><p>บัญชีที่มีการกำหนดค่าให้เข้าถึง Einstein Discovery</p><p>หากคุณใช้ Einstein Discovery ในใบอนุญาต Tableau บัญชีผู้ใช้ของคุณต้องได้รับมอบหมายสิทธิ์ระบบ<b>ดูคำแนะนำของ Einstein Discovery ผ่าน Connect API</b></p><p>หากใช้ใบอนุญาต Tableau CRM Plus หรือใบอนุญาต Einstein Predictions</p><ul><li>หากต้องการรับการคาดการณ์โดยใช้แบบจำลอง Einstein Discovery ที่ปรับใช้แล้ว บัญชีต้องได้รับมอบหมายสิทธิ์ระบบ<b>ดูคำแนะนำ Einstein Discovery</b></li><li>หากต้องการสร้าง ปรับใช้ และจัดการการคาดการณ์ใน Einstein Discovery บัญชีต้องได้รับมอบหมาย<b>สิทธิ์จัดการ Einstein Discovery</b></li></ul><p>หากต้องการกำหนดค่าบัญชีผู้ใช้ โปรดดูหัวข้อ<a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="ลิงก์ไปยังหัวข้อความช่วยเหลือเกี่ยวกับการตั้งค่า Einstein Discovery ในส่วนความช่วยเหลือเกี่ยวกับ Salesforce" alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">ตั้งค่า Einstein Discovery</a> ในส่วนความช่วยเหลือเกี่ยวกับ Salesforce</p></td></tr><tr><td class="table--plain"><p><b>การตั้งค่าผู้ดูแลระบบ</b></p></td><td class="table--plain"><p>ผู้ดูแลระบบ Salesforce จะต้องทำสิ่งต่อไปนี้</p><ul><li><b>ส่วนขยาย Tableau Prep</b>: กําหนดค่า Salesforce <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">ให้สร้างแอปไคลเอ็นต์ภายนอก</a> (แนะนํา) หรือ <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">สร้างแอปที่เชื่อมต่อ</a> (เลิกใช้งานแล้ว) สําหรับ Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">พื้นฐาน</a>) จำเป็นสำหรับ Tableau Server เท่านั้น</li></ul></td></tr></tbody></table>

#### ข้อกำหนดของ Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">ข้อกำหนด</th><th class="table--plain" style="text-align: left;">คำอธิบาย</th></tr></thead><tbody><tr><td class="table--plain"><p><b>ใบอนุญาตและสิทธิ์ของ Tableau Prep</b></p></td><td class="table--plain"><p>ใบอนุญาต Creator</p><p>ในฐานะ Creator คุณต้องสามารถเข้าสู่ระบบบัญชี Salesforce.org ได้ เพื่อเข้าถึงคำจำกัดความการคาดการณ์และเพิ่มแบบจำลองไปยังโฟลว์ของคุณ</p></td></tr><tr><td class="table--plain"><p><b>บัญชีผู้ใช้ Tableau</b></p></td><td class="table--plain"><p>ใน Tableau Server และ Tableau Cloud เวอร์ชัน 2021.2 และใหม่กว่า ผู้ใช้สามารถบันทึกข้อมูลเข้าสู่ระบบบัญชีผู้ใช้ Salesforce รวมถึงบัญชีผู้ใช้ Tableau ของตนเองได้</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเชื่อมต่อกับข้อมูล Salesforce โปรดดู <a href="https://help.tableau.com/current/prep/th-th/prep_connect.htm#salesforce_data" class="xref">เชื่อมต่อกับข้อมูล Salesforce</a></p></td></tr><tr><td class="table--plain"><b>การตั้งค่าผู้ดูแลระบบ</b></td><td class="table--plain"><p>ผู้ดูแลระบบ Tableau Server จะต้องกำหนดค่า Tableau Server เพื่อผสานรวมกับ Einstein Discovery สำหรับ Tableau Prep หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">กำหนดค่าการผสานรวม Einstein Discovery</a> ในส่วนความช่วยเหลือของ Tableau Server</p></td></tr></tbody></table>

## เพิ่มข้อมูลการคาดการณ์ไปยังโฟลว์ของคุณ

**หมายเหตุ**: ในเวอร์ชัน 2021.1.4 และเก่ากว่า ผู้ใช้จะต้องเรียกใช้โฟลว์ที่มีขั้นตอนการคาดการณ์ด้วยตนเองใน Tableau Prep Builder เท่านั้น

หากต้องการปรับใช้การคาดการณ์ Einstein Discovery กับโฟลว์ของคุณ คุณต้องดำเนินการดังนี้

- เข้าถึง Salesforce.org
- เข้าถึง Tableau Prep Builder เวอร์ชัน 2021.1.3 หรือใหม่กว่า
- หากเขียนหรือเรียกใช้โฟลว์บนเว็บ ให้เข้าถึง Tableau Cloud หรือ Tableau Server เวอร์ชัน 2021.2 หรือใหม่กว่าที่เปิดใช้งานสำหรับการคาดการณ์ Einstein Discovery แล้ว
- แบบจำลองการคาดการณ์ Einstein Discovery ที่ใช้ใน Salesforce
- ข้อมูลต้นทางใน Tableau Prep ที่มีฟิลด์ที่ตรงกับฟิลด์แบบจำลองที่แบบจำลองการคาดการณ์ Einstein Discovery จำเป็นต้องใช้

1. เปิด Tableau Prep และเชื่อมต่อกับแหล่งข้อมูล
2. ปรับใช้การทำความสะอาดตามความจำเป็น
3. คลิกไอคอนบวก ![ปุ่มที่มีเครื่องหมายบวก](/tableau/current/th-th/prep/th-th/Img/prep_addicon.png) แล้วเลือกการคาดการณ์ จากเมนูเพิ่ม
    
    ![เมนูสายโฟลว์ Tableau Prep เปิดอยู่ และมีการเลือกตัวเลือกการคาดการณ์](/tableau/current/th-th/prep/th-th/Img/prep_predictions_menu.png)
4. ในแผงการคาดการณ์บนแท็บการตั้งค่า ให้ทำตามขั้นตอนอย่างใดอย่างหนึ่งต่อไปนี้ โดยขึ้นอยู่กับเวอร์ชันของคุณ
    
    - **เวอร์ชัน 2021.2 และใหม่กว่า**: ในดรอปดาวน์การเชื่อมต่อ ให้เชื่อมต่อกับเซิร์ฟเวอร์ Salesforce ของคุณหรือเลือกเซิร์ฟเวอร์ Salesforce ของคุณจากรายการ หากคุณได้สร้างการเชื่อมต่อไว้แล้ว
        
        ![เลือกแท็บการตั้งค่าและเมนูการเชื่อมต่อจะเปิดอยู่ เลือก Salesforce แล้ว](/tableau/current/th-th/prep/th-th/Img/Prep_predictions_select_connection.png)
    - **เวอร์ชัน 2021.1.4 และเก่ากว่า**: คลิกเชื่อมต่อกับ Einstein Discovery
        
        ![ข้อความแสดงข้อผิดพลาดจะแจ้งให้คุณป้อนข้อมูลเข้าสู่ระบบ Salesforce เพื่อเชื่อมต่อกับ Einstein Discovery](/tableau/current/th-th/prep/th-th/Img/prep_predictions_signin.png)
    
    เมื่อเชื่อมต่อเป็นครั้งแรก หน้าเว็บจะเปิดขึ้นแล้วขอให้คุณเข้าสู่ระบบบัญชี Salesforce โดยใช้ข้อมูลเข้าสู่ระบบ Salesforce ของคุณ หลังจากที่คุณเข้าสู่ระบบแล้ว หน้าเว็บจะเปิดขึ้นเพื่อถามว่าคุณต้องการอนุญาตให้ Tableau เข้าถึงข้อมูล Salesforce ของคุณหรือไม่ คลิก**อนุญาต**เพื่อดำเนินการต่อ แล้วปิดแท็บที่เป็นผลลัพธ์ในเบราว์เซอร์
5. คลิกเลือกคำจำกัดความการคาดการณ์ การทำเช่นนี้จะเปิดรายการแบบจำลองที่ปรับใช้ที่คุณมีสิทธิ์เข้าถึง แบบจำลองนี้สร้างและปรับใช้ใน Salesforce โดยใช้ Einstein Discovery หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับแบบจำลองแบบคาดการณ์ โปรดดู [เกี่ยวกับแบบจำลอง](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) ในส่วนความช่วยเหลือเกี่ยวกับ Salesforce
    
    ![หน้าจอการคาดการณ์จะถูกตั้งค่าไว้ที่แท็บการตั้งค่า เลือกปุ่มเลือกคำจำกัดความการคาดการณ์แล้ว](/tableau/current/th-th/prep/th-th/Img/prep_predictions_definition1.png)
6. ในกล่องโต้ตอบคำจำกัดความการคาดการณ์ ให้เลือกคำจำกัดความที่จับคู่กับชุดข้อมูลของคุณ หากต้องการสร้างผลลัพธ์ที่คาดการณ์โดยใช้ข้อมูลโฟลว์ของคุณ ทุกฟิลด์ในแบบจำลองจะต้องจับคู่กับฟิลด์โฟลว์ที่สอดคล้องกัน
    
    ![กล่องโต้ตอบคำจำกัดความการคาดการณ์จะแสดงตารางคำจำกัดความ เลือกการคาดการณ์การรักษาพนักงานแล้ว](/tableau/current/th-th/prep/th-th/Img/prep_predictions_definition2.png)
7. ในส่วนตัวเลือก ให้เลือกตัวคาดการณ์ระดับบนสุดไม่เกิน 3 ตัวและการปรับปรุงที่จะรวมอยู่ในข้อมูลโฟลว์ของคุณ นี่คือข้อมูลเพิ่มเติมที่คุณสามารถเพิ่มไปยังโฟลว์ของคุณได้
    
    - ตัวคาดการณ์ระดับบนสุดจะแสดงให้เห็นว่าปัจจัยใดมีผลต่อผลลัพธ์ที่คาดการณ์มากที่สุด
    - การปรับปรุงระดับบนสุดจะแนะนำการดำเนินการที่ควรทำเพื่อปรับปรุงผลลัพธ์การคาดการณ์
    
    ![จากแท็บการตั้งค่า ช่องทำเครื่องหมายสำหรับตัวทำนายยอดนิยมและการปรับปรุงยอดนิยมจะถูกเลือกไว้ภายใต้ส่วนหัวตัวเลือก](/tableau/current/th-th/prep/th-th/Img/prep_predictions_options.png)
8. ในส่วนจับคู่ฟิลด์ ให้จับคู่ฟิลด์โฟลว์เข้ากับฟิลด์แบบจำลองของคุณ
    
    - ฟิลด์แบบจำลองทั้งหมดต้องจับคู่กับฟิลด์โฟลว์ที่สอดคล้องกัน
    - ชื่อฟิลด์ที่ตรงกันทุกประการจะจับคู่โดยอัตโนมัติ
    - คุณไม่สามารถจับคู่ฟิลด์โฟลว์ฟิลด์เดียวกับฟิลด์แบบจำลองหลายฟิลด์ได้
    - ประเภทข้อมูลของฟิลด์แบบจำลองและฟิลด์โฟลว์ต้องเข้าคู่กัน
        
        หากมีการกำหนดฟิลด์โฟลว์ของคุณเป็นประเภทข้อมูลอื่น คุณต้องเปลี่ยนให้เข้าคู่กับประเภทข้อมูลที่กำหนดไปยังฟิลด์แบบจำลอง
        
        หากต้องการเปลี่ยนประเภทข้อมูล ในส่วนจับคู่ฟิลด์ เพียงคลิกที่ประเภทข้อมูลของฟิลด์โฟลว์ จากนั้นเลือกประเภทข้อมูลใหม่ในเมนู คุณสามารถเปลี่ยนประเภทข้อมูลกลับได้ในขั้นตอนการทำความสะอาดหลังจากนี้
        
        หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเปลี่ยนประเภทข้อมูล โปรดดู [ตรวจสอบประเภทข้อมูลที่มอบหมายไปยังข้อมูลของคุณ](https://help.tableau.com/current/prep/th-th/prep_explore.htm#reviewdatatypes)
    
    ![ตัวเลือกแผนที่สนาม รวมถึงมิติข้อมูลและการวัดผล](/tableau/current/th-th/prep/th-th/Img/prep_predictions_map_fields.png)
9. หากต้องการปรับใช้การตั้งค่าของคุณและเรียกใช้แบบจำลองจากข้อมูลของคุณ ให้คลิกปรับใช้ ผลลัพธ์การคาดการณ์แสดงในแผงโปรไฟล์และตารางกริดข้อมูล
    
    หากคุณเปลี่ยนแปลงการตั้งค่า คุณสามารถคลิกปรับใช้อีกครั้งเพื่อเรียกใช้แบบจำลองอีกครั้งโดยมีการเปลี่ยนแปลงของคุณ หากคุณออกจากขั้นตอนการคาดการณ์ก่อนที่จะคลิกปรับใช้ ระบบจะไม่เรียกใช้แบบจำลองและการเปลี่ยนแปลงของคุณจะสูญหาย
    
    ![โฟลว์ของ Tableau Prep Builder จะแสดงการทำนายที่เพิ่มเข้าไปในโฟลว์](/tableau/current/th-th/prep/th-th/Img/prep_predictions_results.png)

### ตรวจสอบผลลัพธ์ของคุณ

หลังจากคุณปรับใช้แบบจำลองแบบคาดการณ์กับข้อมูลโฟลว์ของคุณแล้ว คุณสามารถสร้างเอาต์พุตโฟลว์และใช้แหล่งข้อมูลใหม่เพื่อวิเคราะห์ผลลัพธ์ที่คาดการณ์ที่ระดับแถวใน Tableau ได้ หากต้องการเข้าใจผลลัพธ์ของแบบจำลองการคาดการณ์ ให้ลองดูตัวอย่าง

ในหัวข้อนี้ เราได้ปรับใช้แบบจำลองการคาดการณ์การรักษาพนักงานกับข้อมูลพนักงานของเราใน Tableau Prep เพื่อรับคะแนนความน่าจะเป็นที่พนักงานจะอยู่กับบริษัท

ซึ่งให้ผลลัพธ์กับเราดังต่อไปนี้

![ตารางที่มีฟิลด์ในคอลัมน์รหัสพนักงานที่ถูกเลือก](/tableau/current/th-th/prep/th-th/Img/prep_predictions_results2.png)

ลองมาดูกันว่าผลลัพธ์เหล่านี้บอกอะไรเราเกี่ยวกับพนักงาน 2

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำถาม</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">การคาดการณ์</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">อยู่ที่ไหน</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ความเป็นไปได้ที่พนักงานคนนี้จะอยู่มีมากน้อยเพียงใด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery คาดการณ์ว่ามีโอกาส 81.38% ที่เขาจะอยู่</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ฟิลด์การคาดการณ์</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปัจจัยใดที่ส่งผลต่อผลลัพธ์นี้</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ปีที่มีผู้จัดการคนปัจจุบันลดโอกาสที่พนักงานคนนี้จะอยู่ลง 2.2%</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>ฟิลด์ "ตัวคาดการณ์ 1" (ตัวคาดการณ์ระดับบนสุด)</p><p>ผลกระทบ "ตัวคาดการณ์ 1" (เปอร์เซ็นต์ผลกระทบของตัวคาดการณ์ระดับบนสุด)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">สิ่งใดจะปรับปรุงผลลัพธ์ที่คาดการณ์นี้บ้าง</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">การเพิ่มอัตราเงินเดือนของพนักงานระหว่าง 4,923 ถึง 5,725 จะเพิ่มความเป็นไปได้ที่พนักงานจะอยู่ขึ้น 3.86%</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>ฟิลด์ "การปรับปรุง 1" (การปรับปรุงระดับบนสุด)</p><p>ผลกระทบ "การปรับปรุง 1" (เปอร์เซ็นต์ผลกระทบของการเปลี่ยนแปลงที่แนะนำ)</p></td></tr></tbody></table>