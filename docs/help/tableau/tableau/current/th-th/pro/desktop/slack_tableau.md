---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec1c17f780f968086efc2e07f52968db44df25ee453efa411946cd68bf876010
title: ใช้แอป Tableau สำหรับ Slack
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaf3b5d02315c20c614a5d9672988a2567b292aac6253b63d87a42e768478900
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รับการแจ้งเตือน ค้นหา และแชร์โดยใช้แอป Tableau สำหรับ Slack

แอป Tableau สำหรับ Slack ช่วยให้คุณทำงานและทำงานร่วมกันได้จากทุกที่ที่คุณใช้งาน Slack ใน Tableau 2023.1 หรือใหม่กว่า คุณสามารถค้นหามุมมองและเวิร์กบุ๊ก และเข้าถึงเนื้อหา Tableau ที่คุณชื่นชอบและที่ดูล่าสุดได้อย่างง่ายดายจากแอป Tableau สำหรับ Slack แอป Tableau สำหรับ Slack ยังให้คุณเห็นการแสดงเป็นภาพแบบสแนปช็อต พร้อมลิงก์กลับไปยังไซต์ Tableau ของคุณเพื่อการสำรวจเพิ่มเติม ฟีเจอร์บางอย่าง (เช่น การแชร์และการค้นหาเนื้อหา Tableau จาก Slack) ยังไม่พร้อมใช้งานใน Tableau Server ขณะนี้ ผู้ใช้ Tableau Server สามารถรับการแจ้งเตือนได้

ใน Tableau 2021.3 และใหม่กว่า คุณสามารถรับการแจ้งเตือน Tableau ใน Slack สำหรับการแจ้งเตือนตามข้อมูล กิจกรรมการแชร์ และการกล่าวถึงความคิดเห็น ถ้าการแจ้งเตือนมีมุมมองหรือเวิร์กบุ๊กที่คุณสามารถเข้าถึงได้ การแจ้งเตือนจะมีสแนปช็อตแบบภาพด้วย

