---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 35d3526345977bceebb4dbf3b8a3199593be92118f0240459f5a9486f275fddd
title: APIkit for AsyncAPI モジュールリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-asyncapi-module-reference.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-asyncapi-module-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c6f53bff65cb5a42be9416a7ba2adf42981408f519a585712413a60993eb018d
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
# APIkit for AsyncAPI モジュールリファレンス

コラボレーション、アプリケーションの構築、コードベースの管理を行うには、APIkit for AsyncAPI の連動関係、名前空間、スキーマ情報に関する基礎を学びます。

## [](#連動関係)連動関係

<dependency>
  <groupId>org.mule.modules</groupId>
  <artifactId>mule-asynckit-module</artifactId>
  <version>LATEST\_VERSION</version> **(1)**
  <classifier>mule-plugin</classifier>
</dependency>

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>LATEST_VERSION</strong>​ を入手するには、<a href="https://docs.mulesoft.com/jp/apikit/latest/apikit-release-notes" class="xref page">APIkit Release Notes</a>を確認してください。</td></tr></tbody></table>

## [](#名前空間とスキーマ)名前空間とスキーマ

xmlns:apikit-asyncapi="http://www.mulesoft.org/schema/mule/apikit-asyncapi"
xsi:schemaLocation="http://www.mulesoft.org/schema/mule/apikit-asyncapi http://www.mulesoft.org/schema/mule/apikit-asyncapi/current/mule-apikit-asyncapi.xsd">

## [](#設定)設定

### [](#Config)設定

デフォルト設定

#### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この設定の名前。コネクタはこの名前の設定を参照します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Api Definition (API 定義)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">API 定義。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Disable Content Validation (コンテンツ検証を無効化)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ペイロードコンテンツ検証を無効にします。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka Config (Kafka 設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#KafkaConfig">Kafka 設定</a>​ の配列</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka サーバー設定のリスト。アプリケーションを作成するためにスキャフォールディングされる仕様にリストされている Kafka サーバーごとに 1 つ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ Configs (Anypoint MQ 設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#AnypointMqConfig">Anypoint MQ 設定</a>​ の配列</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">AMQ 設定のリスト。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace Configs (Solace 設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#SolaceConfig">Solace 設定</a>​ の配列</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace 設定のリスト。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Pub/Sub Configs (Salesforce Pub/Sub 設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#SalesforcePubSubConfig">Salesforce Pub/Sub Connector 設定</a>​ の配列</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">SalesforcePubSub 設定のリスト。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">他のコンポーネント内のこの要素を参照するために使用するこの要素の識別子。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

### [](#サポートされるメッセージブローカー)サポートされるメッセージブローカー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">メッセージブローカー</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">サポートされるプロトコル</th>
<th class="tableblock halign-left valign-middle">設定の詳細</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ による非同期メッセージングをサポートします。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">anypointmq</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ 設定は、AsyncAPI 仕様のサーバーオブジェクトで指定されます。​<strong>Message Listener</strong>​ と ​<strong>Subscribe</strong>​ 操作をサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Apache Kafka による非同期メッセージングをサポートします。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">kafka、kafka-secure</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka 設定は、AsyncAPI 仕様のサーバーオブジェクトで指定されます。​<strong>Message Listener</strong>​ と ​<strong>Subscribe</strong>​ 操作をサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Platform イベント</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Pub/Sub 用 Anypoint Connector (Salesforce Pub/Sub Connector) を使用して、非同期 API 仕様を実装できます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">salesforcepubsub*</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">プロパティファイルで接続の詳細を確認できます。​<strong>Message Listener</strong>​ と ​<strong>Subscribe</strong>​ 操作、および ​<strong>Message Listener</strong>​ と ​<strong>Publish</strong>​ 操作をサポートします。</p>
<p class="tableblock"><strong>Message Listener</strong>​ 操作では、AsyncAPI 仕様 ​<code>defaultContentType</code>​ は application/JSON である必要があります。</p>
<p class="tableblock"><strong>Publish</strong>​ 操作では、ペイロードは JSON である必要があります。APIkit for AsyncAPI モジュールは、JSON ペイロードをオブジェクトの配列型に変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace PUB/SUB+</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace PubSub+ Connector を使用して非同期 API 仕様の実装をサポートします。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">solace</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">プロパティファイルで接続の詳細を確認できます。​<strong>Message Listener</strong>​ および ​<strong>Publish</strong>​ 操作をサポートします。</p></td>
</tr>
</tbody>
</table>

