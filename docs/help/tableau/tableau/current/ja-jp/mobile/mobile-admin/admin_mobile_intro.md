---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e83036f730ccc76fec773a94fd941998b820a74e069413f7dee4834a0084f92d
title: Tableau Mobile 展開ガイド
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b69c0b73ecd3bd11e6d080ae8a2edd7177ec10775a8cffbd22b5511104029b62
description: Tableau 管理者は、このガイドを使用して組織全体に Tableau Mobile アプリを展開します。
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile 展開ガイド

Tableau 管理者は、このガイドを使用して組織全体に Tableau Mobile アプリを展開します。

> [!TIP]
> 
> **ヒント:** ユーザー向けのアプリ機能を表示するには、[「Tableau Mobile の概要」](https://help.tableau.com/current/mobile/mobile-user/ja-jp/tableau_mobile_overview.htm)を確認してください。

## 展開する前に

オペレーティング システムと Tableau のバージョン要件については、「[Tableau Mobile の技術仕様](https://www.tableau.com/ja-jp/products/techspecs#mobile)」を参照してください。

未解決の問題や最近修正された問題については、[Tableau Mobile の既知の問題](https://www.tableau.com/ja-jp/support/known-issues)を参照してください。

## モバイル デバイスを管理せずにアプリを展開する

組織でモバイル デバイスやアプリケーションを管理していない場合は、App Store または Google Play から各自のモバイル デバイスに Tableau Mobile を直接ダウンロードするようユーザーに依頼してください。

- App Store で [Tableau Mobile for iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927) をダウンロード
- Google Play で [Tableau Mobile for Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) をダウンロード

Tableau Mobile へのアップデートが利用可能になったら、各デバイスのアップデート サービスで処理されます。ユーザーに常に最新バージョンを使用してもらう場合は、デバイスのシステム設定でアプリの自動更新を有効にするように指示してください。

**注:** Tableau Mobile は中国本土では Apple App Store でご利用いただけません。

## モバイル デバイス管理を使用してアプリを展開する

モバイル デバイス管理 (MDM) システムで、モバイル デバイス全体を制御します。これにより管理者がアプリケーションやデータをリモートで監視、更新、および削除することができます。

内部アプリ カタログからユーザーが Tableau Mobile を使用できるようにするには、以下のガイダンスを使用して Tableau Mobile を MDM システムに追加します。

- [VMware Workspace ONE のヘルプ](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron のヘルプ](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management のヘルプ](https://docs.citrix.com/ja-jp/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (旧称 XenMobile)
- [Microsoft Intune のヘルプ](https://docs.microsoft.com/ja-jp/mem/intune/apps/apps-add)

**注:** その他の MDM プロバイダーで Tableau Mobile を使用している場合でも、Tableau によるテストまたはサポートは行いません。

## モバイル アプリケーション管理を使用してアプリを展開する

モバイル アプリケーション管理 (MAM) システムを使用して、管理者が特定のアプリケーションを制御および更新します。個人用のアプリケーションやデータはそのままです。

内部アプリ カタログからユーザーが Tableau Mobile を使用できるようにするには、MAM システムのガイダンスに従って下記のプロバイダー固有のアプリを追加します。

**Tableau Mobile for Workspace ONE アプリは廃止に向けて処理が進められています。**

ユーザーが Tableau Mobile に中断なくアクセスできるようにするには、既定の Tableau Mobile アプリをダウンロードするか、Tableau Mobile for Microsoft Intune アプリを展開するよう伝えてください。Tableau Mobile for Workspace ONE アプリが廃止されると、App Store から削除されます。Tableau Mobile for Workspace ONE アプリをすでにインストールしているユーザーは引き続きアプリにアクセスできますが、廃止された後のアプリの機能は保証されません。

| システム | ドキュメント | アプリ |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM のヘルプ](https://docs.blackberry.com/ja/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [BlackBerry 用 Android アプリ](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[BlackBerry 用 iOSアプリ](https://apps.apple.com/gb/app/tableau-mobile-for-blackberry/id1280214135?l=ja) |
| Microsoft Intune | [Microsoft Intune のヘルプ](https://docs.microsoft.com/ja-jp/mem/intune/apps/apps-add) | [Intune 用 Android アプリ](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[Intune 用 iOS アプリ](https://apps.apple.com/jp/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE のヘルプ](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [Workspace ONE 用 iOS アプリ](https://apps.apple.com/jp/app/tableau-mobile-workspace-one/id1367669730) |

BlackBerry 用の Tableau Mobile や、Workspace ONE 用の Tableau Mobile を使用する場合は、ユーザーに最新バージョンのアプリをダウンロードするよう促します。旧バージョン (バージョン 19.225.1731 以前) はサポートされなくなりました。

**免責条項:** MDM および MAM に関する詳しいガイダンスは Tableau 文書およびサポートの対象範囲外となります。具体的なサポートについては、MDM または MAM のベンダーにお問い合わせください。

## Microsoft Entra ID を使用して Tableau Mobile for Intune を設定する

Microsoft Intune で発表されたように、[ラップされた iOS アプリと Intune App SDK を使用する iOS アプリには、Azure AD アプリの登録が必要になります](https://learn.microsoft.com/ja-jp/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration)。Tableau Mobile for Intune は、2024 年 3 月 31 日までに Microsoft Entra ID (旧 Azure Active Directory) 環境に登録する必要があります。これを実現するには、Intune エンドポイントと通信する API に Tableau Mobile for Intune が クセスすることについて、Microsoft Entra 管理者が組織を代表して同意する必要があります。これらの API を使用すると、Tableau Mobile for Intune で MAM ポリシーを取得できます。同意しない場合、ユーザーは 2024 年 3 月 31 日以降、Tableau Mobile for Intune アプリにアクセスできなくなります。

Tableau Mobile for Intune の新規導入と既存導入の両方で、次の手順を実施して同意を付与する必要があります。

1. 同意するには、オプション A またはオプション B のいずれかを実施します。
    1. 1. Microsoft Entra 管理者として、次の URL を入力します。`{tenent_id}` には組織の ID を入力します。この ID は、Microsoft Entra 環境のテナント設定で確認できます。
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            URL の `{client_id}` は、Tableau Mobile for Intune のグローバル アプリケーション ID、 `898f300f-eef0-4d51-82df-f8e51b1c82a3` です。
        2. ![Microsoft のパーミッション要求ダイアログ](/tableau/current/ja-jp/mobile/mobile-admin/ja-jp/Img/intune_ad_consent.png)
            
            \[パーミッション要求\] 画面で、 \[承認\] を選択します。
    2. 1. Microsoft Entra 管理者として、iOS アプリ ストアから [Tableau Mobile for Intune](https://apps.apple.com/jp/app/tableau-mobile-for-intune/id1500089067) アプリをダウンロードします。
        2. Tableau Mobile for Intune アプリにサインインします。
        3. ![Microsoft のパーミッション要求ダイアログ](/tableau/current/ja-jp/mobile/mobile-admin/ja-jp/Img/intune_app_consent.png)
            
            \[パーミッション要求\] 画面で、\[組織に代表して同意する\] を選択し、\[承諾する\] を選択します。
2. Microsoft Entra 管理センターで、\[エンタープライズ アプリケーション\]、\[Tableau Mobile for Intune\]、\[パーミッション\] の順に選択します。Microsoft Graph と Microsoft Mobile Application Management の両方に対して同意が与えられていることを確認します。
    
    ![Tableau Mobile for Intune のパーミッション](/tableau/current/ja-jp/mobile/mobile-admin/ja-jp/Img/intune_permissions.png)
    
    同意の付与の詳細については、次の Microsoft Entra ヘルプ記事を参照してください。
    
    - [アプリケーションにテナント全体の管理者の同意を与える](https://learn.microsoft.com/ja-jp/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Microsoft Entra ID におけるユーザーと管理者の同意](https://learn.microsoft.com/ja-jp/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Tableau Mobile for Intune アプリにユーザーとグループを割り当て、追加するユーザーに有効な Intune ライセンスがあることを確認します。Microsoft Entra ヘルプ記事「[アプリケーションへのユーザーとグループの割り当てを管理する」](https://learn.microsoft.com/ja-jp/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal)の指示に従ってください。
4. Microsoft Entra ID の登録を検証するには、アプリ構成キー `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` を `true` に設定します。アプリ構成キーの使用についての詳細は、[AppConfig を使用した Tableau Mobile のカスタマイズ](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_ace.htm)を参照してください。
5. Tableau Mobile for Intune アプリにアプリ保護ポリシーを割り当てます。ポリシーを割り当てるときは、\[パブリック アプリ\] で、特定のアプリを対象にするために Tableau Mobile for Intune を選択します。アプリ保護ポリシーを割り当てる方法については、Microsoft Entra ヘルプ記事「[アプリ保護ポリシーを作成して割り当てる方法」](https://learn.microsoft.com/ja-jp/mem/intune/apps/app-protection-policies)を参照してください。