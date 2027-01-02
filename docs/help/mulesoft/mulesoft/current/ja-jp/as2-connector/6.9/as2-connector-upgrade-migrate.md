---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1478fa4e500bec6395c1d0173394b870f030d0918042900b2ecfde97a59209ec
title: AS2 Connector のバージョン 6.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/as2-connector/6.9/as2-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8f6a3eeb5e594fe0081c5239e07de214558f188f619917d806580d1ab8d19d9
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "6.9"
latest: true
---
# AS2 Connector のバージョン 6.x へのアップグレードおよび移行

新しい機能を利用するには、AS2 用 Anypoint Connector (AS2 Connector) をバージョン 5.x からバージョン 6.x にアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>6.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#変更)変更

### [](#6-9)6.9

コネクタは、Base64 でエンコードされ、行が 76 文字を超える MDN 署名をサポートするようになりました。

### [](#6-8)6.8

報告されたセキュリティの脆弱性に対処するために、キーストアとアルゴリズムの使用方法に対して追加の検証が実行されるようになりました。

### [](#6-7)6.7

**AS2 Listener**​ ソースを使用するときに、復号化に使用される別名とは異なる別名を使用して MDN に署名できるようになりました。 この機能をサポートするために、リリースには 2 つの新しい項目 (​**\[Use different Alias for MDN Signature (MDN 署名に異なる別名を使用)\]**​ と ​**\[Alias For MDN Signature (MDN 署名の別名)\]**​) が含まれます。

