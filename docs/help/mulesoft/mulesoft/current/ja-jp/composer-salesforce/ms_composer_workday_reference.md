---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f78bbb14eff734940e6041ec5f2fa4bfa1bcb9807dd5a34485b51c343ced1649
title: Workday Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_workday_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_workday_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 874f297d2495e76b3fc471889814556ee2477c072003118e1236819fa821099e
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Workday Connector リファレンス

Workday をデータ取得元またはデータ取得先として使用します。 フローでのデータの操作方法の一部の詳細は、データ取得元またはデータ取得先、および選択した特定のトリガーまたはアクションに固有です。

## [](#connections-接続)Connections (接続)

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

\+ 接続を検証およびテストするために、Workday Connector は ​`Get_Degrees`​ 操作で ​`Performance_Management`​ サービスを使用します。そのサービスで操作を実行する権限がサービスアカウントにあることを確認してください。

+

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">セキュリティポリシー</th>
<th class="tableblock halign-left valign-top">ドメイン/機能エリア</th>
<th class="tableblock halign-left valign-top">許可されたセキュリティグループ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">セットアップ: スキルと経験</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ワーカープロファイルとスキル</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>HR 管理者</p>
</li>
<li>
<p>HR システム</p>
</li>
<li>
<p>実装者</p>
</li>
<li>
<p>職務および役職管理者</p>
</li>
<li>
<p>学習管理システム</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実装</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実装者</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">特殊 OX Web サービス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実装</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

Tenant Name (テナント名)

Workday テナントの名前または ID。

たとえば、Workday にログインする URL が ​`na.workday.com/wday/authgwy/global-modern/`​ の場合、テナント名は ​`global-modern`​ になります。

Sandbox からテナント名を取得する手順は、次のとおりです。

1. ページの左上を確認します。そこにテナントの詳細が​`「Sandbox 種別- テナント名」`​の形式で表示されています。

User Name (ユーザー名)

Workday にログインするために使用するユーザー名。

Password (パスワード)

Workday にログインするために使用するパスワード。

Host Name (ホスト名)

Workday インスタンスのホスト名。例: `wd2-impl-services1.workday.com`​。

ホスト名を見つける手順は、次のとおりです。

1. Web インターフェースから Workday にログインします。
2. 検索ボックスに​`「Public Web Service」`​ (公開 Web サービス) と入力し、検索結果から ​**\[Public Web Service (公開 Web サービス)\]**​ を選択します。
3. **\[…​\]**​ をクリックし、​**\[Web Service (Web サービス)\] > \[View WSDL (WSDL を表示)\]**​ を選択します。​`soapbind:address`​ をチェックして、正しいホスト名 (例: `<soapbind:address location=”https://hostname/ccx/…​. />`​) を使用していることを確認します。

## [](#トリガー)トリガー

include:composer::\_partials/trigger-definition.adoc\[\]

New or updated object

このトリガーでは、Workday 財務管理で新規または更新済みオブジェクトをチェックします。次の項目では値が必須です: **Object (オブジェクト)**​。

### [](#polling-frequency-ポーリング頻度)Polling Frequency (ポーリング頻度)

include:composer::\_partials/polling-frequency.adoc\[\]

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Get Worker Details by ID

このアクションでは、指定した従業員の ​`Workday ID`​ に対応するワーカーの詳細を返します。

Create Worker

このアクションでは、新しいワーカーを作成します。

Update Job Requisition

このアクションでは、ジョブの必要条件に関する詳細を更新します。

Get Customer

このアクションでは、指定した顧客 ID に対応する顧客の詳細を返します。

Create Object

このアクションでは、Workday 財務管理で新しいオブジェクトを作成します。​**\[Object (オブジェクト)\]**​ の値を指定します。

Update Object (オブジェクトを更新)

このアクションでは、Workday 財務管理で既存のオブジェクトを更新します。次の項目の値を指定します。

- **Object**
- **Unique ID (一意の ID)**

Get Object

このアクションでは、Workday 財務管理で既存のオブジェクトを返します。次の項目の値を指定します。

- **Object**
- **ID**

## [](#object-types-オブジェクト種別)Object Types (オブジェクト種別)

次のオブジェクト種別が使用できます。

- トリガー
    
    - JOB\_REQUISITIONS
    - WORKER
- アクション
    
    - COMPANY
    - CONTRACT
    - CUSTOMER
    - INVOICE
    - JOB\_REQUISITIONS
    - PROJECT
    - SALES\_ITEM
    - WORKER

## [](#カスタム項目)カスタム項目

カスタム項目はサポートされていません。MuleSoft Composer を使用して、Workday レコードで設定したアクションとトリガーのカスタム項目値にアクセスできます。

include:composer::\_partials/see-also.adoc\[\]