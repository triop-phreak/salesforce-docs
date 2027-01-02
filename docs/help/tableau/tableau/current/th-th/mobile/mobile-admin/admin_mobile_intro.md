---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5e97e7588ee5c6e9e4ec292717e7f022d211c1d959d2ee5b800ff25e446b9d7
title: คู่มือการนำไปใช้งานของ Tableau Mobile
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/th-th/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33aec543a42efa8833500b188e17b3506810404bddccef44d8207f6cf2a5326
description: หากคุณเป็นผู้ดูแลระบบ Tableau ให้ใช้คู่มือนี้เพื่อปรับใช้แอป Tableau Mobile กับทั้งองค์กรของคุณ
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# คู่มือการนำไปใช้งานของ Tableau Mobile

หากคุณเป็นผู้ดูแลระบบ Tableau ให้ใช้คู่มือนี้เพื่อปรับใช้แอป Tableau Mobile กับทั้งองค์กรของคุณ

> [!TIP]
> 
> **เคล็ดลับ**: หากต้องการดูฟีเจอร์ของแอปสำหรับผู้ใช้ โปรดดูที่[ภาพรวมของ Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/th-th/tableau_mobile_overview.htm)

## ก่อนที่คุณจะปรับใช้

ควรอ่าน[ข้อมูลจำเพาะทางเทคนิคสำหรับ Tableau Mobile](https://www.tableau.com/th-th/products/techspecs#mobile) เพื่อดูข้อกำหนดเกี่ยวกับระบบปฏิบัติการและเวอร์ชันของ Tableau

อ่าน[ปัญหาที่ทราบสำหรับ Tableau Mobile](https://www.tableau.com/th-th/support/known-issues) เพื่อเรียนรู้เกี่ยวกับปัญหาที่ยังไม่ได้รับการแก้ไขและปัญหาที่แก้ไขล่าสุด

## ปรับใช้แอปโดยไม่ใช้การจัดการอุปกรณ์มือถือ

หากองค์กรของคุณไม่ได้จัดการอุปกรณ์มือถือหรือแอปพลิเคชัน ขอให้ผู้ใช้ดาวน์โหลด Tableau Mobile ลงในอุปกรณ์มือถือของตนโดยตรงจาก App Store หรือ Google Play:

- [Tableau Mobile สำหรับ iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927) บน App Store
- [Tableau Mobile สำหรับ Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) บน Google Play

การอัปเดตของแต่ละอุปกรณ์จะได้รับการจัดการเมื่อ Tableau Mobile มีการอัปเดต หากคุณต้องการให้ผู้ใช้ใช้เวอร์ชันล่าสุดอยู่เสมอ แนะนำให้เปิดใช้งานการอัปเดตแอปอัตโนมัติในการตั้งค่าระบบ

**หมายเหตุ:** Tableau Mobile ไม่มีใน Apple App Store ในจีนแผ่นดินใหญ่

## ปรับใช้แอปด้วยการจัดการอุปกรณ์มือถือ

ระบบการจัดการอุปกรณ์มือถือ (MDM) จะควบคุมอุปกรณ์มือถือทั้งหมด โดยให้ผู้ดูแลระบบตรวจสอบ อัปเดต และลบแอปพลิเคชันและข้อมูลใดๆ ได้จากระยะไกล

หากคุณต้องการให้ผู้ใช้ Tableau Mobile ใช้งานได้จากแคตตาล็อกของแอปภายใน ให้เพิ่มแคตตาล็อกดังกล่าวในระบบ MDM ของคุณโดยใช้คำแนะนำด้านล่าง

- [ความช่วยเหลือเกี่ยวกับ VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [ความช่วยเหลือเกี่ยวกับ MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [ความช่วยเหลือเกี่ยวกับ Citrix Endpoint Management](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (เดิมคือ XenMobile)
- [ความช่วยเหลือเกี่ยวกับ Microsoft Intune](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add)

**หมายเหตุ:** แม้ว่าผู้ให้บริการ MDM รายอื่นอาจทำงานกับ Tableau Mobile แต่ก็อาจไม่ได้ทดสอบหรือรองรับการทำงานโดย Tableau

## ปรับใช้แอปด้วยการจัดการแอปพลิเคชันมือถือ

เมื่อใช้ระบบการจัดการแอปพลิเคชันมือถือ (MAM) ผู้ดูแลระบบจะสามารถควบคุมและอัปเดตแอปพลิเคชันที่ต้องการได้โดยไม่เข้าไปดำเนินการใดๆ กับแอปพลิเคชันและข้อมูลส่วนบุคคล

หากคุณต้องการให้ผู้ใช้ Tableau Mobile ใช้งานได้จากแคตตาล็อกของแอปภายใน ให้ทำตามคำแนะนำจากระบบ MAM ของคุณและเพิ่มแอปเฉพาะสำหรับผู้ให้บริการตามรายการด้านล่าง

**แอป Tableau Mobile สำหรับ Workspace ONE กำลังจะเลิกใช้**

หากต้องการให้ผู้ใช้ของคุณเข้าถึง Tableau Mobile ได้อย่างต่อเนื่อง โปรดขอให้ผู้ใช้ดาวน์โหลดแอป Tableau Mobile เริ่มต้น หรือปรับใช้แอป Tableau Mobile สำหรับ Microsoft Intune เมื่อมีการเลิกใช้แอป Tableau Mobile สำหรับ Workspace ONE แล้ว แอปนั้นจะถูกลบออกจาก App Store ผู้ใช้ที่ติดตั้งแอป Tableau Mobile สำหรับ Workspace ONE ไว้แล้วจะยังคงสามารถเข้าถึงแอปได้ต่อไป แต่จะไม่มีการรับประกันฟังก์ชันการทำงานของแอปที่เลิกใช้แล้ว

| ระบบ | เอกสาร | แอป |
| --- | --- | --- |
| BlackBerry UEM | [ความช่วยเหลือเกี่ยวกับ BlackBerry UEM](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [แอป Android สำหรับ BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[แอป iOS สำหรับ BlackBerry](https://apps.apple.com/us/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [ความช่วยเหลือเกี่ยวกับ Microsoft Intune](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add) | [แอป Android สำหรับ Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[แอป iOS สำหรับ Intune](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [ความช่วยเหลือเกี่ยวกับ VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [แอป iOS สำหรับ Workspace ONE](https://apps.apple.com/us/app/tableau-mobile-workspace-one/id1367669730) |

หากคุณใช้ Tableau Mobile สำหรับ BlackBerry หรือ Tableau Mobile สำหรับ Workspace ONE ขอแนะนำให้ผู้ใช้ดาวน์โหลดแอปเวอร์ชันล่าสุด ทั้งนี้ไม่รองรับเวอร์ชันดั้งเดิม (เวอร์ชัน 19.225.1731 และเก่ากว่า) อีกต่อไป

**ข้อจำกัดความรับผิดชอบ:** รายละเอียดคำแนะนำของ MDM และ MAM อยู่นอกเหนือขอบเขตของเอกสารและการสนับสนุนของ Tableau หากต้องการความช่วยเหลือเพิ่มเติม โปรดติดต่อผู้ให้บริการ MDM หรือ MAM ของคุณ

## ตั้งค่า Tableau Mobile สำหรับ Intune ด้วย Microsoft Entra ID

ตามที่ประกาศโดย Microsoft Intune [แอป iOS และแอป iOS ที่ห่อหุ้มโดยใช้ Intune App SDK จะต้องลงทะเบียนแอป Azure AD](https://learn.microsoft.com/en-us/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration) Tableau Mobile สำหรับ Intune จะต้องลงทะเบียนในสภาพแวดล้อม Microsoft Entra ID (เดิมคือ Azure Active Directory) ของคุณภายในวันที่ 31 มีนาคม 2024 เพื่อให้บรรลุเป้าหมายนี้ ผู้ดูแล Microsoft Entra จะต้องให้ความยินยอมในนามองค์กรของคุณเพื่อให้ Tableau Mobile สำหรับ Intune เข้าถึง API ที่สื่อสารกับปลายทาง Intune API เหล่านี้จะอนุญาตให้ Tableau Mobile สำหรับ Intune ดึงข้อมูลนโยบาย MAM หากคุณไม่ให้ความยินยอม ผู้ใช้จะไม่สามารถเข้าถึงแอป Tableau Mobile สำหรับ Intune ได้หลังจากวันที่ 31 มีนาคม 2024

การปรับใช้ Tableau Mobile สำหรับ Intune ทั้งใหม่และที่มีอยู่เดิม จะต้องทำตามขั้นตอนต่อไปนี้เพื่อให้ความยินยอม

1. กรอกตัวเลือก A หรือตัวเลือก B ให้ครบถ้วนเพื่อให้ความยินยอม
    1. 1. ผู้ดูแล Microsoft Entra จะต้องป้อน URL ต่อไปนี้ โดยแทน `{tenent_id}` ด้วย ID องค์กรของคุณ ID นี้จะพบได้ในการตั้งค่ากลุ่มผู้ใช้ภายในสภาพแวดล้อม Microsoft Entra ของคุณ
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            `{client_id}` ใน URL คือ ID แอปพลิเคชันทั่วไปสำหรับ Tableau Mobile สำหรับ Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`
        2. ![กล่องโต้ตอบการร้องขอสิทธิ์ของ Microsoft](/tableau/current/th-th/mobile/mobile-admin/th-th/Img/intune_ad_consent.png)
            
            ในหน้าจอสิทธิ์ที่ร้องขอ ให้เลือกยอมรับ
    2. 1. ผู้ดูแล Microsoft Entra จะต้องดาวน์โหลดแอป [Tableau Mobile สำหรับ Intune](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) จาก App Store ของ iOS
        2. เข้าสู่ระบบแอป Tableau Mobile สำหรับ Intune
        3. ![กล่องโต้ตอบการร้องขอสิทธิ์ของ Microsoft](/tableau/current/th-th/mobile/mobile-admin/th-th/Img/intune_app_consent.png)
            
            ในหน้าจอสิทธิ์ที่ร้องขอ ให้เลือกให้ความยินยอมในนามองค์กรของคุณ จากนั้นเลือกยอมรับ
2. ในศูนย์สำหรับผู้ดูแล Microsoft Entra ให้เลือกแอปพลิเคชันองค์กร > Tableau Mobile สำหรับ Intune > สิทธิ์ ตรวจสอบว่าได้รับความยินยอมทั้ง Microsoft Graph และ Microsoft Mobile Application Management
    
    ![สิทธิ์ของ Tableau Mobile สำหรับ Intune](/tableau/current/th-th/mobile/mobile-admin/th-th/Img/intune_permissions.png)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการให้ความยินยอม โปรดดูบทความวิธีใช้ Microsoft Entra ต่อไปนี้:
    
    - [ให้ความยินยอมต่อแอปพลิเคชันแก่ผู้ดูแลทั่วทั้งกลุ่มผู้ใช้](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [ความยินยอมของผู้ใช้และผู้ดูแลใน Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
3. กำหนดผู้ใช้และกลุ่มให้กับแอป Tableau Mobile สำหรับ Intune และตรวจสอบว่าผู้ใช้ที่คุณเพิ่มมีใบอนุญาต Intune ที่ถูกต้อง ทำตามคำแนะนำในบทความช่วยเหลือ Microsoft Entra: [จัดการการกำหนดผู้ใช้และกลุ่มให้กับแอปพลิเคชัน](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal)
4. หากต้องการตรวจสอบการลงทะเบียน Microsoft Entra ID ให้ตั้งค่าคีย์การกำหนดค่าแอป `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` เป็น `true` หากต้องการข้อมูลเกี่ยวกับการใช้คีย์กำหนดค่าแอป โปรดดู[ปรับแต่ง Tableau Mobile ด้วย AppConfig](https://help.tableau.com/current/mobile/mobile-admin/th-th/admin_mobile_ace.htm)
5. กำหนดนโยบายการป้องกันแอปให้กับ Tableau Mobile สำหรับ Intune เมื่อคุณกำหนดนโยบาย ภายใต้ "แอปสาธารณะ" ให้เลือก Tableau Mobile สำหรับ Intune เพื่อกำหนดเป้าหมายแอปโดยเจาะจง หากต้องการคำแนะนำเกี่ยวกับวิธีกำหนดนโยบายการป้องกันแอป โปรดดูบทความช่วยเหลือของ Microsoft Entra: [วิธีสร้างและกำหนดนโยบายการป้องกันแอป](https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policies)