\*​ Salesforce Pub/Sub Connector 1.0.15 以降では、Anypoint Connector を使用する必要があります。

#### [](#関連操作)関連操作

- [Publish](#Publish)​

#### [](#関連付けられたソース)関連付けられたソース

- [Message Listener](#MessageListener)​

## [](#メッセージの検証)メッセージの検証

明示的に制限されていない限り、JSON スキーマ検証では項目の省略と追加が許可されます。次の表のスキーマに対してメッセージの検証を確認します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">スキーマ定義</th>
<th class="tableblock halign-left valign-top">メッセージ</th>
<th class="tableblock halign-left valign-top">有効</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string }</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string }</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{C, D}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{C, D}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B]</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B, C}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B, C}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

- `required`​ 項目は、JSON オブジェクトで必須の項目のリストを指定します。
- `additionalProperties`​ 項目は、JSON オブジェクトに追加プロパティを含めることができるかどうかを指定します。

スキーマでは、API 仕様で ​`required`​ と ​`additionalProperties`​ を指定する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">項目値は、検証の一環としてスキーマで指定された型に対してチェックされます。</td></tr></tbody></table>

仕様で操作に複数のメッセージスキーマが関連付けられている場合、検証は次の原則に従います。

- メッセージはすべてのスキーマに対して検証される。
- 少なくとも 1 つのスキーマに準拠している場合、メッセージは有効であるとみなされる。
- メッセージが少なくとも 1 つのスキーマに準拠していない場合、そのメッセージは無効とみなされる。

### [](#例)例

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">スキーマ定義</th>
<th class="tableblock halign-left valign-top">メッセージ</th>
<th class="tableblock halign-left valign-top">有効</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code>​ { C: integer, D: string } required [C, D] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code>​ { C: integer, D: string } required [C, D] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{B, C}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code>​ { C: integer, D: string } required [C, D] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{A, B, C}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">{ A: integer, B: string } required [A, B] ​<code>additionalProperties</code>​ = ​<code>false</code>​ { C: integer, D: string } required [C, D] ​<code>additionalProperties</code>​ = ​<code>false</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">{C, D}</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

## [](#操作)操作

## [](#Publish)Publish

`<apikit-asyncapi:publish>`

### [](#パラメーター-2)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Content (コンテンツ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">処理するバイナリコンテンツ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Disable Content Validation (コンテンツ検証を無効化)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">コンテンツの検証が無効になっているかどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Config Ref (設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ConfigurationProvider</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">このコンポーネントを実行するために使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力が配置される変数の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作の出力に対して評価される式。その式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">#[payload]</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">エラーのマッピング</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#ErrorMapping">エラーのマッピング</a>​ の配列</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">エラーのマッピングのセット。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#出力)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="#PublishResponse">パブリッシュ応答</a></p></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合)次の設定の場合

