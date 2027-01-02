---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 15f2751a37eaecbeb6d235803f5603f560c4cabca18bf0c5acc099cd5e75596b
title: 添付テキストファイルを本文メッセージとして解析するための設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/email-connector/1.5/email-attachment.md
canonical_url: https://docs.mulesoft.com/jp/email-connector/1.5/email-attachment
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78c6cec66a5c278cf779bed1cedd3f2c651bef0c37e7f59dfd51a29fddda820b
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.5"
latest: false
---
# 添付テキストファイルを本文メッセージとして解析するための設定

Email 用 Anypoint Connector for Email (Email Connector) が本文なしの添付ファイルのみのメッセージを受け取り、Content-Type が ​`text`​ に設定されている場合、添付ファイルは個別のファイルとしては処理されません。その代わりに、添付ファイルの内容がプレーンテキストとして本文に貼り付けられます。 Mule アプリケーションは、この動作を使用して、添付ファイルとしてではなく、メッセージ本文でデータを受け取ります。

メッセージに添付ファイルしか存在しない場合に添付テキストファイルを解析する方法を変更するには、システムプロパティの ​`parsing.text.attachment.as.body`​ を次のいずれかの値に設定します。

- `true`​ (デフォルト)  
    以前の動作を保持して、添付テキストファイルを本文メッセージに変換します。
- `false`  
    添付テキストファイルを、ペイロードの添付ファイルリストに追加します。

Anypoint Studio で、またはオンプレミスデプロイでシステムプロパティを設定する方法については、​[システムプロパティ](https://docs.mulesoft.com/mule-runtime/latest/mule-app-properties-system)​のドキュメントを参照してください。

## [](#jakarta-mail-システムプロパティ)Jakarta Mail システムプロパティ

Email Connector は、内部で Jakarta Mail ライブラリを使用します。そのため、特定の Jakarta Mail システムプロパティを変更することで、コネクタ動作を変更できます。最も一般的ないくつかの Jakarta Mail システムプロパティについては、​[「Jakarta Mail システムプロパティのトラブルシューティング」](https://docs.mulesoft.com/jp/email-connector/1.5/email-troubleshooting#troubleshoot-jakarta-mail-system-properties)​のセクションを参照してください。

これらのシステムプロパティの詳細は、Jakarta Mail のドキュメントを参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)