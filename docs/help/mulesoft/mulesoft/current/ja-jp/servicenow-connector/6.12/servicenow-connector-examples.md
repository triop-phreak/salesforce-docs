---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b853546dbb8ad41bb4c80fe01e25b25d902dfe08c6815ff592dbe3081fbb0856
title: ServiceNow Connector 6.12 の例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/servicenow-connector/6.12/servicenow-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5249c0bc7b61d55bb481500a81cc0480e0fc21fc5a1c0f79cff99dfe2b32929e
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.12"
latest: false
---
# ServiceNow Connector 6.12 の例

ServiceNow 用 Anypoint Connector (ServiceNow Connector) を最大限活用するには、次のコネクタの設定例を参照してください。

## [](#servicenow-インシデントテーブルからのレコードの取得)ServiceNow インシデントテーブルからのレコードの取得

この例では、​`Incident`​ テーブルからレコードを取得する Mule フローを Studio で作成します。次のスクリーンショットは、この例の Studio アプリケーションフローを示しています。

![ServiceNow フロー - インシデント取得レコード](/mulesoft/current/ja-jp/servicenow-connector/6.12/_images/servicenow-flow-incident-getrecords.png)

Figure 1. レコードの取得の例のアプリケーションフロー

1. Studio で Mule プロジェクトを作成します。
2. 次のパスを使用して、フローの ​**HTTP リスナー**​トリガーを追加して設定します。
    
    `getrecords`
    
    ![getrecords に設定するパスを使用した HTTP リスナーの一般設定](/mulesoft/current/ja-jp/servicenow-connector/6.12/_images/servicenow-listener.png)
3. HTTP Connector の後に ​**Transform Message**​ コンポーネントを追加して、次のような変換スクリプトを提供します。
    
    %dw 2.0
    output application/xml
    ns ns0 http://www.service-now.com/incident
    ---
    {
    	ns0#getRecords: {
    		ns0#description: 'Test WSDL QA'
    	}
    }
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ServiceNow インシデントテーブルのレコードに一致する記述を追加します。</td></tr></tbody></table>
4. **Transform**​ コンポーネントの後に ServiceNow からの ​**Invoke**​ 操作を追加します。
5. ServiceNow サーバーに接続するための ServiceNow 設定をセットアップし、テストして、保存します。接続に失敗した場合は、無効な接続パラメーターを確認して修正し、もう一度テストを実行してください。
    
    ![ServiceNow Studio 接続](/mulesoft/current/ja-jp/servicenow-connector/6.12/_images/servicenow-studio-connection-6.6.0.png)
    
    ![ServiceNow Studio 設定の \[Transport\] タブ](_images/servicenow-studio-config-transport-tab.png)
6. ナビゲーションの ​**\[General (一般)\]**​ タブで ​**\[Service (サービス)\]**​ を ​`incident`​ に設定し、​**\[Operation (操作)\]**​ を ​`getRecords`​ に設定します。
7. 必要に応じて、値 (​`ALL`​、​`TRUE`​、​`FALSE`​) から ​**\[Show Reference Values (参照値を表示)\]**​ を選択します。  
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Studio 7.5.0 以降では、​<code>Show Reference Values</code>​ キーを指定せずに ​<code>service</code>​ および ​<code>operation</code>​ キーを選択してメタデータを解決できます。ただし、以前の Studio バージョンでは、すべてのメタデータキーを指定するまではメタデータは読み込まれず、すべてのメタデータキーを指定しないとツール例外が発生します。</td></tr></tbody></table>
    
    ![参照値を指定しない場合の Studio 7.5.0 の ServiceNow メタデータ](/mulesoft/current/ja-jp/servicenow-connector/6.12/_images/servicenow-metadata-without-reference-values.png)
8. \[Message Body (メッセージ本文)\] を ​`payload`​ に設定します。
9. **Transform Message**​ コンポーネントを追加し、​`XML から JSON への変換`​を行って、読みやすさを向上します。次に例を示します。
    
    %dw 2.0
    output application/json
    ---
    payload
10. フローの最後に ​`payload`​ (または ​`#[payload]`​) をメッセージとして使用する ​**Logger**​ コンポーネントを追加します。
11. アプリケーションをデプロイまたは実行します。
12. `http://localhost:8081/getrecords`​ に移動してアプリケーションをテストします。

応答は次の例のようになります (簡潔にするため、いくつかの項目が省略されています)。

