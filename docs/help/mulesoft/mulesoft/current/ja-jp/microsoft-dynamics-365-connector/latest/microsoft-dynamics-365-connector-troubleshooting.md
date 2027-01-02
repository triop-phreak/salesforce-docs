---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38e2f2540abe18f7a96db687086ee9647af8e674cb25e396362a63f120ab8083
title: Microsoft Dynamics 365 Connector 2.6 のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ac4ff9bb78f346eb3e6a81ada72d86b9ffd16df1b63e80e36c46fd7f60bd625
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 Connector
release: "2.6"
latest: true
---
# Microsoft Dynamics 365 Connector 2.6 のトラブルシューティング

Microsoft Dynamics 用 Anypoint Connector (Microsoft Dynamics 365 Connector) をトラブルシューティングするには、スローされる一般的な例外メッセージの解釈について理解しておく必要があります。

Unresolved include directive in modules/ROOT/pages/microsoft-dynamics-365-connector-troubleshooting.adoc - include::connectors::partial$verbose-exception-logs.adoc\[\]

Unresolved include directive in modules/ROOT/pages/microsoft-dynamics-365-connector-troubleshooting.adoc - include::connectors::partial$verbose-logs-org.adoc\[\]

## [](#スローされる一般的な例外メッセージの理解)スローされる一般的な例外メッセージの理解

スローされる一般的な例外メッセージとその解釈方法のリストを次に示します。

- DYNAMICS:CONNECTIVITY
    
    Either a connection could not be established or there is a connectivity error. (接続を確立できなかったか、接続エラーがあります。)
- DYNAMICS:INVALID\_PAGE\_SIZE
    
    The page size is invalid, for example, if the fetch size value exceeds 5000. (ページサイズが無効です (フェッチページ値が 5000 を超えている場合など)。)
- DYNAMICS:NOT\_FOUND
    
    The server could not find the requested resource. (サーバーは要求されたリソースを見つけることができませんでした。)
- DYNAMICS:OPERATION\_FAILED
    
    The operation fails, for example, if the protocol or entity attributes are invalid or if invocation fails. (操作が失敗しました (プロトコルまたはエンティティ属性が無効な場合や、呼び出しに失敗した場合など)。)
- DYNAMICS:PARSE\_ERROR
    
    There is an error when parsing a JSON entity, for example, the entity ID is invalid or the encoding for the provided JSON is invalid. (JSON エンティティを解析するときにエラーが発生しました (エンティティ ID が無効、または指定された JSON のエンコードが無効など)。)
- DYNAMICS:RETRY\_EXHAUSTED
    
    The consumer is not subscribed to any topics, and no manually assigned partitions are set to consume from. (コンシューマーがトピックにサブスクライブされておらず、手動で割り当てられたパーティションがコンシューム元として設定されていません。)
- DYNAMICS:TIMEOUT
    
    A specific request takes longer than the configuration timeout values. (特定の要求に設定タイムアウト値よりも長い時間がかかっています。)
- DYNAMICS:UNAUTHORIZED
    
    There is an unauthorized request. (未認証の要求があります。)
- DYNAMICS:UNKNOWN
    
    There is an unknown or an unexpected error. (不明なエラーまたは予期しないエラーが発生しました。)

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Microsoft Dynamics 365 Connector リファレンス](https://docs.mulesoft.com/jp/microsoft-dynamics-365-connector/latest/microsoft-dynamics-365-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)