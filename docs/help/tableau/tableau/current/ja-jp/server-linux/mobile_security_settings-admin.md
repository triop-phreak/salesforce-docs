---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28f0d6c2584ed818ee4456f1f6a7be682f640b05d8a470e0ea0743a85cfba293
title: Tableau Mobile アプリのセキュリティ設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4224df72feda377da2ad4b086d94a7116368cfdcb870b26629f130ff42912c4
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile アプリのセキュリティ設定

Tableau Mobile アプリの Tableau Server セキュリティ ポリシーを調整します。これらのポリシーは、モバイル デバイスが侵害されているかどうかを確認し、Tableau Mobile アプリとの特定のやりとりを制限することで、データを安全に保ちます。

このポリシーが適用されるのは、MAM バージョンのアプリではなく、標準バージョンの Tableau Mobile のみです。MAM アプリをデプロイしている場合は、MAM システムの設定に加えて、Tableau Mobile に固有の を使用してアプリを保護します。

## セキュリティ設定

Tableau Server のサイト設定ページ、または REST API を使用して、Tableau Mobile のセキュリティ設定を構成します。REST API の詳細については、Tableau REST API ヘルプの「[モバイル設定のリファレンス](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_mobile_settings.htm)」を参照してください。

サイトの設定ページに移動するには、以下の操作を行います。

1. 管理者として Tableau Server サイトにサインインします。
2. ナビゲーション ペインで \[設定\] を選択します。
3. \[モバイル\] タブを選択します。

より、モバイル デバイスのセキュリティに関連する Server 2023.1 の設定が利用できるようになりました。

これらの設定には、次の条件の検出が含まれます。

- ジェイルブレイクの検出
    
    この設定は、重大レベルではデフォルトで有効になっており、ジェイルブレイクされたり、ルート化されたりしたデバイスでアプリが実行されていないか検出します。
- マルウェア検出 (Android デバイスのみ)
    
    この設定は、重大レベルではデフォルトで有効になっており、デバイスにマルウェアが存在しないか検出します。
    
    > [!IMPORTANT]
    > 
    > 2025 年 9 月に、Tableau Mobile はマルウェア検出設定のサポートを終了します。マルウェア検出設定は、2025 年 9 月の Tableau Cloud 設定ページと、Tableau Server バージョン 2025.2.3 の Tableau Server 設定ページから削除されました。Tableau Server の以前のバージョンでマルウェア検出を設定しても、Tableau Mobile アプリに影響しません。
- ポリシーの更新を行わないオフラインの最大日数
    
    この設定は、デフォルトで重大レベルで有効になっており、既定の最大値は 14 日です。この設定によって、設定された最大値よりも長い期間オフラインになっている (つまり、ポリシーが更新されていない) デバイスでアプリを使用できるかどうかが決定されます。
- デバッグの防止
    
    この設定は、既定でオンになっており、無効にすることはできません。デバイスにデバッガーが添付されているかどうかを検出します。
- 画面共有とスクリーンショット (Android デバイスのみ)
    
    この設定はデフォルトで有効になっており、Tableau Mobile アプリ ユーザーがスクリーンショットを共有できるか、アプリで画面共有を使用できるかを確認します。

ジェイルブレイク検出の設定では、重大度のレベルを変更できます。

- **警告**: ポリシーを適用し、不合格になった場合は、解除可能なブロック メッセージを表示します。
- **エラー**: ポリシーを適用し、不合格になった場合は、問題が解決されるまでブロック メッセージを表示します。
- **重大**: ポリシーを適用し、不合格になった場合はブロック メッセージを表示し、アプリはプロバイダーを介してログアウトまたはセッション解除を処理する方法を決定します。これはデフォルトの設定です。