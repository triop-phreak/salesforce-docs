---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ec1408110e3a5a6d913270901f925dc7616f811992a3dac407b05223a593db51
title: Amazon S3 Connector 5.8 のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.8/amazon-s3-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 572d114c8d645ae8ef06cfed9683cd5f7ced2f74fcc1ac88dd1eaf1220bf79b7
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.8"
latest: false
---
# Amazon S3 Connector 5.8 のトラブルシューティング

Amazon S3 用 Anypoint Connector (Amazon S3 Connector) のトラブルシューティングを行うには、よくスローされる例外メッセージの解釈に関する情報を理解しておきます。

## [](#スローされる一般的な例外メッセージの理解)スローされる一般的な例外メッセージの理解

スローされる一般的な例外メッセージとその解釈方法のリストを次に示します。

- S3:ACCESS\_DENIED
    
    Amazon S3 Connector の操作が Amazon S3 サーバーパスへのアクセスを試み、ユーザーに権限のないアクションを実行しました。
- S3:ACCOUNT\_PROBLEM
    
    AWS アカウントの問題が原因でエラーが発生しました。
- S3:AMBIGUOUS\_GRANT\_BY\_EMAIL\_ADDRESS
    
    指定したメールアドレスには複数のアカウントが関連付けられています。
- S3:BAD\_DIGEST
    
    指定したコンテンツ MD5 は期待どおりに一致しません。
- S3:BUCKET\_ALREADY\_EXISTS
    
    指定したバケット名はすでに存在します。
- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU
    
    作成したバケットはすでに存在し、所有しています。
- S3:BUCKET\_NOT\_EMPTY
    
    削除しようとしているバケットは空ではありません。
- S3:CREDENTIALS\_NOT\_SUPPORTED
    
    このログイン情報はこの要求ではサポートされていません。
- S3:CROSS\_LOCATION\_LOGGING\_PROHIBITED
    
    クロスロケーションログ記録を試行しましたが、これは許可されていません。
- S3:ENTITY\_TOO\_LARGE
    
    このエンティティは最大サイズ制限を超えています。
- S3:ENTITY\_TOO\_SMALL
    
    このエンティティは最小サイズ制限より小さくなっています。
- S3:EXPIRED\_TOKEN
    
    このトークンは期限切れです。
- S3:ILLEGAL\_VERSIONING\_CONFIGURATION\_EXCEPTION
    
    このバージョン設定は無効です。
- S3:INCOMPLETE\_BODY
    
    コンテンツの長さのバイト数が指定されていません。
- S3:INCORRECT\_NUMBER\_OF\_FILES\_IN\_POST\_REQUEST
    
    この POST 要求内のファイル数は正しくありません。許可されているファイルは 1 つのみです。
- S3:INLINE\_DATA\_TOO\_LARGE
    
    このインラインデータは最大サイズ制限を超えています。
- S3:INTERNAL\_ERROR
    
    サーバーの問題や一時的な不具合などの内部エラーがあります。
- S3:INVALID\_ACCESS\_KEY\_ID
    
    指定したアクセスキー ID は無効です。
- S3:INVALID\_ADDRESSING\_HEADER
    
    この Addressing ヘッダーは無効であるため、ロールは匿名である必要があります。
- S3:INVALID\_ARGUMENT
    
    無効な引数があります。
- S3:INVALID\_BUCKET\_NAME
    
    指定したバケット名は無効です。
- S3:INVALID\_BUCKET\_STATE
    
    この要求ではこのバケットの状態は無効です。
- S3:INVALID\_DIGEST
    
    指定したコンテンツ MD5 は無効です。
- S3:INVALID\_ENCRYPTION\_ALGORITHM\_ERROR
    
    指定した暗号化要求は無効です。AES256 である必要があります。
- S3:INVALID\_LOCATION\_CONSTRAINT
    
    指定した場所の制約が無効です。
- S3:INVALID\_OBJECT\_STATE
    
    このアクションではオブジェクトの状態が無効です。
- S3:INVALID\_PART
    
    指定したパートが見つかりません。
- S3:INVALID\_PART\_ORDER
    
    このパートの順序は無効です。パート番号の昇順である必要があります。
- S3:INVALID\_PAYER
    
    オブジェクトへのアクセスは許可されていません。
- S3:INVALID\_POLICY\_DOCUMENT
    
    ポリシードキュメントの要件により、このフォームは無効です。
- S3:INVALID\_RANGE
    
    指定した範囲は無効です。
- S3:INVALID\_REQUEST
    
    指定した要求は無効です。AWS4-HMAC-SHA256 である必要があります。
- S3:INVALID\_RESPONSE\_PRESIGNEDURL\_MALFORMED
    
    応答の形式が正しくありません。
- S3:INVALID\_SOAP\_REQUEST
    
    この SOAP 要求は無効です。HTTPS 経由で行う必要があります。
- S3:INVALID\_SECURITY
    
    指定したセキュリティログイン情報は無効です。
- S3:INVALID\_STORAGE\_CLASS
    
    指定したストレージクラスは無効です。
