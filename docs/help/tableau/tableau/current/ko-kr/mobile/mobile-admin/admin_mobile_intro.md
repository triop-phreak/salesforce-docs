---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75d8a5442b51ff5c80837252f77381c153924c4c0bae0e56d230b344f535ebff
title: Tableau Mobile 배포 가이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 865f9a7c9db75497d1010358409b831c7eedc35e3e5bb4f9c0ea91b1a8eef4ef
description: Tableau 관리자인 경우 이 가이드를 사용하여 Tableau Mobile 앱을 조직 전체에 배포하십시오
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Mobile 배포 가이드

Tableau 관리자인 경우 이 가이드를 사용하여 Tableau Mobile 앱을 조직 전체에 배포하십시오.

> [!TIP]
> 
> **팁:** 사용자를 위한 앱 기능을 확인하려면 [Tableau Mobile 개요](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_overview.htm)를 확인하십시오.

## 배포하기 전

[Tableau Mobile의 기술 사양](https://www.tableau.com/ko-kr/products/techspecs#mobile)에서 운영 체제 및 Tableau 버전 요구 사항을 확인하십시오.

[Tableau Mobile의 알려진 문제](https://www.tableau.com/ko-kr/support/known-issues)를 검토하여 미결 문제와 최근에 수정된 문제에 대해 알아보십시오.

## 휴대기기 관리 없이 앱 배포

조직에서 휴대기기 또는 응용 프로그램을 관리하지 않는 경우 사용자에게 App Store 또는 Google Play에서 Tableau Mobile을 휴대기기로 직접 다운로드할 것을 요청하십시오.

- App Store의 [iOS용 Tableau Mobile](https://itunes.apple.com/us/app/tableau-mobile/id434633927)
- Google Play의 [Android용 Tableau Mobile](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)

Tableau Mobile에 대한 업데이트가 제공되면 각 기기의 업데이트 서비스를 통해 처리됩니다.사용자가 항상 최신 버전을 사용하기를 원한다면 시스템 설정에서 자동 앱 업데이트를 사용해야 한다는 지침을 알려주십시오.

**참고:** 중국 본토의 Apple App Store에서 Tableau Mobile을 사용할 수 없습니다.

## 휴대기기 관리로 앱 배포

MDM(휴대기기 관리) 시스템은 원격으로 응용 프로그램 및 데이터를 모니터링하고, 업데이트하고, 제거할 수 있는 기능을 관리자에게 제공하여 전체 휴대기기를 제어합니다.

사용자가 Tableau Mobile을 내부 앱 카탈로그에서 사용할 수 있게 하려면 아래 지침을 따라 MDM 시스템에 추가하십시오.

- [VMware Workspace ONE 도움말](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron 도움말](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management 도움말](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app)(이전 명칭: XenMobile)
- [Microsoft Intune 도움말](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add)

**참고:** Tableau Mobile에서 다른 MDM 제공업체가 작동할 수 있지만 Tableau를 통해 테스트되거나 지원되지 않습니다.

## 모바일 응용 프로그램 관리로 앱 배포

MAM(모바일 응용 프로그램 관리) 시스템을 사용하면 관리자가 개인 응용 프로그램 및 데이터를 그대로 둔 상태에서 특정 응용 프로그램을 제어하고 업데이트할 수 있습니다.

내부 앱 카탈로그에서 Tableau Mobile을 사용할 수 있게 하려면 MAM 시스템의 지침을 따르고 아래 나열된 공급자별 앱을 추가하십시오.

**Tableau Mobile for Workspace ONE 앱이 사용 중지될 예정입니다.**

사용자가 Tableau Mobile에 중단 없이 액세스할 수 있도록 기본 Tableau Mobile 앱을 다운로드하도록 안내하거나 Microsoft Intune용 Tableau Mobile 앱을 배포하십시오.Tableau Mobile for Workspace ONE 앱이 사용 중지되면 App Store에서 제거됩니다.이미 Tableau Mobile for Workspace ONE 앱을 설치한 사용자는 계속 앱에 액세스할 수 있지만, 사용 중지된 앱의 기능은 보장되지 않습니다.

| 시스템 | 설명서 | 앱 |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM 도움말](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [BlackBerry용 Android 앱](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[BlackBerry용 iOS 앱](https://apps.apple.com/us/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune 도움말](https://docs.microsoft.com/en-us/mem/intune/apps/apps-add) | [Intune용 Android 앱](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[Intune용 iOS 앱](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE 도움말](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [Workspace ONE용 iOS 앱](https://apps.apple.com/us/app/tableau-mobile-workspace-one/id1367669730) |

Tableau Mobile for BlackBerry 또는 Tableau Mobile for Workspace ONE을 사용하는 경우 사용자에게 최신 버전의 앱을 다운로드하도록 지시하십시오.레거시 버전(버전 19.225.1731 이하)은 더 이상 지원되지 않습니다.

**고지 사항**: MDM 및 MAM에 대한 세부 지침은 Tableau 설명서 및 지원의 범위를 벗어납니다.추가적인 도움이 필요한 경우 MDM 또는 MAM 공급업체에 문의하십시오.

## Microsoft Entra ID를 사용하여 Intune용 Tableau Mobile 설정

Microsoft Intune에서 발표한 바와 같이, [Intune App SDK를 사용하는 래핑된 iOS 앱과 iOS 앱에는 Azure AD 앱 등록이 필요합니다](https://learn.microsoft.com/ko-kr/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).2024년 3월 31일까지 Intune용 Tableau Mobile을 Microsoft Entra ID(이전의 Azure Active Directory) 환경에 등록해야 합니다.그러려면 Microsoft Entra 관리자가 조직을 대신하여 Intune용 Tableau Mobile이 Intune 끝점과 통신하는 API에 액세스하는 데 동의해야 합니다.이러한 API를 사용하면 Intune용 Tableau Mobile이 MAM 정책을 검색할 수 있습니다.동의하지 않으면 사용자는 2024년 3월 31일 이후 Intune용 Tableau Mobile 앱에 액세스할 수 없습니다.

Intune용 Tableau Mobile의 신규 배포와 기존 배포 모두에서 동의하려면 다음 절차를 완료해야 합니다.

1. 옵션 A 또는 옵션 B를 완료하여 동의하십시오.
    1. 1. Microsoft Entra 관리자는 `{tenent_id}`를 조직의 ID로 바꿔서 다음 URL을 입력합니다.이 ID는 Microsoft Entra 환경의 테넌트 설정에서 찾을 수 있습니다.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            URL의 `{client_id}`는 Intune용 Tableau Mobile의 전역 응용 프로그램 ID(`898f300f-eef0-4d51-82df-f8e51b1c82a3`)입니다.
        2. ![Microsoft 사용 권한 요청 대화 상자](/tableau/current/ko-kr/mobile/mobile-admin/ko-kr/Img/intune_ad_consent.png)
            
            요청된 사용 권한 화면에서 동의를 선택합니다.
    2. 1. Microsoft Entra 관리자는 iOS 앱 스토어에서 [Intune용 Tableau Mobile](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067)을 다운로드합니다.
        2. Intune용 Tableau Mobile 앱에 로그인합니다.
        3. ![Microsoft 사용 권한 요청 대화 상자](/tableau/current/ko-kr/mobile/mobile-admin/ko-kr/Img/intune_app_consent.png)
            
            요청된 사용 권한 화면에서 조직을 대신하여 동의를 선택한 다음 동의를 선택합니다.
2. Microsoft Entra 관리 센터에서 엔터프라이즈 응용 프로그램 > Intune용 Tableau Mobile > 사용 권한을 선택합니다.Microsoft Graph와 Microsoft Mobile Application Management 모두에 대해 동의했는지 확인합니다.
    
    ![Intune용 Tableau Mobile 사용 권한](/tableau/current/ko-kr/mobile/mobile-admin/ko-kr/Img/intune_permissions.png)
    
    동의하는 것에 대한 자세한 내용은 다음 Microsoft Entra 도움말 문서를 참조하십시오.
    
    - [애플리케이션에 대한 테넌트 전체 관리자 동의 부여](https://learn.microsoft.com/ko-kr/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Microsoft Entra ID의 사용자 및 관리자 동의](https://learn.microsoft.com/ko-kr/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Intune용 Tableau Mobile 앱에 사용자 및 그룹을 할당하고, 추가하는 사용자에게 유효한 Intune 라이선스가 있는지 확인합니다.Microsoft Entra 도움말 문서 [애플리케이션에 대한 사용자 및 그룹 할당 관리](https://learn.microsoft.com/ko-kr/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal)의 지침을 따르십시오.
4. Microsoft Entra ID 등록을 확인하려면 앱 구성 키 `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration`을 `true`로 설정합니다.앱 구성 키 사용에 대한 자세한 내용은 [AppConfig로 Tableau Mobile 사용자 지정](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_ace.htm)을 참조하십시오.
5. Intune용 Tableau Mobile 앱에 앱 보호 정책을 할당합니다.정책을 할당할 때 공개 앱에서 Intune용 Tableau Mobile을 선택하여 구체적인 앱을 대상으로 지정합니다.앱 보호 정책을 할당하는 방법에 대한 지침은 Microsoft Entra 도움말 문서 [앱 보호 정책을 만들고 할당하는 방법](https://learn.microsoft.com/ko-kr/mem/intune/apps/app-protection-policies)을 참조하십시오.