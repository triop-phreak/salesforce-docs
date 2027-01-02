---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7cfdd382619f958cdb5782252f81fd46962ed0317380437c82cc67897929c4e
title: ตั้งค่าแอป Tableau สําหรับ Microsoft 365
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/teams_set_up.md
canonical_url: https://help.tableau.com/current/online/th-th/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03d25da8f74fa847c2963b0e53d092e3e47bc6fa18a96468807e36c5030eeae6
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตั้งค่าแอป Tableau สําหรับ Microsoft 365

แอป Tableau สําหรับ Microsoft 365 ช่วยให้ผู้ใช้ของคุณเห็นและเข้าใจข้อมูลได้โดยไม่ต้องออกจากโฟลว์การทำงานเมื่อใช้แอป Teams ผู้ใช้ของคุณจะสามารถโต้ตอบกับมุมมอง Tableau (การแสดงเป็นภาพ) และเมตริก และรับข้อมูลสรุปและการแจ้งเตือนของ Tableau Pulse สำหรับเมตริกที่ผู้ใช้ติดตามด้วยส่วนเสริมของ Word และ PowerPoint ผู้ใช้ของคุณสามารถเพิ่มสแนปช็อตรูปภาพของมุมมองและเมตริกลงในเอกสารและสไลด์ของตนเอง และรีเฟรชสแนปช็อตเหล่านั้นเพื่อให้เป็นปัจจุบันอยู่เสมอด้วย Add-in ของ Excel คุณสามารถส่งออกข้อมูลจากมุมมอง Tableau และแหล่งข้อมูลที่เผยแพร่ไปยังเวิร์กชีต รีเฟรชข้อมูลแบบออนดีมานด์ และเผยแพร่ข้อมูล Excel กลับไปยัง Tableau Cloud

ในฐานะผู้ดูแล Tableau คุณต้องติดตั้งและกําหนดค่าแอปเพื่อเชื่อมต่อไซต์ Tableau ที่มีอยู่กับการปรับใช้ Microsoft 365 ของคุณคุณสามารถติดตั้งแอปสําหรับ Tableau Cloud ได้โดยตรงจาก Microsoft Apps Marketplaceหากต้องการติดตั้งแอปสําหรับ Tableau Server คุณต้องดาวน์โหลดและไซด์โหลดแอปดังกล่าว

