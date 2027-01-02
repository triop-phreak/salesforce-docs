---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e9020b4fa39c1a3f5df1c47d9efb1719b30ffd517be2aa863851c86ba1f7f19
title: Salesforce Connector 11.1 のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-connector/11.1/salesforce-connector-troubleshoot.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-troubleshoot
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 17b17df0548926197c89de5561bcf519f8087160f4cc7558aa95e8405b3fd859
description: MuleSoft Documentation Site
products:
  - Salesforce Connector
release: "11.1"
latest: false
---
# Salesforce Connector 11.1 のトラブルシューティング

Salesforce 用 Anypoint Connector (Salesforce Connector) をトラブルシューティングするには、全般的なトラブルシューティングの実行とスローされる一般的な例外メッセージの解釈について理解しておく必要があります。

Unresolved include directive in modules/ROOT/pages/salesforce-connector-troubleshoot.adoc - include::connectors::partial$ssl-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/salesforce-connector-troubleshoot.adoc - include::connectors::partial$verbose-exception-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/salesforce-connector-troubleshoot.adoc - include::connectors::partial$verbose-logs-org.adoc\[\]

## [](#全般的なトラブルシューティングの実行)全般的なトラブルシューティングの実行

Salesforce Connector の全般的なトラブルシューティングガイドラインは次のとおりです。

- [通貨](#currency)
- [Salesforce リストの値の照合](#evaluate-values-in-a-salesforce-list)
- [Salesforce Connector リストへの値の挿入](#insert-values-in-a-salesforce-connector-list)
- [日本語サポート](#japanese-support)
- [API コールの制限](#limits-on-api-calls)
- [商談オブジェクト](#opportunity-object)

### [](#currency)通貨

通貨の値は 18 文字以下にする必要があります。

複数の通貨を処理するときは、sObject でどの通貨を使用しているか認識し、不正確な値が入力されないようにします。デフォルトの通貨は組織レベルの場所と一致します。

### [](#evaluate-values-in-a-salesforce-list)Salesforce リストの値の照合

値を使用して Salesforce の既存のリスト項目のコンテンツと照合する場合は、リストとまったく同じ値を使用します。たとえば、「​`US`​」という値を使用して、「​`USA`​」という値を含むリストのコンテンツと照合した場合、照合は機能しますが、結果のリストに「​`US`​」と「​`USA`​」の 2 つの値が返されます。

### [](#insert-values-in-a-salesforce-connector-list)Salesforce Connector リストへの値の挿入

Salesforce Connector の既存のリストに連動値を挿入しても、必ずしも機能するとは限りません。この機能をテストして確認します。

### [](#japanese-support)日本語サポート

Salesforce Connector では、以下を除くすべての操作で日本語文字がサポートされます。

- **Publish Streaming Channel**​ 操作では、​**\[Channel name (チャネル名)\]**​ 項目の日本語文字がサポートされません。これには、英数字と ​`_`​ または ​`/`​ 文字のみを含めることができます。詳細は、Salesforce [StreamingChannel](https://developer.salesforce.com/docs/atlas.en-us.228.0.object_reference.meta/object_reference/sforce_api_objects_streamingchannel.htm)​ のドキュメントを参照してください。
- メタデータ操作では、一部の項目に日本語文字が含まれているとエラーメッセージが返されることがあります。たとえば、日本語文字を含む ​**\[Full Name (完全名)\]**​ を使用してカスタムオブジェクトまたはカスタム項目を作成すると、​`FIELD_INTEGRITY_EXCEPTION`​ エラーがトリガーされて次のメッセージが表示されます。  
    `The Object Name field can only contain underscores and alphanumeric characters. ([Object Name (オブジェクト名)] 項目には、アンダースコアと英数字のみを使用できます。) It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. (一意であること、最初は文字であること、空白は使用しない、最後にアンダースコアを使用しない、2 つ続けてアンダースコアを使用しないという制約があります。)`

### [](#limits-on-api-calls)API コールの制限

アカウントに適用されるレート制限ポリシーのスコープを認識し、1 日に割り当てられている API コール数を超えないようにする必要があります。

### [](#opportunity-object)商談オブジェクト

Salesforce 商談オブジェクトからデータを抽出する場合、このコンテキストの​`「四半期」`​は暦年ではなく組織の会計年度を基準としていることに注意してください。

## [](#スローされる一般的な例外メッセージの理解)スローされる一般的な例外メッセージの理解

スローされる一般的な例外メッセージとその解釈方法のリストを次に示します。

- SALESFORCE:COMMUNICATION
    
    A communication error occurs between systems. (システム間で通信エラーが発生しました。)
- SALESFORCE:CONNECTIVITY
    
    A problem occurred and a connection could not be established. (問題が発生して接続を確立できませんでした。)Review your Salesforce Connector configuration and reconnection strategy. (Salesforce Connector 設定と再接続戦略を確認してください。)
- SALESFORCE:INSUFFICIENT\_PERMISSIONS
    
    The provided permissions are insufficient. (指定された権限が不十分です。)
- SALESFORCE:INVALID\_INPUT
    
    The provided input data for an operation is not valid. (操作で指定された入力データが無効です。)
- SALESFORCE:INVALID\_RESPONSE
    
    The response from the server cannot be processed. (サーバーからの応答を処理できません。)
- SALESFORCE:LIMIT\_EXCEEDED
    
    A specific limit is exceeded, for example, if you try to create more than 200 entities at once with the ​\*Create\*​ operation. (たとえば、Create 操作を使用して 1 回で 200 件を超えるエンティティを作成すると、特定の制限を超えます。)
- SALESFORCE:MUTUAL\_AUTHENTICATION\_FAILED
    
    The mutual authentication failed. (相互認証に失敗しました。)
- SALESFORCE:NOT\_FOUND
    
    The server could not find the requested resource. (サーバーは要求されたリソースを見つけることができませんでした。)
- SALESFORCE:OPERATION\_NOT\_SUPPORTED​
    
    The operation is not supported. (この操作はサポートされていません。)
- SALESFORCE:RETRY\_EXHAUSTED
    
    The maximum number of retries for the operation is reached. (操作の最大再試行回数に達しました。)
- SALESFORCE:TIMEOUT
    
    A specific request takes longer than a configured amount of time to complete. (特定の要求の完了までに、設定された時間よりも長い時間がかかっています。)
- SALESFORCE:UNAVAILABLE
    
    The server is unavailable. (サーバーが使用できません。)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Salesforce Connector リファレンス](https://docs.mulesoft.com/jp/salesforce-connector/11.1/salesforce-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)