{
  "headers": {

  },
  "attachments": {

  },
  "body": {
    "getRecordsResponse": {
      "getRecordsResult": {
        "active": "1",
        "activity\_due": "2019-09-24 09:48:15",
        "approval": "not requested",
        "business\_stc": "0",
        "calendar\_stc": "0",
        "category": "Software",
        "child\_incidents": "0",
        "description": "Test WSDL QA",
        "escalation": "0",
        "hold\_reason": "0",
        "impact": "1",
        "incident\_state": "1",
        "knowledge": "0",
        "made\_sla": "1",
        "notify": "1",
        "number": "INC0011616",
        "opened\_at": "2019-09-20 07:30:34",
        "opened\_by": "6816f79cc0a8016401c5a33be04be441",
        "order": "0",
        "priority": "1",
        "reassignment\_count": "0",
        "reopen\_count": "0",
        "severity": "3",
        "state": "1",
        "sys\_class\_name": "incident",
        "sys\_created\_by": "admin",
        "sys\_created\_on": "2019-09-20 07:30:34",
        "sys\_domain": "global",
        "sys\_domain\_path": "/",
        "sys\_id": "c03deab4db840010a0e6e04a48961999",
        "sys\_mod\_count": "47",
        "sys\_updated\_by": "system",
        "sys\_updated\_on": "2019-09-24 07:48:15",
        "upon\_approval": "proceed",
        "upon\_reject": "cancel",
        "urgency": "1",
      }
    }
  }
}

`Show Reference Values`​ で ​`ALL`​ を使用した場合の応答は省略された出力と同じようになり、表示値項目の応答要素名の先頭には ​`dv`​ が付けられます。

{
  "headers": {

  },
  "attachments": {

  },
  "body": {
    "getRecordsResponse": {
      "getRecordsResult": {
        "active": "1",
        "dv\_active": "true",
        "activity\_due": "2020-05-07 13:14:19",
        "dv\_activity\_due": "2020-05-07 06:14:19",
        "additional\_assignee\_list": null,
        "dv\_additional\_assignee\_list": null,
        "approval": "not requested",
        "dv\_approval": "Not Yet Requested",
      }
    }
  }
}

表示値項目の応答要素名の先頭には ​`dv`​ が付けられます。

## [](#servicenow-インシデントテーブルキーの取得)ServiceNow インシデントテーブルキーの取得

この例では、ServiceNow インスタンスの Incident テーブルからキーを取得する Mule フローを作成します。

1. Studio で Mule アプリケーションをプロジェクトとして作成します。
2. フローの HTTP の ​**Listener**​ トリガーを追加して設定し、​**\[Path (パス)\]**​ を ​`/getkeys`​ に設定します。
3. HTTP の ​**Listener**​ 操作の後に ​**Transform Message**​ コンポーネントを追加します。
4. 次のような変換スクリプトを提供します (ServiceNow インシデントテーブルのレコードに一致する記述を使用します)。
    
    %dw 2.0
    output application/xml
    ns ns0 http://www.service-now.com/incident
    ---
    {
    	ns0#getKeys: {
    		ns0#description: 'Test WSDL QA'
    	}
    }
5. **Transform Message**​ コンポーネントの後に ServiceNow の ​**Invoke**​ 操作を追加します。
6. ServiceNow サーバーに接続するための ServiceNow 設定をセットアップし、テストして、保存します。接続に失敗した場合は、無効な接続パラメーターを確認して修正し、もう一度テストを実行してください。
7. **\[General (一般)\]**​ タブのナビゲーションで ​**\[Service (サービス)\]**​ を ​`incident`​ に設定し、​**\[Operation (操作)\]**​ を ​`getKeys`​ に設定します。
8. \[Message Body (メッセージ本文)\] を ​`payload`​ に設定します。
9. **Transform Message**​ コンポーネントを追加し、XML から JSON への変換を行って、読みやすさを向上します。次に例を示します。
    
    %dw 2.0
    output application/json
    ---
    payload
10. フローの最後に ​`payload`​ (または ​`#[payload]`​) をメッセージとして使用する ​**Logger**​ コンポーネントを追加します。
11. アプリケーションをデプロイまたは実行します。
12. アプリケーションをテストするため、​`http://localhost:8081/getkeys`​ に移動します。
13. 応答は次のようになります。
    
    {
      "headers": {
    
      },
      "attachments": {
    
      },
      "body": {
        "getKeysResponse": {
          "sys\_id": "c03deab4db840010a0e6e04a48961999,0f517ab8db840010a0e6e04a489619bc,6f1236f8db840010a0e6e04a489619f5",
          "count": "3"
        }
      }
    }

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Studio を使用した ServiceNow Connector の設定](https://docs.mulesoft.com/jp/servicenow-connector/6.12/servicenow-connector-studio)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)