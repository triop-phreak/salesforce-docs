---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b008c1667980a41670f93fc305ae008e6a6541ca38960672986255a93fec312
title: Salesforce Connector 10.4 の追加設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-connector/10.4/salesforce-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-connector/10.4/salesforce-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f97ceee367426d8f684f83016da90f6f4295a7cee8c8433e74282403261c25e7
description: MuleSoft Documentation Site
products:
  - Salesforce Connector
release: "10.4"
latest: false
---
# Salesforce Connector 10.4 の追加設定

次の目的でこれらの Salesforce 用 Anypoint Connector (Salesforce Connector) 操作を設定します。

- データのバッチ読み込み
- Lead Convert Request 操作のリード ID の指定
- Replay topic 操作と Replay channel listener 操作の使用
- 再配信ポリシーの設定

## [](#batchdata)データのバッチ読み込み

Salesforce Bulk API は、組織のデータのバッチを Salesforce に読み込みます。Salesforce Connector には、Bulk API と連動する ​**Create**​ 操作と ​**Create Bulk**​ 操作が用意されています。

一括操作はすべて、Salesforce が作成プロセスをバックグラウンドで処理します。コネクタは ​`BatchInfo`​ オブジェクトで応答します。このオブジェクトにはバッチの ID と、バッチオブジェクトをアップロードするために作成するジョブの ID が含まれます。

Salesforce で、一括データ読み込みジョブのジョブ ID を使用して、一括データ読み込みジョブと関連するバッチの状況を追跡できます。

1. **<​YOUR\_NAME​ > \[Setup (設定)\] > \[Monitoring (監視)\] > \[Bulk Data Load Jobs (一括データ読み込みジョブ)\]**​ をクリックします。
2. ジョブ ID をクリックすると、ジョブの詳細ページが表示されます。

ジョブの詳細ページに、ジョブに関連する全バッチのリストが表示されます。リストには、各バッチの \[​`View Request`​ (要求を表示)\] および \[​`View Response`​ (応答を参照)\] リンクが表示されます。バッチが CSV ファイルの場合は、これらのリンクから CSV 形式の要求や応答が返されます。バッチが XML ファイルの場合は、これらのリンクから XML 形式の要求や応答が返されます。

## [](#leadconvert)リード取引開始要求 ID

`LeadConvertRequest`​ 操作でリード ID を指定するには、DataWeave transform message を使用します。操作の前で transform message を使用するには、操作のメタデータで指定されないため ​`leadId`​ 項目を追加する必要があります。

```example
<ee:transform doc:name="Transform Message" >
            <ee:message >
                <ee:set-payload ><![CDATA[%dw 2.0
output application/java
---
{
    leadId: "LEAD_ID",
    accountId: "ACCOUNT_ID",
    convertedStatus: "Closed - Converted",
    doNotCreateOpportunity: true
} as Object {
    class : "org.mule.extension.salesforce.api.core.LeadConvertRequest"
}]]></ee:set-payload>
            </ee:message>
</ee:transform>
```

### [](#入力元のメッセージ再配信)入力元のメッセージ再配信

最初の失敗後の再配信の試行回数を設定することで、入力元の再配信ポリシーを設定できます。このポリシー用のオブジェクトストアを指定できます。オブジェクトストアを指定しない場合、Mule が非永続的なオブジェクトストアを作成します。

オブジェクトストアとやり取りするために使用されるトランザクションの数は、再配信ポリシーで設定した再試行回数に基づいて変動します。

再配信ポリシーの設定についての詳細は、​[「再配信ポリシー」](https://docs.mulesoft.com/mule-runtime/latest/redelivery-policy)​を参照してください。

### [](#oauth-2-0-接続種別)OAuth 2.0 接続種別

OAuth 2.0 接続を設定するときに、各リソースオーナーの ID データを保存するオブジェクトストアを指定できます。オブジェクトストアを指定しない場合、Mule が自動的にデフォルトのオブジェクトストアをプロビジョニングします。

アプリケーションは新しいリソースオーナーが認証されると自動的にオブジェクトストアとやり取りし、アクセストークンが更新されるか、アクセストークンが無効化されます。

## [](#項目値を-null-に更新して項目をクリア)項目値を Null に更新して項目をクリア

Salesforce Connector 10.x で項目をクリアするには、​**Update**​ または ​**Upsert**​ 要求操作を使用して、null にする項目の名前を ​**fieldsToNull**​ 項目で設定する必要があります。次に例を示します。

![項目を null に設定する](/mulesoft/current/ja-jp/salesforce-connector/10.4/_images/salesforce-connector-10-set-fields-to-null.png)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)