- [設定](#Config)​

### [](#スロー)スロー

- APIKIT-ASYNCAPI:INTERNAL\_SERVER\_ERROR
- APIKIT-ASYNCAPI:PUBLISHING\_ERROR
- APIKIT-ASYNCAPI:VALIDATION\_ERROR

## [](#ソース)ソース

## [](#MessageListener)Message Listener

`<apikit-asyncapi:message-listener>`

### [](#パラメーター-3)パラメーター

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">名前</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Disable Content Validation (コンテンツ検証を無効化)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ペイロードコンテンツの検証を無効にします。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">サーバー</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Array of String (文字列の配列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">リスンするサーバーのリスト。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">出力 MIME タイプ</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この操作で生成されるペイロードの MIME タイプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Output Encoding (出力エンコード)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">この操作で生成されるペイロードのエンコード。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Primary Node Only (プライマリノードのみ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">クラスターでの実行時、このソースをプライマリノード上でのみ実行する必要があるかどうかを指定します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Config Ref (設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ConfigurationProvider</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">このコンポーネントを実行するために使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Streaming Strategy (ストリーミング戦略)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream (反復可能なメモリ内ストリーム)</a>​</p>
</li>
<li>
<p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream (反復可能なファイルストアストリーム)</a>​</p>
</li>
<li>
<p>non-repeatable-stream</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">繰り返し可能なストリームを指定および設定します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Redelivery Policy (再配信ポリシー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#RedeliveryPolicy">Redelivery Policy (再配信ポリシー)</a></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">同じメッセージの再配信を処理するためのポリシー。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#出力-2)出力

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意の種別</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Attributes Type (属性型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#KafkaMessageAttributes">Kafka Message Attributes (Kafka メッセージ属性)</a>​</p>
</li>
<li>
<p><a href="#AnypointMqMessageAttributes">Anypoint MQ メッセージの属性</a>​</p>
</li>
<li>
<p><a href="#SolaceMessageAttributes">Solace メッセージ属性</a>​</p>
</li>
<li>
<p><a href="#SalesforcePubSubAttributes">Salesforce Pub/Sub 属性</a></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-2)次の設定の場合

- [設定](#Config)​

## [](#型)型

### [](#KafkaConfig)Kafka 設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Key (サーバーキー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">AsyncAPI 設定内のサーバー設定の識別子。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Producer Config Ref (プロデューサー設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka プロデューサー設定への参照。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Consumer Config Ref (コンシューマー設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka コンシューマー設定への参照。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サーバーキーは、サーバー設定を一意に識別するために必要です。プロデューサーおよびコンシューマー設定の参照は省略可能であり、Kafka 実装の特定のセットアップと要件によって異なります。</td></tr></tbody></table>

### [](#AnypointMqConfig)Anypoint MQ 設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Key (サーバーキー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">AsyncAPI のサーバー設定の識別子。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Config Ref (設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ 設定の詳細への参照。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サーバーキーは、サーバー設定を一意に識別するために必要です。設定参照は省略可能であり、設定の詳細を指定するために使用されます。</td></tr></tbody></table>

### [](#SolaceConfig)Solace 設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Key (サーバーキー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">AsyncAPI 仕様で設定されたサーバーキー。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Config Ref (設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace 接続の設定名への参照。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サーバーキーは、サーバー設定を一意に識別するために必要です。設定参照は省略可能であり、設定の詳細を指定するために使用されます。</td></tr></tbody></table>

### [](#solace-pubsub-connector-の制限)Solace PubSub+ Connector の制限

APIkit for AsyncAPI の Solace PubSub+ Connector には次の制限があります。

- Solace PubSub+ Connector は、​**message listener**​ および ​**publish**​ 操作の ​`destinations`​ の ​`queue`​ および ​`topic`​ をサポートします。ただし、APIkit for AsyncAPI 実装では、​`destination`​ の値として ​`queue`​ の使用のみがサポートされています。
- 同じ型の演算子のみを同じ ​`destination`​ の ​`queue`​ にマップする必要があります。

### [](#SalesforcePubSubConfig)Salesforce Pub/Sub Connector 設定

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Key (サーバーキー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">AsyncAPI 仕様で設定されたサーバーキー。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Config Ref (設定参照)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Pub/Sub Connector 設定の名前への参照。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">サーバーキーは、サーバー設定を一意に識別するために必要です。設定参照は省略可能であり、設定の詳細を指定するために使用されます。</td></tr></tbody></table>

### [](#RepeatableInMemoryStream)Repeatable In Memory Stream (反復可能なメモリ内ストリーム)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Initial Buffer Size (初期バッファサイズ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ストリームをコンシュームし、ランダムアクセスを提供するために割り当てられたメモリ量。ストリームにバッファ容量より大きいデータが含まれる場合、バッファは ​<code>bufferSizeIncrement</code>​ 属性に従って上限の ​<code>maxInMemorySize</code>​ まで拡張されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Buffer Size Increment (バッファサイズ増分)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">バッファサイズが初期サイズを超えた場合に、どれだけ拡張するか。値を 0 またはそれ以下に設定すると、バッファは拡張されません。バッファが満杯になると ​<code>STREAM_MAXIMUM_SIZE_EXCEEDED</code>​ エラーが返されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Max Buffer Size (最大バッファサイズ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用されるメモリの最大量。これを超えると、​<code>STREAM_MAXIMUM_SIZE_EXCEEDED</code>​ エラーが発生します。0 以下の値は無制限を意味します。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BYTE (バイト)</p>
</li>
<li>
<p>KB</p>
</li>
<li>
<p>MB</p>
</li>
<li>
<p>GB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">これらの属性は、この単位で表されます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#RepeatableFileStoreStream)Repeatable File Store Stream (反復可能なファイルストアストリーム)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">In Memory Size (メモリ内サイズ)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">データをメモリ内に保持するためにストリームで使用する最大メモリを定義します。このサイズを超えると、ストリームはコンテンツをディスクにバッファします。</p></td>
<td class="tableblock halign-left valign-middle"></td>
<td class="tableblock halign-left valign-middle"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>BYTE (バイト)</p>
</li>
<li>
<p>KB</p>
</li>
<li>
<p>MB</p>
</li>
<li>
<p>GB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>maxInMemorySiz</code>​ を表す単位。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#RedeliveryPolicy)Redelivery Policy (再配信ポリシー)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Max Redelivery Count (最大再配信数)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">正常に処理されずにプロセス失敗メッセージがトリガーされるまでにメッセージを再配信できる最大回数。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Message Digest Algorithm (メッセージダイジェストアルゴリズム)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">安全なハッシュアルゴリズム。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">SHA-256</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Message Identifier (メッセージ識別子)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier (再配信ポリシーメッセージ識別子)</a></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージを識別するために使用される戦略。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object Store (オブジェクトストア)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">ObjectStore</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">各メッセージの再配信カウンターが保存されるオブジェクトストア。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#RedeliveryPolicyMessageIdentifier)Redelivery Policy Message Identifier (再配信ポリシーメッセージ識別子)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Use Secure Hash (セキュアハッシュを使用)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">再配信されたメッセージの識別にセキュアハッシュアルゴリズムを使用するかどうか。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Id Expression (ID 式)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがいつ再配信されたのかを判断するために使用する式。このプロパティは、​<code>useSecureHash</code>​ が ​<code>false</code>​ の場合に設定できます。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#PublishResponse)パブリッシュ応答

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Response Data (応答データ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">要求に応答してサーバーが返すデータ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#ErrorMapping)エラーのマッピング

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Source (ソース)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ANY</p>
</li>
<li>
<p>REDELIVERY_EXHAUSTED​</p>
</li>
<li>
<p>TRANSFORMATION</p>
</li>
<li>
<p>EXPRESSION</p>
</li>
<li>
<p>SECURITY</p>
</li>
<li>
<p>CLIENT_SECURITY​</p>
</li>
<li>
<p>SERVER_SECURITY​</p>
</li>
<li>
<p>ROUTING</p>
</li>
<li>
<p>CONNECTIVITY</p>
</li>
<li>
<p>RETRY_EXHAUSTED​</p>
</li>
<li>
<p>TIMEOUT</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">操作中に発生したエラーの種類。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Target (対象)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">エラーに対処する必要がある特定のコンポーネントまたはモジュール。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

### [](#KafkaMessageAttributes)Kafka Message Attributes (Kafka メッセージ属性)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがパブリッシュまたはコンシュームされる Kafka チャネル (トピック) の名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Parameters (チャネルパラメーター)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">チャネルに固有の追加パラメーターまたは設定。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Creation Timestamp (作成時のタイムスタンプ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが作成されたときのタイムスタンプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Headers (ヘッダー)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージに関連付けられたメタデータ (通常はキー-値ペア)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Key (キー)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">このキーにより、メッセージが送信される Kafka トピック内のパーティションが決まります。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Leader Epoch (リーダーエポック)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが送信された時点のリーダーブローカーのエポック。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Log Append Timestamp (ログに追加されるタイムスタンプ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがログに追加されたときのタイムスタンプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Offset (オフセット)</p></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka トピックパーティション内のメッセージオフセット。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Partition (パーティション)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが保存される Kafka トピック内のパーティション。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Protocol (プロトコル)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Kafka サーバーが使用するプロトコル。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージを処理する Kafka サーバーの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

### [](#AnypointMqMessageAttributes)Anypoint MQ メッセージの属性

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Ack Token (Ack トークン)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの受信を確認するために使用されるトークン。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがパブリッシュまたはコンシュームされる Anypoint MQ チャネルの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Parameters (チャネルパラメーター)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">チャネルに固有の追加パラメーターまたは設定。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Content-Type (コンテンツタイプ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージコンテンツの MIME タイプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Delivery Count (配信数)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが配信された回数。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Headers (ヘッダー)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージに関連付けられたメタデータ (通常はキー-値ペア)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Message Id (メッセージ ID)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの一意の識別子。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Properties (プロパティ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージに関連付けられたカスタムプロパティ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Protocol (プロトコル)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Anypoint MQ サーバーが使用するプロトコル。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージを処理する Anypoint MQ サーバーの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
</tbody>
</table>

### [](#SolaceMessageAttributes)Solace メッセージ属性

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">DMQ Eligible (DMQ 対象)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがデッドメッセージキューの対象かどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがパブリッシュまたはコンシュームされる Solace チャネルの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Parameters (チャネルパラメーター)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace チャネルに固有の追加パラメーターまたは設定。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Content-Type (コンテンツタイプ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージコンテンツの MIME タイプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Delivery Mode (配信モード)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの配信モード。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Discard Indication (破棄の表示)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが破棄されたかどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Eliding Eligible (省略対象)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが省略の対象かどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">エンドポイント種別</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">使用するエンドポイントの種別。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Message Reference Id (メッセージ参照 ID)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの参照識別子。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Priority (優先度)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの優先度。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Protocol (プロトコル)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Solace サーバーが使用するプロトコル。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Receive Timestamp (受信タイムスタンプ)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">DateTime</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが受信されたときのタイムスタンプ。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Redelivered (再配信済み)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが再配信されたかどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Reply (返信)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージの返信が要求されているかどうかを示します。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock"><code>False</code></p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージを処理する Solace サーバーの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Time To Live (存続期間)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージが有効な残り時間 (ミリ秒)。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

### [](#SalesforcePubSubAttributes)Salesforce Pub/Sub 属性

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">項目</th>
<th class="tableblock halign-left valign-middle">型</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">デフォルト値</th>
<th class="tableblock halign-left valign-middle">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Name (チャネル名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージがパブリッシュまたはコンシュームされる Salesforce Pub/Sub チャネルの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Channel Parameters (チャネルパラメーター)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Pub/Sub チャネルに固有の追加パラメーターまたは設定。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Protocol (プロトコル)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Salesforce Pub/Sub サーバーが使用するプロトコル。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Server Name (サーバー名)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">メッセージを処理する Salesforce Pub/Sub サーバーの名前。</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-middle"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>