- S3:INVALID\_TARGET\_BUCKET\_FOR\_LOGGING
    
    このログの対象バケットは無効です。
- S3:INVALID\_TOKEN
    
    指定したトークンは無効です。
- S3:INVALID\_URI
    
    この URI は無効です。
- S3:KEY\_TOO\_LONG
    
    このキーは長すぎます。
- S3:MALFORMED\_ACL\_ERROR
    
    指定した XML の形式が正しくありません。
- S3:MALFORMED\_POST\_REQUEST
    
    POST リクエストボディの形式が正しくありません。
- S3:MALFORMED\_XML
    
    送信した XML が無効です。
- S3:MAX\_MESSAGE\_LENGTH\_EXCEEDED
    
    この要求は最大長制限を超えています。
- S3:MAX\_POST\_PRE\_DATA\_LENGTH\_EXCEEDED\_ERROR
    
    この事前データ POST 要求項目は最大長制限を超えています。
- S3:METADATA\_TOO\_LARGE
    
    このメタデータヘッダーは最大サイズ制限を超えています。
- S3:METHOD\_NOT\_ALLOWED
    
    このメソッドは指定されたリソースでは許可されていません。
- S3:MISSING\_ATTACHMENT
    
    SOAP 添付ファイルがありません。
- S3:MISSING\_CONTENT\_LENGTH
    
    Content-Length HTTP ヘッダーがありません。
- S3:MISSING\_REQUEST\_BODY\_ERROR
    
    空の XML ドキュメントが送信されるため、このリクエストボディは空です。
- S3:MISSING\_SECURITY\_ELEMENT
    
    要求にこのセキュリティ要素はありません。
- S3:MISSING\_SECURITY\_HEADER
    
    要求にこのセキュリティヘッダーはありません。
- S3:NO\_LOGGING\_STATUS\_FOR\_KEY
    
    このキーにはログステータスが含まれません。
- S3:NO\_SUCH\_BUCKET
    
    指定したバケットが存在しません。
- S3:NO\_SUCH\_BUCKET\_POLICY
    
    指定したバケットにはバケットポリシーが含まれません。
- S3:NO\_SUCH\_KEY
    
    指定したキーが存在しません。
- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION
    
    指定したライフサイクル設定が存在しません。
- S3:NO\_SUCH\_UPLOAD
    
    指定したアップロードが存在しません。
- S3:NO\_SUCH\_VERSION
    
    指定したバージョン ID は既存のバージョンと一致しません。
- S3:NOT\_IMPLEMENTED
    
    指定したヘッダーには実装されていない機能が含まれています。
- S3:NOT\_SIGNED\_UP
    
    指定したアカウントは Amazon S3 にサインアップしていません。
- S3:OPERATION\_ABORTED
    
    同じリソースに対する別の進行中のアクションがあるため、操作が中止されました。
- S3:PERMANENT\_REDIRECT
    
    指定したエンドポイントはバケットへのアクセスに使用する必要があります。
- S3:PRECONDITION\_FAILED
    
    指定した前提条件が満たされていません。
- S3:REDIRECT
    
    一時的なリダイレクトがあります。
- S3:REQUEST\_IS\_NOT\_MULTI\_PART\_CONTENT
    
    この要求はマルチパートである必要があります。
- S3:REQUEST\_TIME\_TOO\_SKEWED
    
    要求時間とサーバー時間の間隔が長すぎます。
- S3:REQUEST\_TIMEOUT
    
    この要求は読み書きされる前にタイムアウトになりました。
- S3:REQUEST\_TORRENT\_OF\_BUCKET\_ERROR
    
    バケットトレントファイルを要求することはできません。
- S3:RESTORE\_ALREADY\_IN\_PROGRESS
    
    復元はすでに進行中です。
- S3:SERVICE\_UNAVAILABLE
    
    この要求にはリソースの制約があります。
- S3:SIGNATURE\_DOES\_NOT\_MATCH
    
    指定した署名は必要な署名と一致しません。
- S3:SLOW\_DOWN
    
    要求が多すぎます。
- S3:TEMPORARY\_REDIRECT
    
    DNS 更新により一時的なリダイレクトが発生します。
- S3:TOKEN\_REFRESH\_REQUIRED
    
    指定したトークンには更新が必要です。
- S3:TOO\_MANY\_BUCKETS
    
    作成したバケットの量が上限を超えています。
- S3:UNEXPECTED\_CONTENT
    
    要求にコンテンツをサポートしていないコンテンツがあります。
- S3:UNKNOWN
    
    There is an unknown or an unexpected error. (不明なエラーまたは予期しないエラーが発生しました。)
- S3:UNRESOLVABLE\_GRANT\_BY\_EMAIL\_ADDRESS
    
    指定したメールアドレスは既存のメールアドレスと一致しません。
- S3:USER\_KEY\_MUST\_BE\_SPECIFIED
    
    ユーザーキーはバケット内で正しい順序で指定する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Amazon S3 Connector リファレンス](https://docs.mulesoft.com/jp/amazon-s3-connector/5.8/amazon-s3-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)