ผู้ดูแลระบบสามารถเชื่อมต่อไซต์ Tableau กับพื้นที่ทำงานของ Slack เพื่อเปิดใช้งานแอป Tableau สำหรับ Slack สำหรับทั้งองค์กร หากต้องการข้อมูลเพิ่มเติม โปรดดู "ผสาน Tableau เข้ากับพื้นที่ทำงานของ Slack" ในความช่วยเหลือของ [Tableau Cloud](https://help.tableau.com/current/online/th-th/slack_admin.htm) หรือ [Tableau Server](https://help.tableau.com/current/server/th-th/slack_admin.htm)

หลังจากที่ผู้ดูแลระบบ Tableau เชื่อมต่อไซต์ Tableau ของคุณกับพื้นที่ทำงานของ Slack:

1. เพิ่มแอป Tableau สำหรับ Slack
2. เลือก**เชื่อมต่อกับ Tableau**
3. เข้าสู่เว็บไซต์ Tableau ของคุณ
4. อนุญาตแอปโดยเลือก**อนุญาต**

**หมายเหตุ:** หากต้องการข้อมูลเกี่ยวกับความเป็นส่วนตัว โปรดดู [นโยบายความเป็นส่วนตัว](https://www.salesforce.com/company/privacy)

## ค้นหา แชร์ และเข้าถึงรายการล่าสุดและรายการโปรดจาก Slack

จากแท็บ**หน้าหลัก**ของแอป Tableau สำหรับ Slack คุณสามารถค้นหามุมมองและเวิร์กบุ๊กบนไซต์ Tableau Cloud ของคุณได้

หลังจากที่คุณพบเนื้อหา Tableau ที่ต้องการแล้ว ให้เลือกชื่อเนื้อหา Tableau เพื่อเปิดโดยตรงใน Tableau หรือเลือก “แชร์” เพื่อส่งเนื้อหาไปยังบุคคลหรือช่องทาง Slack คุณยังสามารถเขียนข้อความที่กำหนดเองเพื่อให้บริบทเกี่ยวกับเนื้อหา Tableau ที่คุณแชร์อยู่ได้

![ป๊อปโอเวอร์ “ค้นหา” ในแอป Tableau สำหรับ Slack จะแสดงผลลัพธ์สำหรับเวิร์กบุ๊ก Tableau สองรายการ](/tableau/current/th-th/pro/desktop/th-th/Img/slack_search.png)

เลือก**แชร์พร้อมกับสแนปช็อต**เพื่อรวมการแสดงตัวอย่าง (การแสดงลิงก์ Slack) ของเนื้อหา Tableau ในข้อความของคุณ คุณสามารถแชร์สแนปช็อตได้หากเนื้อหา Tableau ไม่มีตัวกรองที่จำกัดการเข้าถึงข้อมูล (เช่น ความปลอดภัยระดับแถว) สแนปช็อตจะปรากฏแก่ทุกคนที่คุณแชร์ด้วย โดยไม่คำนึงถึงระดับการเข้าถึง

![ลิงก์ Tableau ที่แชร์ใน Slack รวมถึงลิงก์ที่แสดงพร้อมภาพตัวอย่างของเวิร์กบุ๊กและรายละเอียดเวิร์กบุ๊ก](/tableau/current/th-th/pro/desktop/th-th/Img/slack_unfurl.png)

และโดยไม่ต้องออกจาก Slack คุณสามารถเข้าถึงเนื้อหา Tableau ที่ได้ดูล่าสุดและรายการโปรดของ Tableau ได้ จากแท็บ**หน้าหลัก**ของแอป Tableau สำหรับ Slack คุณจะเห็นมุมมอง Tableau หรือเวิร์กบุ๊กห้ารายการที่คุณเยี่ยมชมล่าสุด คุณยังสามารถเข้าถึงมุมมองหรือเวิร์กบุ๊กของ Tableau ที่คุณชื่นชอบได้ห้ารายการ

เลือกชื่อมุมมองหรือเวิร์กบุ๊กของ Tableau เพื่อเปิดโดยตรงใน Tableau หรือเลือกเมนูการดำเนินการเพิ่มเติม (...) เพื่อแชร์เนื้อหา Tableau ที่ชื่นชอบหรือดูล่าสุดได้

## รับการแจ้งเตือน Tableau ใน Slack

#### ความคิดเห็น

รับการแจ้งเตือนเมื่อคุณ @mention ในความคิดเห็นเพื่อให้การสนทนาดำเนินต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [ความคิดเห็นเกี่ยวกับมุมมอง](https://help.tableau.com/current/pro/desktop/th-th/comment.htm)

![การแจ้งเตือน Slack ที่แสดงว่าผู้ใช้รายอื่นกล่าวถึงคุณในความคิดเห็นใน Tableau](/tableau/current/th-th/pro/desktop/th-th/Img/slack_mention.png)

#### แชร์

ดูว่าเมื่อใดที่เพื่อนร่วมทีมส่งเนื้อหา Tableau ในแบบของคุณมา รวมถึงมุมมอง เวิร์กบุ๊ก และอื่นๆ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการแชร์ โปรดดู[แชร์เนื้อหาเว็บ](https://help.tableau.com/current/pro/desktop/th-th/shareworkbooks.htm)

![ตัวอย่างของเวิร์กบุ๊ก Tableau ใน Slack ที่แชร์กับคุณ](/tableau/current/th-th/pro/desktop/th-th/Img/slack_share.png)

#### การแจ้งเตือนตามข้อมูล

คุณสามารถระบุเกณฑ์สำหรับข้อมูลของคุณและรับการแจ้งเตือนเมื่อถึงเกณฑ์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ส่งการแจ้งเตือนตามข้อมูลจาก Tableau Cloud หรือ Tableau Server](https://help.tableau.com/current/pro/desktop/th-th/data_alerts.htm)

![การแจ้งเตือน Slack เกี่ยวกับแดชบอร์ด Tableau ที่ถึงเกณฑ์ที่กำหนด ](/tableau/current/th-th/pro/desktop/th-th/Img/slack_dda.png)

## จัดการการแจ้งเตือน Tableau สำหรับ Slack

ผู้ดูแลไซต์ Tableau ของคุณสามารถเปิดหรือปิดใช้งานการแจ้งเตือนทั้งหมดทั่วทั้งไซต์ได้ ผู้ดูแลระบบ Tableau และผู้ดูแลระบบพื้นที่ทำงานของ Slack จะผสานรวมไซต์ Tableau ของคุณกับ Slack และควบคุมว่าผู้ใช้ไซต์สามารถรับการแจ้งเตือนได้หรือไม่ หากเปิดใช้งานและผู้ดูแลไซต์ Tableau ของคุณอนุญาตการแจ้งเตือน ผู้ใช้ไซต์ทั้งหมดสามารถรับการแจ้งเตือนใน Slack ผ่านแอป Tableau สำหรับ Slack ในบางครั้งการตั้งค่าการแจ้งเตือนจะไม่พร้อมให้บริการเนื่องจากไซต์มีการตั้งค่าอื่นที่กำหนดค่าเอาไว้แล้ว ซึ่งจะส่งผลต่อการแจ้งเตือนต่างๆ

หากต้องการควบคุมว่าจะให้การแจ้งเตือนใดปรากฏในพื้นที่ทำงานของ Slack ของคุณ หรือหากต้องการปิดใช้งานการแจ้งเตือน Slack ที่ด้านบนของหน้า ให้คลิกรูปโปรไฟล์หรือชื่อย่อของคุณแล้วเลือก**การตั้งค่าบัญชีของฉัน**

![เมนู “การตั้งค่าบัญชีของฉัน” ใน Tableau](/tableau/current/th-th/pro/desktop/th-th/Img/useracct_menus_acct.png)

ใต้การแจ้งเตือน ให้เลือกหรือล้างกล่องทำเครื่องหมายใต้ **Slack** สำหรับการกล่าวถึงความคิดเห็น แชร์ และการแจ้งเตือนข้อมูล

![การตั้งค่าการแจ้งเตือน Slack รวมถึงการกล่าวถึงในความคิดเห็น การแชร์ และการแจ้งเตือนตามข้อมูล](/tableau/current/th-th/pro/desktop/th-th/Img/slack_notifysettings.png)

เลือกบันทึกการเปลี่ยนแปลง

หากต้องการข้อมูลเพิ่มเติม โปรดดู**เปลี่ยนการตั้งค่าการแจ้งเตือน**ใน[จัดการการตั้งค่าบัญชีของคุณ](https://help.tableau.com/current/pro/desktop/th-th/useracct.htm)

## รับคำตอบที่เชื่อถือได้โดยการเชื่อมต่อ Slackbot กับโปรโตคอลบริบทโมเดล (MCP) ของ Tableau

หลังจากที่คุณเชื่อมต่อโปรโตคอลบริบทโมเดล (MCP) ของ Tableau กับ Slackbot แล้ว คุณสามารถถาม Slackbot เกี่ยวกับข้อมูลของคุณในภาษาธรรมดาได้ Tableau MCP มีพื้นฐานมาจากบริบทและข้อมูลของคุณ ดังนั้นคุณจึงสามารถจัดการไซต์ Tableau และถามคำถามติดตามกับ Slackbot ทั้งในข้อความของ Slack, แคนวาส Slack หรือเครื่องมืออื่นๆ ที่เชื่อมต่อกับ Slackbot ผ่าน MCP หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับ Tableau MCP โปรดดู[เอกสารประกอบเกี่ยวกับ Tableau MCP บน GitHub](https://tableau.github.io/tableau-mcp/)

1. [รวม Tableau กับพื้นที่ทำงานของ Slack](https://help.tableau.com/current/online/th-th/slack_admin.htm) หากมีการผสานรวม Tableau และ Slack ไว้แล้ว ผู้ดูแล Tableau ของคุณอาจต้อง[ยกเลิกการเชื่อมต่อไซต์ Tableau ของคุณจาก Slack](https://help.tableau.com/current/server/th-th/slack_admin.htm#disconnect-a-tableau-site-from-slack) และเชื่อมต่อใหม่เพื่อรับการอัปเดตล่าสุด
2. [เพิ่มแอป Tableau สำหรับ Slack](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace) คุณอาจต้องมีผู้ดูแล Slack ที่จะดำเนินขั้นตอนนี้
3. เปิด Slack จากนั้นเปิดการสนทนากับ Slackbot
4. คลิกไอคอนแอป (ปลั๊ก) เพื่อยืนยันว่า Tableau MCP เชื่อมต่ออยู่
5. ถาม Slackbot เกี่ยวกับข้อมูลของคุณโดยใช้ภาษาสนทนา

หลังจากตั้งค่า Tableau MCP แล้ว ให้ลองถาม Slackbot เช่น “คุณมีสิทธิ์เข้าถึงแหล่งข้อมูลใด” หรือ “คุณสามารถสร้างข้อมูลเชิงลึกอะไรได้บ้างจากข้อมูลของฉันใน Tableau”

และคุณสามารถสร้างทักษะที่ระบุเวิร์กโฟลว์เฉพาะของบริษัทหรือแนวทางปฏิบัติที่ดีที่สุดสำหรับการใช้ Tableau ได้ ตัวอย่างเช่น สร้างทักษะ Slackbot ที่สร้างรายงานรายสัปดาห์โดยการรวบรวมข้อมูลเชิงลึกจากมุมมอง แหล่งข้อมูล และเมตริก Tableau Pulse หากต้องการข้อมูลเพิ่มเติม โปรดดู[วิธีใช้ Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot)

วิธี[ใช้ Tableau MCP ร่วมกับ Slackbot ในไซต์ Tableau หลายแห่ง](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. ยกเลิกการเชื่อมต่อ Slack จากไซต์ Tableau ของคุณ
2. เข้าสู่ระบบไซต์ Tableau อื่นใน Slack
3. เชื่อมต่ออีกครั้งใน Slackbot