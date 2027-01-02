---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 655cbc383c8317bdf9124497be3e538c524167cde81f9fae7fe31cf8aa0829b0
title: Zuora Design Center 設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/5.0/zuora-connector-design-center.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae297a548f88f296dbbd204fc7169d811c4e13becd73e5f45cb0bee77ddcbf4b
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "5.0"
latest: false
---
# Zuora Design Center 設定 - Mule 4

Design Center の Flow Designer を使用すると、アプリケーションを視覚的に作成できます。Design Center を使用するには、Anypoint Platform 管理者と協力して[デザイン環境](https://docs.mulesoft.com/jp/access-management/environments#to-create-a-new-environment)​があることを確認します。 詳細は、[「Flow Designer ツアー」](https://docs.mulesoft.com/design-center/)​を参照してください。

Flow Designer でアプリケーションを作成する手順は、次のとおりです。

- アプリケーションの入力元 (トリガー) を設定する。
- コンポーネントとしてコネクタを追加して、アプリケーションの入力を処理する。

## [](#入力元トリガーを設定する)入力元トリガーを設定する

1. Design Center で、**\[Create (作成)\]**​ をクリックします。
2. **\[Create new application (新規アプリケーションの作成)\]**​ をクリックします。
3. **\[Project name (プロジェクト名)\]**​ の値を指定して、**\[Create (作成)\]**​ をクリックします。
4. **\[Go straight to canvas (キャンバスに直接移動)\]**​ をクリックして **\[Let’s get started (はじめよう)\]**​ から離れます。
5. \[Trigger (トリガー)\] カードをクリックします。
6. **\[HTTP Listener (HTTP リスナー)\]**​ または **\[Scheduler (スケジューラー)\]**​ を検索して選択します。
7. トリガーで設定する値を使用して項目を入力します。項目値については、[「Zuora Connector リファレンス - Mule 4」](https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-reference)​を参照してください。

## [](#zuora-対象コンポーネントの設定)Zuora 対象コンポーネントの設定

Zuora Connector をコンポーネントとして追加するには、次の手順を実行します。

1. トリガーカードの横にある **\[+\]**​ をクリックします。
2. **\[Select a component (コンポーネントを選択)\]**​ で、コネクタ名を検索します。
3. コネクタおよび操作を選択します。
4. 必要に応じて、**\[General (一般)\]**​ タブで必要な値を指定します。
    
    たとえば、**\[Add Attachments\]**​ を操作として選択する場合、**\[Associated Object Type (関連付けられたオブジェクト型)\]**​ 項目および **\[Associated Object Key (関連付けられたオブジェクトキー)\]**​ 項目の値を入力する必要があります。
5. **\[Click here to set it up (セットアップするにはここをクリック)\]**​ をクリックして必須の項目を設定します。
6. コネクタリソースへのアクセス情報を指定します。このコネクタでは、下記のように基本認証のみを使用できます。
7. **\[Test (テスト)\]**​ をクリックして接続をテストします。

### [](#基本認証設定のパラメーター)基本認証設定のパラメーター

次のパラメーターを使用して基本認証を設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zuora ユーザー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zuora パスワード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Base Uri (ベース URI)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスの Zuora REST API のベースパス。例: ​<code><a href="https://apisandbox-api.zuora.com:443/" class="bare">https://apisandbox-api.zuora.com:443/</a></code>​。</p></td>
</tr>
</tbody>
</table>

![Zuora API 設定](/mulesoft/current/ja-jp/zuora-connector/5.0/_images/zuora-5-api-configuration-dc.png)

## [](#次のステップ)次のステップ

Design Center でアプリケーションを作成したら、[「Zuora の例」](https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-examples)​セクションを参照して Zuora Connector をお試しください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)