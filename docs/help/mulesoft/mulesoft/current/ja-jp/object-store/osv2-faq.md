---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0824a44e63232c790770367654ae41ff193313ceb95a4227a9dd130244a37394
title: "FAQ: Object Store v2"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/object-store/osv2-faq.md
canonical_url: https://docs.mulesoft.com/jp/object-store/osv2-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14cc7bfb3140b8731b61d8c8f291311be1ce81ccca5805e89668a01b303e3db4
description: MuleSoft Documentation Site
products:
  - オブジェクトストア
latest: true
---
# FAQ: Object Store v2

## [](#object-store-v2-を使用できるリージョンは)Object Store v2 を使用できるリージョンは?

Object Store v2 は、CloudHub アプリケーションをデプロイできる​[リージョン](https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide#regional-services)​すべてで使用できます。

## [](#object-store-v2-をサポートする-mule-バージョンは)Object Store v2 をサポートする Mule バージョンは?

- Mule Runtime Engine 3.8.5 以降
- すべての Mule Runtime Engine 4.x バージョン
    
    Mule 4 では Object Store v2 はサポートされますが、Object Store v1 はサポートされません。

## [](#オンプレミスサーバーにデプロイされたアプリケーションに-object-store-v2-を使用できますか)オンプレミスサーバーにデプロイされたアプリケーションに Object Store v2 を使用できますか?

オンプレミス Mule アプリケーションは、Object Store REST API を介してのみ Object Store v2 にアクセスできます。

オンプレミスデプロイメントでは、Mule に含まれるオブジェクトストアを使用できます。 Mule オブジェクトストアについては、​[「オブジェクトストアを使用したアプリケーションデータの保存」](https://docs.mulesoft.com/mule-runtime/latest/mule-object-stores)​を参照してください。

## [](#使用量データを表示する方法は)使用量データを表示する方法は?

API 要求データを表示するには、​[「使用量グラフの表示」](https://docs.mulesoft.com/jp/object-store/osv2-usage)​を参照してください。

## [](#サブスクリプションのトランザクション制限に達した場合はどうなりますか)サブスクリプションのトランザクション制限に達した場合はどうなりますか?

Object Store v2 サブスクリプションパックによって、Anypoint Platform 組織に 1 か月あたり 1 億件のトランザクションが許可されます。この制限は、すべての本番環境と非本番環境に適用されます。 [Object Store v2 Stats API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2-stats/)​ を使用して使用状況を監視できます。

使用量がライセンスの上限に達しても、Object Store v2 は動作を続行します。 MuleSoft は、アカウント管理者とチームに請求関連の情報を通知します。

## [](#object-store-v2-はワーカーと同じリージョンで存続しますか)Object Store v2 はワーカーと同じリージョンで存続しますか?

はい、Object Store v2 は、アプリケーションが最初にデプロイされた、ワーカーと同じリージョンにあります。たとえば、シンガポールリージョンにデプロイした場合、オブジェクトストアはシンガポールリージョンで存続します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">最初のデプロイの後、アプリケーションを別のリージョンに移動した場合、Object Store v2 はデータが失われないように元のリージョンに残ります。使用する Object Store v2 が別のリージョンに移動することはありません。アプリケーションとオブジェクトストアの両方を別のリージョンにデプロイする必要がある場合は、アプリケーションを削除してから新しいリージョンに再アップロードする必要があります。この操作により、ストレージに存在するデータはすべて失われます。</td></tr></tbody></table>

## [](#cloudhub-にデプロイされたアプリケーションでは別の-cloudhub-アプリケーションのオブジェクトストアにアクセスできますか)CloudHub にデプロイされたアプリケーションでは別の CloudHub アプリケーションのオブジェクトストアにアクセスできますか?

Object Store REST API を使用して別の Mule アプリケーションのオブジェクトストアからの値を保存および取得するように Mule アプリケーションを設定できます。

ただし、Object Store v2 はアプリケーション間の通信を目的として設計されていません。 2 つの Mule 4 アプリケーション間でデータを共有するには、​[Anypoint MQ](https://docs.mulesoft.com/jp/mq/)​ のキューを使用してください。

オブジェクトストアの制限事項についての詳細は、​[「オブジェクトストアの制限事項」](https://docs.mulesoft.com/object-store-connector/latest/#object-store-limitations)​を参照してください。

Object Store REST API については、Exchange の [「Object Store v2 API」](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2/)​を参照してください。

## [](#オブジェクトストアの制限は)オブジェクトストアの制限は?

オブジェクトストアの合計サイズに制限はありませんが、各値は 10 MB に制限されます。

(コネクタまたは API を介した) Object Store v2 への各 API コールが API レート制限 (トランザクション/秒 (TPS)) に含まれます。

- 基本サブスクリプション: アプリケーションごとに 10 TPS
- プレミアムアドオンサブスクリプション: アプリケーションごとに 100 TPS

## [](#object-store-v2-で存続できるキーの最大数は)Object Store v2 で存続できるキーの最大数は?

Object Store v2 では、アプリケーションごとのキー数に制限はありません。

## [](#最大キーサイズは)最大キーサイズは?

キーの最大サイズは 1024 バイトです (UTF-8 エンコード)。

Object Store v2 では、キーでのパイプ (​`|`​) 文字の使用はサポートされていません。

## [](#パーティションを使用するメリットは)パーティションを使用するメリットは?

パーティションを使用することで、格納されたキーと取得されたキーの領域にオブジェクトストアを分割できます。 パーティションは、物理的ではなく論理的な構造です。 そのため、キーを 1 つのパーティションに格納しても複数のパーティションに格納しても、データのアクセス時間は同じです。

## [](#object-store-v2-でのデータ存続期間は)Object Store v2 でのデータ存続期間は?

最大存続期間 (TTL) は 2592000 秒 (30 日) です。

ローリング TTL と静的 TTL についての詳細は、​[「存続期間 (TTL)」](https://docs.mulesoft.com/jp/object-store/#time-to-live)​を参照してください。

TTL を設定する場合は、​[「カスタム存続期間を設定する」](https://docs.mulesoft.com/jp/object-store/osv2-guide#configure-a-custom-time-to-live-period)​を参照してください。

## [](#object-store-v2-rest-api-portal-の場所は)Object Store v2 REST API Portal の場所は?

Object Store v2 API は、Anypoint Platform 開発者ポータルで使用できます。

- [Anypoint Exchange Object Store v2](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2/)
- [Anypoint Exchange Object Store v2 Stats](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2-stats/)

## [](#object-store-connector-の場所は)Object Store Connector の場所は?

[Anypoint Exchange](https://anypoint.mulesoft.com/exchange/?search=objectstore) で、Anypoint Studio 6 で使用される Mule 3 Object Store Connector および Studio 7 で使用される Mule 4 Object Store Connector のアセットを提供しています。

## [](#object-store-v2-と-object-store-v1-で異なる-object-store-connector-が必要ですか)Object Store v2 と Object Store v1 で異なる Object Store Connector が必要ですか?

Mule の Object Store Connector は、すべてのバージョンが Object Store v1 と Object Store v2 の両方で動作します。

## [](#object-store-の値がバイナリ形式である理由は)Object Store の値がバイナリ形式である理由は?

Runtime Manager で Object Store キーを表示すると、キーは ​`[binary value] BINARY`​ として表示されます。 Mule 4 では、値を Mule オブジェクトでラップして、Anypoint Platform で値がバイナリでのみ表示されるようにします。バックグラウンドでは、Mule 4 が Mule 内部シリアライザーでバイナリ逐次化を実行します。ユーザーインターフェースではオブジェクトを非逐次化できないため、値がバイナリになったことのみが伝えられます。

キー値を表示するには、アプリケーションのコネクタに次のような Object Store 取得フローが必要です。

```xml
<flow name="Retrieve" >
	<http:listener doc:name="Listener" config-ref="HTTP_Listener_config1"
		path="/retrieve">
		<ee:repeatable-file-store-stream />
	</http:listener>
	<os:retrieve doc:name="Retrieve"
		key="#[attributes.queryParams.key]"
		objectStore="Object_store1"/>
</flow>
```

詳細は、​[「チュートリアル: Studio 7 プロジェクトを作成する」](https://docs.mulesoft.com/jp/object-store/osv2-tutorial#create-a-studio-7-project)​を参照してください。

## [](#object-store-v2-にレート制限はありますか)Object Store v2 にレート制限はありますか?

Object Store SKU を別途購入していないお客様には、アプリケーションあたり 10 TPS (トランザクション/秒) というレート制限があります。 Object Store v2 SKU を購入していないアカウントでアプリケーションがレート制限を超えると、それ以降しばらくの間、要求は処理されず、429 HTTP エラー状況コードが返されます。基本となる 10 TPS のレート制限を超える場合は、MuleSoft アカウントチームまでお問い合わせください。

## [](#object-store-v2-データの保護方法は)Object Store v2 データの保護方法は?

Object Store v2 は、Transport Layer Security (TLS) 1.2 を使用して安全な転送を実現し、非推奨の TLS バージョン 1.0 および 1.1 をサポートしません。 保管時のデータは、FIPS 140-2 準拠の暗号化標準を使用して保存されます。 より高いレベルのセキュリティが必要な場合、機密データは暗号化してからオブジェクトストアに書き出すことをお勧めします。

## [](#object-store-ではデータはキャッシュされますかそれとも読み書きのたびに-io-が実行されますか)Object Store ではデータはキャッシュされますか、それとも読み書きのたびに I/O が実行されますか?

Object Store v2 では読み書きのたびに I/O が実行されます。Object Store v2 では、API コールは、Runtime Manager アプリケーションと同じデータセンターに限定されます。

## [](#use-object-store-v2-object-store-v2-を使用-オプションを無効にした後で再度有効にするとどうなりますか)**\[Use Object Store v2 (Object Store v2 を使用)\]**​ オプションを無効にした後で再度有効にするとどうなりますか?

デフォルトで、CloudHub アプリケーションのデプロイ時に ​**\[Use Object Store v2 (Object Store v2 を使用)\]**​ オプションが有効になります。Runtime Manager でこのオプションを無効にした後で再び有効にした場合、元のキー - 値ペアの TTL が期限切れになるまでそのキー - 値ペアが保持されます。

## [](#関連情報)関連情報

- [Anypoint Exchange Object Store v2 API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2/)
- [Anypoint Exchange Object Store v2 Stats API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/object-store-v2-stats/)
- [カスタム存続期間を設定する](https://docs.mulesoft.com/jp/object-store/osv2-guide#configure-a-custom-time-to-live-period)
- [オブジェクトストアパーティションを作成する](https://docs.mulesoft.com/jp/object-store/osv2-guide#create-object-store-partitions)
- [Object Store Connector - Mule 4](https://docs.mulesoft.com/object-store-connector/latest/)
- [Object Store Connector - Mule 3](#3.9@mule-runtime::object-store-connector.adoc)
- [The Different Types of Object Stores Explained (さまざまな種類のオブジェクトストアの説明)](https://help.mulesoft.com/s/article/The-Different-Types-of-Object-Stores-Explained)