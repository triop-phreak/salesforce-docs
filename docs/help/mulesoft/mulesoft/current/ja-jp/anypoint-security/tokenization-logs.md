---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d7fdf9d009b3cc6ee9a1af63b7e586d352f7ae7ff7137a3c12ab5049eac044d
title: トークナイゼーションサービスログ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/tokenization-logs.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/tokenization-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15a61a2799fbbb0ea76326722942eea0429caad2e507de69dd7446586627669a
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# トークナイゼーションサービスログ

トラフィック数を確認するには、Runtime Fabric ログで返されるトークナイゼーションの概要メッセージを使用します。ログを取得するには、Runtime Fabric でログ転送を設定します。

ログのタグエントリは ​`rtfTokenizationStatistics`​ です。統計は JSON 文字列です。ログは、ログレベル設定の影響を受けない RTC ​`INFO`​ レベルの強制ログエントリで 1 分ごとに表示されます。

失敗数は、実際のトークナイゼーションおよびデトークナイゼーションの失敗でのみ増加します。その他の失敗 (要求のプロトコルエラーなど) は、失敗の統計に対してカウントされません。失敗の例として、デトークナイズできない不明なトークン文字列などが挙げられます。

カウントは、個々の各ポッド (レプリカ) の開始から終了するまで累積されます。

トークナイゼーションの概要メッセージの例:

<logEntry>
<header>
<time>2018-11-12T14:55:00.009667</time>
<node>icvlab11401</node>
<logType>RTC\_BASE\_MGMT</logType>
<logLevel>INFO</logLevel>
<process>WorkflowTest</process>
<pid>16766</pid>
<tid>16775</tid>
<file>cbrsrc/cbrcore/src/rtc/embedded/wfp/WfpTokenizationStatistics.cpp</file>
<line>98</line>
</header>
<body><rtfTokenizationStatistics>{"tokenizationStatistics":{"node":"icvlab11401","timestamp":"2018-11-12T20:55:00.009Z","tokenizeSuccess":2,"deTokenizeSuccess":6,"tokenizedBytes":6,"deTokenizedBytes":32,"tokenizeFailure":2,"deTokenizeFailure":2,"tokenizeFailedBytes":5,"deTokenizeFailedBytes":0}}</rtfTokenizationStatistics></body>+
</logEntry>

```json
{
"tokenizationStatistics":{
   "node":"icvlab11401",
   "timestamp":"2018-11-12T20:55:00.009Z",
   "tokenizeSuccess":2,
   "deTokenizeSuccess":6,
   "tokenizedBytes":6,
   "deTokenizedBytes":32,
   "tokenizeFailure":2,
   "deTokenizeFailure":2,
   "tokenizeFailedBytes":5,
   "deTokenizeFailedBytes":0
}
}
```

## [](#トークナイゼーション監査ログ)トークナイゼーション監査ログ

監査ログは、トークナイゼーションまたはデトークナイゼーション要求が開始されたときに生成されます。監査ログを有効にするには、​**\[Enable Audit Logs (監査ログの有効化)\]**​ 設定を選択します。

監査ログには次の内容が含まれます。

- クライアント IP アドレス
- 操作 (トークナイゼーションまたはデトークナイゼーション)
- 使用された形式
- タイムスタンプ
- Correlation\_id
- 成功または失敗状況

トークナイゼーション監査ログの例:

<logEntry><header><time>2019-06-21T00:29:29.187995</time><node>defaulttokservice-tokenizer-55546c57f9-f8t7h</node><process>securityfabric-tokenizer-runtime</process><pid>34</pid><transId>657988989747200</transId></header><body><anypointSecurityTokenizationAuditing>{"client":"10.244.60.9","correlation\_id": "bf4d3684-9ada-4931-9815-7c36ef98fdf4","operation": "detokenization", "details": \[

{"format":"socialSecurityNumber","success":1,"failure":0}
\]}</anypointSecurityTokenizationAuditing></body></logEntry>

セキュリティ上の理由により、機密データもトークンも記録されません。

## [](#関連情報)関連情報

[Runtime Fabric ドキュメント](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)