---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9b55dfbd0a597658b4a2a610dc63ca41689e46de7faf8a629a07d8b58f4e3a5
title: Amazon S3 Connector 6.1 のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/6.1/amazon-s3-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/6.1/amazon-s3-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6bb03a09d958e046d52ccf231e4d3d59ac9faede9eee4561510c00bd724dd36
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "6.1"
latest: false
---
# Amazon S3 Connector 6.1 のトラブルシューティング

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) のトラブルシューティングを行うには、よくスローされる例外メッセージの解釈に関する情報を理解しておきます。

Unresolved include directive in modules/ROOT/pages/amazon-s3-connector-troubleshooting.adoc - include::connectors::partial$ssl-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/amazon-s3-connector-troubleshooting.adoc - include::connectors::partial$verbose-exception-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/amazon-s3-connector-troubleshooting.adoc - include::connectors::partial$verbose-logs-org.adoc\[\]

## [](#スローされる一般的な例外メッセージの理解)スローされる一般的な例外メッセージの理解

スローされる一般的な例外メッセージとその解釈方法のリストを次に示します。

- S3:BAD\_REQUEST
    
    入力またはペイロードが無効です。
- S3:BUCKET\_ALREADY\_EXISTS
    
    指定したバケット名はすでに存在します。
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
    
    作成したバケットはすでに存在し、所有しています。
- S3:CONNECTIVITY
    
    A connection cannot be established. (接続を確立できません。)
- S3:FORBIDDEN
    
    ​\`403\`​ Forbidden エラーがあります。たとえば、権限が不足しています。
- S3:GLACIER\_EXPEDITED\_RETRIEVAL\_NOT\_AVAILABLE
    
    Expedited 取り出しは使用できません。
- S3:INTERNAL\_ERROR
    
    サーバーの問題や一時的な不具合などの内部エラーがあります。
- S3:INVALID\_OBJECT\_STATE
    
    このアクションではオブジェクトの状態が無効です。
- S3:MALFORMED\_XML
    
    送信した XML が無効です。
- S3:NO\_SUCH\_KEY
    
    指定したキーが存在しません。
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
    
    指定したライフサイクル設定が存在しません。
- S3:NO\_SUCH\_TAG\_SET
    
    指定したタグセットが存在しません。
- S3:NO\_SUCH\_UPLOAD
    
    指定したアップロードが存在しません。
- S3:OBJECT\_ALREADY\_IN\_ACTIVE\_TIER
    
    オブジェクトはアクティブな階層にすでに存在します。
- S3:OPERATION\_ABORTED
    
    同じリソースに対する別の進行中のアクションがあるため、操作が中止されました。
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
    
    復元はすでに進行中です。
- S3:RETRY\_EXHAUSTED
    
    操作の最大再試行回数に達しました。
- S3:S3\_ERROR
    
    Amazon S3 でエラーが発生しました。
- S3:SERVER\_BUSY
    
    サーバーが混雑しています。
- S3:SERVICE\_ERROR
    
    サービスエラーがあります。
- S3:REQUEST\_TIMEOUT
    
    Put Object 操作で要求タイムアウトが発生しました。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Amazon S3 Connector リファレンス](https://docs.mulesoft.com/jp/amazon-s3-connector/6.1/amazon-s3-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)