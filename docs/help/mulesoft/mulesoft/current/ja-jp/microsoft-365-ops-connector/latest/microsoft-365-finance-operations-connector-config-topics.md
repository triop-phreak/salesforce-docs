---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e79367efb8cf62485f1752460e8341da2727d0241bacccfa64b7496e16e53e4
title: Microsoft Dynamics 365 for Finance and Operations Connector 3.1 追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66347bc1579141b3b8fac5d244c1f1e95f3258a149b52406ee161814e7a6067a
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 For Finance and Operations Connector
release: "3.1"
latest: true
---
# Microsoft Dynamics 365 for Finance and Operations Connector 3.1 追加設定情報

Microsoft Dynamics 365 for Finance and Operations Connector 3.1.7 以降では、エンティティを作成するときにカスタムロジックを使用して複合型のプロパティを設定できます。

## [](#カスタムロジックを使用した複合型の設定)カスタムロジックを使用した複合型の設定

Microsoft Dynamics 365 for Finance and Operations Connector 3.1.6 以前で、次のペイロードを ​**Create**​ 操作で使用するとします。

```json
%dw 2.0
output application/java
---
{
    "Name": "GENERIC-CUSTOMER-NAME",
    "CustomerAccount": "CUSTOMER-ACCOUNT",
    "SalesCurrencyCode": "EUR",
    "CustomerGroupId": "GROUP-ID",
    "IsServiceDeliveryAddressBased": "No"
}
```

`IsServiceDeliveryAddressBased`​ は、Microsoft データモデルでは列挙型である ​`Microsoft.Dynamics.DataEntities.NoYes`​ 型のプロパティです。このペイロードを ​**Create**​ 操作で使用すると、​`IsServiceDeliveryAddressBased`​ の値が列挙型ではなく文字列の ​`No`​ であるため例外が返されます。

Microsoft Dynamics 365 for Finance and Operations Connector 3.1.7 以降では、新しく追加されたカスタムロジックを使用してプロパティを適切に設定し、例外を回避します。

```json
%dw 2.0
output application/java
---
{
    "Name": "GENERIC-CUSTOMER-NAME",
    "CustomerAccount": "CUSTOMER-ACCOUNT",
    "SalesCurrencyCode": "EUR",
    "CustomerGroupId": "GROUP-ID",
    "IsServiceDeliveryAddressBased": {
            "muleAdditions": {
                "kind": "enum",
                "type": "Microsoft.Dynamics.DataEntities.NoYes"
            },
            "value" : "No"
        }
}
```

`IsServiceDeliveryAddressBased`​ の値は、次の項目を含むオブジェクト型である必要があります。

- `muleAdditions`
    
    - `kind`
        
        複合オブジェクトの種類を示すキー。サポートされる値は ​`enum`​ のみです。
    - `type`
        
        Microsoft データモデルの型を示すキー。サポートされる値は、Microsoft データモデルの任意の列挙型です。
        
        列挙型を見つける手順は、次のとおりです。
        
        - Microsoft Dynamics 365 for Finance and Operations Connector 3.1.7 以降では、改善されたメタデータにデータ型の完全な名前が表示されるようになりました。
            
            ![データ型の完全な名前を表示しているメタデータのリスト](/mulesoft/current/ja-jp/microsoft-365-ops-connector/latest/_images/enum.png)
        - `https://{tenant}.com/data/$metadata`​ で GET 要求を実行します。結果の XML ファイルにはデータモデル全体が含まれます。
- `value`
    
    列挙値を文字列として含むキー。

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)