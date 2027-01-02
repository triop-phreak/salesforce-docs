---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18cf1a8edfe36de63be642e80bb33fb0fde83e6a70f1d91f772dc16d776ebc35
title: API 機能監視の使用開始
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-getting-started.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-getting-started
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 427fa7a952749a3da571d3c6d3bf7edd9651573943c02eccc83b8c565ab341f1
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# API 機能監視の使用開始

API 機能監視 UI、および​[「API 機能監視の概要」](https://docs.mulesoft.com/jp/api-functional-monitoring/)​で説明されている概念を把握したら、API の監視を開始できます。

## [](#始める前に)始める前に

API 機能監視を使用するには、実行するアクションに必要な権限が必要です。権限は、組織のシステム管理者によって設定されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">アクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Applications (アプリケーションの作成) (Runtime Manager)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開の場所の作成</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Applications (アプリケーションの削除) (Runtime Manager)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開の場所の削除</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Manage Settings (設定の管理) (Runtime Manager)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">非公開の場所の更新</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">View Environment (環境の表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">BAT CLI を使用したログイン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">View Organization (組織の表示)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">BAT CLI を介したシークレットマネージャーの使用</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Contributor (Exchange コントリビューター) (Exchange)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視の作成または変更、スケジュールの追加または変更</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Administrator (Exchange 管理者) (Exchange)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視の作成、変更、削除、スケジュールの追加、変更、削除</p></td>
</tr>
</tbody>
<tfoot>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Grant access to secrets (シークレットへのアクセス権の付与) (シークレットマネージャー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">シークレットマネージャーの使用</p></td>
</tr>
</tfoot>
</table>

## [](#機能監視-ui-を使用して-api-を監視する)機能監視 UI を使用して API を監視する

機能監視で API を監視する手順は、次のとおりです。

1. テストする API の​[監視を作成](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)​します。これには次が含まれます。
    
    - 場所とスケジュールの追加
    - API エンドポイントのテストの設定
    - レポートツールでの通知の設定
2. [監視履歴を表示](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-view-test-history)​します。

## [](#bat-cli-を使用して-api-を監視する)BAT CLI を使用して API を監視する

BAT CLI を使用して API を監視する手順は、次のとおりです。

1. [BAT CLI をインストール](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-install-task)​します。
2. [サンプルから](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-example-test-suite)​、または​[自分で行を入力して](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-start-new-project)​テストスイートを作成します。
3. BDD テスト記述構文を使用して​[テストを記述](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-write-tests-task)​します。
4. [テストスイートを実行](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-execute-task)​します。
5. [テストおよび監視をスケジュール](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-schedule-test-task)​します。
6. [特定の場所を使用する監視を作成](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-schedule-for-particular-location)​します。

## [](#追加オプションとレポート)追加オプションとレポート

さらに次のことができます。

- 機能監視から​[監視をダウンロード](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-download-test)​して、BAT CLI と共に使用したり、変更したりして、より複雑なテストケースを作成する。
- 手動で記述または変更した​[監視をアップロード](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-upload-monitor)​して、機能監視で使用する。
- サポートされているいずれかのレポートシステムで ​[BAT CLI を使用して監視レポートを設定](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-reporting-task)​する。
- [IntelliJ IDEA で BAT テストの記述および実行](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-intellij-idea)​する。

## [](#関連情報)関連情報

- [API 機能監視の概要](https://docs.mulesoft.com/jp/api-functional-monitoring/)
- [アクセス管理での権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)