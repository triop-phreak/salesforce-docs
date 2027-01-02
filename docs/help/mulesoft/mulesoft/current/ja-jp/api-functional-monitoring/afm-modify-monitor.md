---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 97681f84e9fa15cbd28d84f2d7c9104e1d084f106142923f2393d64218a76a14
title: 監視の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-modify-monitor.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-modify-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8d123ac50fdbea09fb85e7ff86582a2aeb3d52ef9631aaf9ca8b938d2f3dde21
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 監視の変更

API 機能監視で監視を変更できます。監視をテキスト項目として編集する方法と、監視を BAT ソースとして編集する方法があります。さらに、監視を BAT ソースとしてダウンロードし、選択したテキストエディターで監視を編集してから、監視をアップロードできます。ホームページまたは監視の詳細ページから監視を変更できます。

## [](#始める前に)始める前に

\[Access Management (アクセス管理)\] で、次の権限セットがあることを確認します。

- **\[Anypoint Monitoring\] > \[Viewer (閲覧者)\]**​ または ​**\[Anypoint Monitoring\] > \[Administrator (管理者)\]**​
    
    および
- **\[Exchange\] > \[Exchange Administrator (Exchange 管理者)\]**​ または ​**\[Exchange\] > \[Exchange Contributor (Exchange コントリビューター)\]**

組織の Anypoint Platform 管理者が権限を付与します。​[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#modify-a-monitor)ホームページから監視を変更する

ホームページから監視を変更する手順は、次のとおりです。

1. 変更する監視の名前にマウスポインターを置きます。
2. **\[Edit (編集)\]**​ (​![afm ui edit button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-edit-button.png)​) をクリックします。

## [](#modify-a-monitor-from-details)その詳細ページから監視変更する

その詳細ページから監視を変更する手順は、次のとおりです。

1. 変更する監視を選択します。
2. 監視名の横にある ​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) をクリックします。
3. **\[Edit Monitor (監視を編集)\]**​ をクリックします。

エンドポイントの ​**\[Validate SSL Certificate (SSL 証明書を検証)\]**​ 切り替え設定、メソッド、URL、省略可能なヘッダー、アサーションを編集できます。項目についての詳細は、​[「監視の作成」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)​を参照してください。

監視を BAT ソースとして編集するには、​**\[Switch to code editor (コードエディターに切り替え)\]**​ をクリックします。詳細は、​[「BDD テスト記述構文リファレンス」](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-bdd-reference)​を参照してください。

## [](#関連情報)関連情報

- [監視の作成](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)
- [監視のダウンロード](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-download-test)
- [監視のアップロード](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-upload-monitor)