หากต้องการข้อมูลเกี่ยวกับแอป Tableau สำหรับ Microsoft 365 โปรดดู[เข้าถึงเนื้อหา Tableau ใน Microsoft 365](https://help.tableau.com/current/online/th-th/teams_explore.htm)บทความนี้มีเนื้อหาเกี่ยวกับการตั้งค่าแอป

หมายเหตุ: หากคุณตั้งค่าภาษาใน Tableau หรือ Microsoft 365 เป็นภาษาที่รองรับ Tableau นอกเหนือจากภาษาอังกฤษ (สหรัฐอเมริกา) คุณอาจเห็นข้อความเป็นภาษาอังกฤษที่ไม่ได้แปลเป็นภาษาท้องถิ่น

## ดูเพิ่มเติม

- [คําถามที่พบบ่อยเกี่ยวกับแอป Tableau บน GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [บันทึกประจํารุ่นบน GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [บทแนะนําการเริ่มใช้งานบน YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## ข้อกำหนดเบื้องต้น

ในการตั้งค่าแอป Tableau สำหรับ Microsoft 365 คุณต้องมีแอป บัญชี และการกำหนดค่าต่อไปนี้

- Tableau Cloud หรือ Tableau Server เวอร์ชัน 2023.1 ขึ้นไป
- บัญชีผู้ดูแลไซต์สําหรับ Tableau Cloud หรือบัญชีผู้ดูแลเซิร์ฟเวอร์สําหรับ Tableau Server
- การสมัครใช้บริการ Microsoft 365 for Enterprise
- Microsoft Teams, Word และ PowerPoint
- บัญชีผู้ดูแล Microsoft 365
- ใบอนุญาตของผู้ใช้สําหรับทั้ง Tableau และ Microsoft 365 ที่แมปกันตามหนึ่งในแอตทริบิวต์การแมปผู้ใช้
- ช่วงที่อยู่ IP `4.152.0.0/15` และ `20.2.0.0/16` ที่ถูกเพิ่มไปยังรายการที่อนุญาตของคุณ (เฉพาะเมื่อเปิดใช้งานการกรอง IP บนไซต์ Tableau Cloud ของคุณ)

### แอตทริบิวต์การแมปผู้ใช้

หากต้องการอนุญาตการลงชื่อเพียงครั้งเดียวด้วย Tableau คุณจะต้องแมปบัญชีผู้ใช้ใน Microsoft 365 กับบัญชีผู้ใช้ใน Tableauคุณสามารถตั้งค่าการแมปนี้ได้โดยใช้แอตทริบิวต์จาก Microsoft Teams SDK หรือจากโปรไฟล์ Microsoft Entra ของผู้ใช้

#### แอตทริบิวต์ Microsoft Teams SDK

| แอตทริบิวต์ | คำอธิบาย |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/th-th/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | ที่อยู่อีเมลของผู้ใช้ Microsoft Teamsในบางกรณี ค่านี้จะแตกต่างจากอีเมลที่กําหนดไว้ใน Microsoft Entra |
| [User Principal Name](https://learn.microsoft.com/th-th/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | วิธีหลักที่ผู้ใช้เข้าสู่ระบบ Microsoft Entra |

#### แอตทริบิวต์โปรไฟล์ Microsoft Entra

| แอตทริบิวต์ | คำอธิบาย |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | สอดคล้องกับแอตทริบิวต์ `user.mail` และแสดงถึงที่อยู่อีเมลของผู้ใช้ |
| [Mail Nickname](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | สอดคล้องกับแอตทริบิวต์ `user.mailNickname` และแสดงถึงชื่อแทนสําหรับผู้ใช้ |
| [ID พนักงาน](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | สอดคล้องกับแอตทริบิวต์ `user.employeeId` และแสดงถึงตัวระบุพนักงานที่องค์กรกําหนดให้ |
| [On-Premise Distinguished Name](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | สอดคล้องกับแอตทริบิวต์ `user.onPremiseDistinguishedName` และแสดงถึงชื่อเฉพาะ (DN) ที่ซิงค์จาก Active Directory ในองค์กร |
| [On-Premise User Principal Name](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | สอดคล้องกับแอตทริบิวต์ `user.onPremiseUserPrincipalName` และแสดงถึง userPrincipalName ที่ซิงค์จาก Active Directory ในองค์กร |
| [On-premise SAM Account Name](https://learn.microsoft.com/th-th/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | สอดคล้องกับแอตทริบิวต์ `user.onPremiseSamAccountName` และแสดงถึง samAccountName ที่ซิงค์จาก Active Directory ในองค์กร |
| [Extension Attribute X](https://learn.microsoft.com/th-th/graph/extensibility-overview?tabs=http) | Microsoft Entra ให้คุณเพิ่มแอตทริบิวต์พิเศษได้สูงสุด 15 รายการในโปรไฟล์ Entra ของผู้ใช้หากไม่มีชื่อผู้ใช้ Tableau ใน Microsoft Entra ให้ใช้แอตทริบิวต์ส่วนขยายเพื่อจัดเก็บชื่อผู้ใช้ Tableau สําหรับผู้ใช้ Entra แต่ละราย |

## ปรับใช้แอปสำหรับ Tableau Cloud

คุณติดตั้งแอป Tableau Cloud ได้โดยตรงจาก Microsoft Apps Marketplaceหากต้องการติดตั้งแอป Tableau สําหรับ Tableau Server โปรดดู[คู่มือการตั้งค่า Tableau Server](https://help.tableau.com/current/server/th-th/teams_set_up.htm)

### ติดตั้งแอป Teams

นโยบายขององค์กรกําหนดว่าผู้ใช้สามารถติดตั้งแอปด้วยตนเองได้หรือไม่ หรือผู้ดูแลต้องติดตั้งแอปให้

1. เปิด[ศูนย์ผู้ดูแล Microsoft Teams](https://admin.teams.microsoft.com)
2. จากบานหน้าต่างนําทาง ให้เลือกแอป Teams > จัดการแอป
3. ค้นหาแอป Tableau จากนั้นเลือกแอป
4. เลือกว่าจะทำให้แอปพร้อมใช้งานสำหรับผู้ใช้ทั้งหมดหรือผู้ใช้เฉพาะราย
5. หากต้องการติดตั้งแอปล่วงหน้าให้ผู้ใช้ ให้เพิ่มนโยบายการตั้งค่าสำหรับแอป

### ติดตั้งส่วนเสริมของ Word, Excel และ PowerPoint

เมื่อคุณติดตั้งแอป Tableau สำหรับ Microsoft 365 ในศูนย์ผู้ดูแล Teams แอปจะถูกติดตั้งสำหรับ Word, Excel และ PowerPoint ด้วยอย่างไรก็ตาม หากต้องการให้ส่วนเสริมเหล่านี้พร้อมใช้งานสำหรับผู้ใช้ของคุณ คุณต้องยอมรับสิทธิ์เพิ่มเติม

1. เปิด[ศูนย์ผู้ดูแล Microsoft 365](https://admin.cloud.microsoft.com)
2. จากบานหน้าต่างนำทาง ให้เลือกการตั้งค่า > แอปที่ผสานรวม
3. ค้นหาแอป Tableau จากนั้นเลือกแอป
4. เลือกปรับใช้แอป
5. ทำให้แอปพร้อมใช้งานสำหรับผู้ใช้ทั้งหมดหรือผู้ใช้เฉพาะราย
6. ยอมรับสิทธิ์
7. ตรวจสอบและดำเนินการปรับใช้ให้เสร็จสิ้น

## กําหนดค่าแอป Tableau

หลังจากที่คุณติดตั้งแอป Tableau แล้ว Microsoft Teams จะแจ้งให้คุณตั้งค่าแอปคุณสามารถกําหนดค่าข้อมูลไซต์ของคุณเพื่อเชื่อมต่อแอปกับไซต์ Tableau ของคุณได้

### 1.การสร้างแอปที่เชื่อมต่อ

แอป Tableau สําหรับ Microsoft 365 ใช้แอปที่เชื่อมต่อเพื่อตรวจสอบสิทธิ์ผู้ใช้ด้วยการลงชื่อเพียงครั้งเดียวคุณสร้างแอปที่เชื่อมต่อนี้ได้ใน Tableau Cloud หรือ Tableau Server

1. ใน Tableau Cloud หรือ Tableau Server ให้สร้างแอปที่เชื่อมต่อที่เชื่อถือโดยตรงหากต้องการข้อมูลเพิ่มเติม โปรดดู[กําหนดค่าแอปที่เชื่อมต่อด้วยความเชื่อถือโดยตรงสําหรับ Tableau Cloud](https://help.tableau.com/current/online/th-th/connected_apps_direct.htm) หรือ[กําหนดค่าแอปที่เชื่อมต่อด้วยความเชื่อถือโดยตรงสําหรับ Tableau Server](https://help.tableau.com/current/server/th-th/connected_apps_direct.htm#create-a-connected-app)
    
    - หากคุณจํากัดรายการโดเมนที่อนุญาตสําหรับแอปที่เชื่อมต่อไว้เฉพาะโดเมนที่ระบุ ให้เพิ่มโดเมนต่อไปนี้ลงในรายการที่อนุญาต
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - หากผู้ใช้ของคุณจะเข้าถึงแอปจากแพลตฟอร์มอื่นของ Microsoft ให้เพิ่มโดเมนจากรายการ [URL ของ Microsoft 365](https://learn.microsoft.com/th-th/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide)
2. เปิดใช้แอปที่เชื่อมต่อ
3. สร้างข้อมูลลับของแอปที่เชื่อมต่อ
4. คัดลอก ID ไคลเอ็นต์ของแอปที่เชื่อมต่อ, ID ข้อมูลลับ และค่าข้อมูลลับบันทึกค่าเหล่านี้คุณต้องใช้ข้อมูลเหล่านี้เพื่อกําหนดค่าไซต์ Tableau ของคุณใน Microsoft 365

### 2.เพิ่มการกําหนดค่าไซต์ของคุณไปยังแอป Tableau

เมื่อเปิดแอป Tableau ใน Microsoft Teams หากคุณยังไม่ได้กําหนดค่าแอป คุณจะเห็นหน้าจอการตั้งค่าเมื่อต้องการเข้าถึงตัวเลือกการกำหนดค่าไซต์ใน Word และ PowerPoint ให้เลือกปุ่ม “การตั้งค่า” ที่ด้านล่างของแผงส่วนเสริม

1. สําหรับป้ายกํากับ ให้ตั้งชื่อไซต์ชื่อนี้จะปรากฏแก่ผู้ใช้แอป Microsoft 365หากคุณไม่ป้อนป้ายกํากับ แอปจะแสดงชื่อไซต์ฟิลด์นี้ไม่บังคับ
2. สำหรับชื่อไซต์ Tableau ให้ป้อนชื่อตามที่ปรากฏใน URL สำหรับไซต์ของคุณตัวอย่าง สำหรับ URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home` คุณจะต้องป้อน `mysitename`หากคุณกําลังเชื่อมต่อแอปกับ Tableau Server และต้องการใช้ไซต์เริ่มต้น ให้เว้นฟิลด์นี้ว่างไว้
3. สําหรับ URL ฐานให้ป้อนส่วนของ URL ไซต์ที่ลงท้ายด้วย `tableau.com`เช่น `https://us-west-2b.online.tableau.com`
4. สําหรับแอตทริบิวต์การแมปผู้ใช้ให้เลือกแอตทริบิวต์ Microsoft Entra ที่ใช้ในการตรวจสอบสิทธิ์ผู้ใช้ด้วยการลงชื่อเพียงครั้งเดียว
5. สําหรับ ID แอปที่เชื่อมต่อ, ID ข้อมูลลับของแอปที่เชื่อมต่อและค่าข้อมูลลับของแอปที่เชื่อมต่อ ให้วางค่าที่คุณคัดลอกขณะที่สร้างแอปที่เชื่อมต่อ
6. เลือกเพิ่มการกําหนดค่าไซต์

แอป Tableau ทดสอบการเชื่อมต่อก่อนที่จะบันทึกรายละเอียดการกําหนดค่าระบบจะไม่เพิ่มการกําหนดค่าไซต์หากแอปไม่สามารถเชื่อมต่อกับ Tableau ได้ความล้มเหลวนี้อาจเป็นเพราะแอปที่เชื่อมต่อไม่สามารถตรวจสอบสิทธิ์ได้ ไม่ได้เปิดใช้งานแอปที่เชื่อมต่อ ข้อมูลไซต์ไม่ถูกต้อง หรือเนื่องจากบัญชีที่คุณใช้ไม่ใช่บัญชีผู้ดูแลระบบ Tableauนอกจากนี้ยังอาจหมายความว่าแอปไม่สามารถเข้าถึง Tableau Server ได้เนื่องจากมีไฟร์วอลล์ป้องกันอยู่

## เพิ่มหรือลบการกำหนดค่าไซต์

หลังจากที่คุณเพิ่มการกําหนดค่าไซต์แล้ว คุณสามารถเพิ่มไซต์หรือลบการกําหนดค่าไซต์ที่มีอยู่ได้

1. ในแอป Tableau สําหรับ Microsoft Teams ให้เลือกแท็บการกําหนดค่าหรือบนแผงส่วนเสริมของ Word หรือ PowerPoint ให้เลือกปุ่ม**การตั้งค่า**
2. ในส่วนการกําหนดค่า ให้เลือกแท็บการกําหนดค่าไซต์ Tableau
3. หากต้องการเพิ่มไซต์ ให้เลือกเพิ่มรายละเอียดไซต์หรือหากต้องการลบไซต์ ให้เลือกไอคอนลบสําหรับไซต์นั้นเพื่อให้ตัวเลือกเหล่านี้ปรากฏขึ้น คุณต้องเป็นผู้ดูแลไซต์บนไซต์ Tableau ที่คุณเชื่อมต่ออยู่ในปัจจุบัน

## เปิดใช้งานข้อมูลสรุป Tableau Pulse ใน Tableau Cloud

ผู้ใช้ของคุณจะได้รับข้อมูลสรุปและข้อความแจ้งเตือนใน Microsoft Teams เกี่ยวกับเมตริก Tableau Pulse ที่ตนติดตามการตั้งค่าไซต์ Tableau Cloud จะควบคุมช่องทางที่เปิดใช้งานข้อมูลสรุปและการแจ้งเตือนหากคุณติดตั้งแอป Microsoft 365 แต่ไม่ได้เปิดใช้งานการตั้งค่าข้อมูลสรุปสำหรับ Teams ผู้ใช้ของคุณจะไม่สามารถรับข้อมูลสรุปใน Teams ได้หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าไซต์ Tableau สำหรับข้อมูลสรุป โปรดดูที่[กําหนดค่าข้อมูลสรุป](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#digest-time)