---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d4bdbe8f508c176a7151adc58ab3124cd7b9e703dfb2b92491f76eb7bef40e3
title: AI ใน Tableau และเลเยอร์การพิทักษ์ของ Einstein
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/v0.0/tableau/th-th/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9f3962c3cfefcda0e54e4a1df0ff9061d3be38a2d9bd1a03c931931f1f93a3d
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# AI ใน Tableau และเลเยอร์การพิทักษ์ของ Einstein

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

วางใจว่า Generative AI จะไม่เผยความลับของบริษัทและข้อมูลลูกค้าของคุณ ในขณะเดียวกัน การสร้างสมดุลระหว่างข้อดีต่างๆ ของ Generative AI ยังคงเป็นความท้าทายในปัจจุบัน Einstein Trust Layer เป็นสถาปัตยกรรม AI ที่ปลอดภัย ซึ่งสร้างขึ้นบนแพลตฟอร์ม Salesforce เป็นชุดข้อตกลง เทคโนโลยีความปลอดภัย และการควบคุมข้อมูลและความเป็นส่วนตัวที่ใช้เพื่อให้บริษัทของคุณปลอดภัยในขณะที่คุณสำรวจการใช้งานโซลูชัน Generative AI

AI ใน Tableau สร้างขึ้นบน Einstein Trust Layer และรับเอาความสามารถทางด้านความปลอดภัย การกำกับดูแล และความน่าเชื่อถือทั้งหมดมาด้วย

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_zero_data_retention_GAI.png" alt="การเก็บรักษาข้อมูลเป็นศูนย์"></p></td><td><p><b>นโยบายการเก็บรักษาข้อมูลเป็นศูนย์</b></p><p>ข้อมูลของคุณจะไม่ถูกเก็บรักษาโดย LLM บุคคลที่สาม เราร่วมมือกับ Open AI และ Azure Open AI เพื่อบังคับใช้นโยบายการเก็บรักษาข้อมูลเป็นศูนย์</p><ul><li><p>ไม่มีการใช้ข้อมูลสำหรับการฝึกโมเดล LLM หรือเพื่อปรับปรุงผลิตภัณฑ์</p></li><li><p>ไม่มีข้อมูลถูกเก็บไว้นอก Tableau</p></li><li><p>ไม่มีใครที่สามารถดูข้อมูลที่ส่งไปยัง LLM ได้</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_secure_data_retrieval_GAI.png" alt="การเรียกค้นข้อมูลอย่างปลอดภัย"></td><td><p><b>การปรับแต่งผลลัพธ์ด้วยการเรียกค้นข้อมูลอย่างปลอดภัย</b></p><ul><li><p>ข้อมูลที่เกี่ยวข้องจากข้อมูล Tableau ของคุณจะผสานเข้ากับพรอมต์เพื่อให้บริบท</p></li><li><p>การเรียกค้นข้อมูล Tableau อย่างปลอดภัยสำหรับปรับแต่งผลลัพธ์ตามสิทธิ์ของผู้ใช้ที่ดำเนินการพรอมต์นั้น</p></li><li><p>การเรียกค้นข้อมูลอย่างปลอดภัยจะเป็นไปตามมาตรฐานการควบคุมตามบทบาททั้งหมดของ Tableau สำหรับสิทธิ์ของผู้ใช้และการรักษาความปลอดภัยระดับฟิลด์เมื่อผสานข้อมูลการปรับแต่งผลลัพธ์จากแหล่งข้อมูล Tableau ของคุณ</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_prompt_defense_GAI.png" alt="การป้องกันข้อความพรอมต์"></td><td><p><b>การป้องกันข้อความพรอมต์</b></p><ul><li><p>นโยบายของระบบจะช่วยจำกัดความไม่สมเหตุสมผลและลดโอกาสที่ LLM จะส่งออกผลลัพธ์ที่ไม่ได้ตั้งใจหรือเป็นอันตราย</p></li><li><p>LLM จะไม่ทำการคำนวณใดๆ เพื่อสร้างคำตอบเชิงวิเคราะห์</p></li><li><p>นโยบายของระบบอาจแตกต่างกันไปตามฟีเจอร์ของ Generative AI และกรณีการใช้งาน</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_data_masking_GAI.png" alt="การปกปิดข้อมูล"></td><td><p><b>การปกปิดข้อมูลตามรูปแบบ</b></p><ul><li><p>ตรวจหาและปกปิดข้อมูลที่ละเอียดอ่อนก่อนส่งพรอมต์ไปยัง LLM</p></li><li><p>การปกปิดข้อมูลรองรับหลายภูมิภาคและภาษา</p></li></ul><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปกปิดข้อมูล โปรดดู<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">การรองรับภาษาของภูมิภาคเลเยอร์การพิทักษ์ของ Einstein</a> และ<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">เลือกข้อมูลที่จะปกปิด</a>ในความช่วยเหลือของ Salesforce</p></td></tr><tr><td><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_toxicity_GAI.png" alt="การให้คะแนนความเป็นพิษ"></td><td><p><b>การให้คะแนนความเป็นพิษ</b></p><ul><li><p>Einstein Trust Layer จะให้คะแนนความเป็นพิษของเนื้อหา</p></li><li><p>คะแนนความเป็นพิษจะถูกบันทึกและจัดเก็บไว้ใน Data Cloud โดยเป็นส่วนหนึ่งของเส้นทางการตรวจสอบ</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/v0.0/tableau/th-th/Img/trust_layer_auditing_GAI.png" alt="การตรวจสอบ"></td><td><b>การตรวจสอบ</b><p>ใช้ได้กับ Tableau+ เท่านั้น</p><ul><li><p>พรอมต์ การตอบกลับ และสัญญาณความน่าเชื่อถือจะได้รับการบันทึกและจัดเก็บไว้ใน Data Cloud</p></li><li><p>ข้อเสนอแนะสามารถนำไปใช้ในการปรับปรุงเทมเพลตพรอมต์ได้</p></li><li><p>จัดเตรียมรายงานและแดชบอร์ดที่สร้างไว้ล่วงหน้าสำหรับการวิเคราะห์</p></li></ul><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับเส้นทางการตรวจสอบ โปรดดู<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">ข้อมูลการตรวจสอบและข้อเสนอแนะเกี่ยวกับ Einstein</a> ในความช่วยเหลือของ Salesforce</p></td></tr></tbody></table>