詳細は、AS2 Connector リファレンスの​[「リスナー設定」](https://docs.mulesoft.com/as2-connector/latest/as2-connector-reference#ListenerConfig)​セクションを参照してください。

### [](#6-6)6.6

**Send with Sync Mdn**​ 操作を使用するときに、暗号化に使用される別名とは異なる別名を使用して MDN 署名を検証できるようになりました。 この機能をサポートするために、リリースには 2 つの新しい項目 (​**\[Use different Alias for MDN Signature Validation (MDN 署名検証に異なる別名を使用)\]**​ と ​**\[x509 Alias For MDN Signature (MDN 署名の x509 別名)\]**​) が含まれます。

詳細は、AS2 Connector リファレンスの​[「送信設定」](https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-reference#send-config)​を参照してください。

### [](#6-5)6.5

AS2 Connector 6.5 には、​**As 2 listener**​ ソースの使用時に重複する受信メッセージを確認できる新機能が含まれています。この新機能には、受信メッセージを保存する MuleSoft オブジェクトストアの使用が含まれています。

この新機能をサポートするために、このリリースには ​**As 2 listener**​ ソースのグローバル設定に新しい ​**\[Advanced (詳細)\]**​ タブが含まれています。このタブの項目の説明を確認するには、「AS2 Connector リファレンス」の​[リスナー設定の「高度なパラメーター」](https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-reference#listener-config-advanced)​セクションを参照してください。

### [](#6-4)6.4

AS2 Connector 6.4 には、次の変更が含まれています。

- **\[Mdn mode (MDN モード)\]**​ オプションの ​`[AUTO]`​ を使用して、フローの最後に MDN を送信するように ​**As 2 listener**​ を設定できるようになりました。
- **\[Async MDN Connection Provider (非同期 MDN 接続プロバイダー)\]**​ グローバル設定の ​**\[Retry interval (再試行間隔)\]**​ 項目と ​**\[Retry count (再試行回数)\]**​ 項目を使用して、MDN を確実に配信するように再試行を設定できるようになりました。
- **\[Validate certificate date (証明書の日付を検証)\]**​ という名前の新しい項目により、証明書の日付の検証を有効または無効にすることができます。
- 証明書の有効期限が近づいている場合、または有効期限が切れている場合、コネクタはコンソールに警告メッセージを記録します。​**\[Listener Config (リスナー設定)\]**​、​**\[MDN Listener Config (MDN リスナー設定)\]**​、​**\[KeyStore Config (キーストア設定)\]**​、​**\[Send Config (送信設定)\]**​ 設定の新しい ​**\[Warning before (days) (警告までの日数)\]**​ 項目を使用して、警告メッセージがログに記録されるタイミングを設定できます。

詳細は、​[「AS2 Connector リファレンス」](https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-reference)​を参照してください。

### [](#6-3)6.3

AS2 Connector 6.3 には、次の変更が含まれています。

- 複数のパートナーからメッセージを受信する 1 つの AS2 リスナーエンドポイントを設定できるようになりました。
    
    この機能を実装するために、​**\[Partners (パートナー)\]**​ という新しいタブが ​**\[As 2 listener\]**​ および ​**\[As 2 mdn listener\]**​ グローバル要素に追加されました。このタブには、​**\[General (一般)\]**​ タブの ​**\[Partner Config (パートナー設定)\]**​ セクションから移動された項目といくつかの新しい項目が含まれます。
    
    **\[Listener Mode (リスナーモード)\]**​ 項目の値によって、リスナーがメッセージを 1 つのパートナーからのみ受信できるか (​**\[Dedicated Mode (専用モード)\]**​)、複数のパートナーから受信できるか (​**\[Shared mode (共有モード)\]**​) が決まります。
- **Send with Sync MDN**​ および ​**Send with Async MDN**​ 操作を設定するときに、新しい ​**\[Custom headers (カスタムヘッダー)\]**​ 項目を使用してアウトバウンド AS2 メッセージでカスタムヘッダーを渡すことができるようになりました。

詳細は、​[「AS2 Connector リファレンス」](https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-reference)​および​[「AS2 Connector の例」](https://docs.mulesoft.com/jp/as2-connector/6.9/as2-connector-examples)​の各トピックを参照してください。

### [](#6-2)6.2

AS2 Connector 6.2 には、次の新規項目が含まれています。

- **Custom Message ID (カスタムメッセージ ID)**​: AS2 ​**Send**​ 操作のカスタムメッセージ ID を指定できます。
- **Propagate Content Transfer Encoding (コンテンツ転送エンコードを伝播)**​: パートナーに送信する AS2 メッセージでコンテンツ転送エンコードを伝播するかどうかを定義できます。

この両方の項目は ​**\[General (一般)\]**​ タブにあります。

### [](#6-1)6.1

AS2 Connector 6.1 には、次の変更も含まれています。

**\[Transfer Mode Configuration (転送モード設定)\]**​ 項目が ​`Send Config`​ クラスに追加され、​**Send**​ 操作を使用するときにデータのチャンク転送を有効または無効にできるようになりました。 \* 送信メッセージと受信メッセージのデジタル署名付きコピーおよびそれに対応する受信確認は、AS2 Connector の操作とソースで設定および有効化されている限り、非否認目的で保存できます。 \* 新しい Mule ソース ​`Non repudiation listener`​ は、ユーザー定義の永続化戦略を介して、AS2 Connector の操作とソースによって提供される非否認情報を永続化するようにユーザー設定されている必要があります。 \* 特定の属性オブジェクト項目の名前が変更され、非推奨の項目が削除されました。  
これらの変更の概要は、​[「アップグレード手順」](#upgrade-steps)​を参照してください。

## [](#要件)要件

移行する前に、次の要件を満たしていることを確認します。

- Mule 4.3.0 以降
- Java 8

## [](#upgrade-steps)アップグレード手順

次の手順に従って、AS2 バージョン 6.x へのアップグレードを実行します。

1. Exchange から AS2 Connector 6.x.x をダウンロードします。
2. アップグレードする Mule フローに適切なソースまたは操作を配置します。

### [](#as2-listener-および-as2-mdn-listener-の変更)AS2 Listener および AS2 MDN Listener の変更

AS2 Listener および AS2 MDN Listener を使用または設定する方法は変更されていません。

### [](#send-with-sync-mdn-および-send-with-async-mdn-操作の変更)Send with Sync MDN および Send with Async MDN 操作の変更

`Send with Sync MDN`​ および ​`Send with Async MDN`​ 操作には、次の変更があります。

- バージョン 6.1.0 で、​`com.mulesoft.connector.as2.api.AS2MdnAttributes`​ 型の属性オブジェクトが変更されました。  
    項目 ​`com.mulesoft.connector.as2.api.AS2SendAttributes.as2MdnAttributes`​ は ​`com.mulesoft.connector.as2.api.AS2MdnAttributes`​ 型です。
- MultiMap ​`dispositionContent`​ は、MDN の配置通知部分の情報をパラメーターに分割する、​`DispositionNotification`​ というオブジェクトに変換されます。  
    `DispositionNotification`​ は、​`DispositionNotificationReport`​ オブジェクト内にあります。

これらの属性を使用している Mule フローを適宜修正します。

### [](#as2-mdn-属性の変更)AS2 MDN 属性の変更

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">5.x 項目名</th>
<th class="tableblock halign-left valign-top">6.x 項目名</th>
<th class="tableblock halign-left valign-top">5.x 型</th>
<th class="tableblock halign-left valign-top">6.x 型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dispositionContent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">dispositionContent</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MultiMap&lt;String, String&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DispositionNotificationReport</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mdnMic</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DispositionNotificationReport.DispositionNotification.receivedContentMic</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mdnMicAlg</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DispositionNotificationReport.DispositionNotification.receivedContentMicAlgorithm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HashAlgorithm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HashAlgorithm</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mdnProcessed</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DispositionNotificationReport.DispositionNotification.dispositionType</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">originalAS2MessageId</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DispositionNotificationReport.DispositionNotification.originalMessageID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">reportText</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">項目を削除</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">項目を削除</p></td>
</tr>
</tbody>
</table>

### [](#アップグレード後の手順)アップグレード後の手順

アップグレードの手順を実行したら、次の手順に従ってアップグレードを完了します。

1. 起動時に例外がないことを確認してコネクタが機能していることを確認し、AS2 パートナーに対してテストします。
2. 使用している HTTP Listener に対応する新しい URL (ポート) 設定をパートナーに通知します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターおよびメタデータのキャッシュに問題がある場合は、Studio を再起動してください。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの as2MdnAttributes Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`as2-connector`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)