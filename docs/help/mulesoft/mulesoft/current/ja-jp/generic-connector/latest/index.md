---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 957b30e0222e773872a8c8871b800b8211a370ef893d5eb50d606e1729f08677
title: Generic Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/generic-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/generic-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b78fa5fe6740f9837b6eb6da173001dfded21a26b41f8eb35c5c7b20f287ac19
description: MuleSoft Documentation Site
products:
  - Generic Connector
release: 0.3.9
latest: true
---
# Generic Connector

Generic Connector は、プロトコルをエンドポイントのアドレスにコード化できる幅広い設定オプションを提供します。

Mule では、エンドポイントとして設定できる多数のプロトコルがサポートされています。Mule に含まれている多くのプロトコル (ただしすべてではない) は、パレットのコネクタカテゴリのプロセッサーとして使用可能なエンドポイントベースのコネクタとしてすでに設定されています。これには ​**FTP**​、​**HTTP**​、​**Ajax**​ などが含まれます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Generic Connector を使用して、これらのエンドポイントまたは追加エンドポイントを指定することもできます。これを行うには、(​<code>ftp://foo</code>​、​<code>vm://foo</code>​、​<code>https://foo</code>​ などの) アドレス内のプロトコル指定を含む完全なアドレスを ​<strong>[Address (アドレス)]</strong>​ 項目に入力します。</td></tr></tbody></table>

## [](#このコネクタのインストール方法)このコネクタのインストール方法

1. Anypoint Studio で、Studio タスクバーの Exchange アイコンをクリックします。
2. Anypoint Exchange で \[Login (ログイン)\] をクリックします。
3. コネクタを検索して \[Install (インストール)\] をクリックします。
4. 画面の指示に従ってコネクタをインストールします。

Studio の更新がある場合、右下隅にメッセージが表示されます。メッセージをクリックすると、更新をインストールできます。

## [](#generic-connector-の設定)Generic Connector の設定

通常のプロパティウィンドウタブを自由に使用できます。コネクタを使用してインバウンドエンドポイントにアクセスするかアウトバウンドエンドポイントにアクセスするかに関係なく、これらのウィンドウまたはアプリケーションの設定 XML を介して目的の設定を定義します。詳細は、​[「エンドポイント設定リファレンス」](#3.9@mule-runtime::endpoint-configuration-reference.adoc)​を参照してください。

### [](#general-一般-タブ)\[General (一般)\] タブ

エンドポイントの​**アドレス**​を使用するか、Mule アプリケーションがコネクタを判断するために使用できる作成済みの​**コネクタ設定**​グローバル要素を​_参照_​することで、少なくとも Generic Connector のエンドポイントを定義します。

- 処理済みのメッセージの ​**\[Encoding (エンコード)\]**​
- アプリケーションの応答の生成についてサーバーに指示するための ​**\[MIME Type (MIME タイプ)\]**​
- 使用するトランスポート (または使用しない場合は ​**\[Disable Transport Transformer (トランスポートトランスフォーマーを無効化)\]**​)
- エクスチェンジパターン: **\[one-way (一方向)\]**​ または ​**\[request-response (要求-応答)\]**​。

![汎用コネクタの一般プロパティ](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-general-tab.png)

### [](#advanced-詳細-タブ)\[Advanced (詳細)\] タブ

一方向と要求-応答のどちらの Generic Connector の場合でも、​**\[Advanced (詳細)\]**​ タブからエンドポイントに追加プロパティを設定します。ここで、エンドポイントアドレスを修正し、コネクタを目的の用途に合わせて調整できます。デフォルトでビジネスイベントを追跡するには、対応するチェックボックスを選択します (下記参照)。

![汎用コネクタの詳細プロパティ](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-advanced-tab.png)

### [](#reconnection-再接続-タブ)\[Reconnection (再接続)\] タブ

デフォルトでは、再接続戦略は実装されていませんが、設定された頻度 (​**\[Standard Reconnection (標準再接続)\]**​) または ​**\[Custom Reconnection (カスタム再接続)\]**​ で再接続を設定できます。

![汎用コネクタの再接続プロパティ](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-reconnection-tab.png)

### [](#transformers-トランスフォーマー-タブ)\[Transformers (トランスフォーマー)\] タブ

設定済みのエンドポイントから Generic Connector 内に​[トランスフォーマーをネスト](#3.9@mule-runtime::endpoint-configuration-reference.adoc#transformers)​します。

![汎用コネクタの一般トランスフォーマープロパティ](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-transformers-tab.png)

## [](#inbound-endpoint-インバウンドエンドポイント)Inbound Endpoint (インバウンドエンドポイント)

![インバウンドコネクタ](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-inbound.png)

Figure 1. Anypoint Studio の視覚化

デフォルトのインバウンドエンドポイント XML

​`<inbound-endpoint address="" doc:name="Generic"/>`​

インバウンドエンドポイントは、関連付けられたトランスポートを介してメッセージを受信します。グローバルエンドポイントと同様に、各トランスポートは独自のインバウンドエンドポイント要素を実装します。

### [](#inbound-endpoint-の属性)<inbound-endpoint…​> の属性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">name (名前) (スペースなし)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">戦略のエンドポイントを識別します。インバウンドエンドポイントまたはアウトバウンドエンドポイントに「name」属性を設定する必要はなく、グローバルエンドポイントにのみ設定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントを作成するためのテンプレートとして使用されるグローバルエンドポイントへの参照。テンプレートではアドレス (プロトコル、パス、ホストなど) を修正し、さまざまなプロパティの初期値を指定できますが、(アドレスが変更されない限り) ローカルでさらに多くのプロパティを定義することもできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントの汎用アドレス。この属性を使用する場合、プロトコルを URI の一部として指定する必要があります。または、ほとんどのトランスポートにはアドレス (パス、ホストなど) を指定するための独自の属性が用意されています。address 属性を「ref」またはトランスポートが提供する代替属性と組み合わせることはできません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTimeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">integer (整数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">同期エンドポイントコールを行う場合の応答のタイムアウト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">encoding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージで使用する文字列エンコード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">connector-ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントに関連付けられているコネクタの名前。このトランスポートに複数のコネクタが定義されている場合、これを指定する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントに配信される前にメッセージに (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTransformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートを介して返される前に同期応答に (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">disableTransportTransformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントのトランスポートに対応するデフォルトのインバウンド/アウトバウンド/応答トランスフォーマーは使用しないでください (存在する場合)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mime type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME タイプ (text/plain または application/json など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange-pattern</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">enumeration (列挙)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#inbound-endpoint-の子要素)<inbound-endpoint…​> の子要素

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">基数</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-reconnection-strategy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再接続戦略要素のプレースホルダー。再接続戦略は、Mule が接続の失敗を処理する方法を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-multi-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マルチトランザクション要素のプレースホルダー。マルチトランザクションでは、JMS や JDBC などの異なるトランスポートにわたる一連の操作をグループ化できますが、XA のオーバーヘッドはありません。トレードオフは、XA の信頼性が保証されないことで、サービスが重複を処理できる必要があります。これは 1.5 PC の概念と非常に似ています。EE のみの機能。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">response</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-redelivery-policy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再配信ポリシーのプレースホルダー。再配信ポリシーは、同じメッセージが繰り返し再配信されるときに実行するアクションを決定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクション要素のプレースホルダー。トランザクションでは、一連の操作をグループ化できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスフォーマー要素のプレースホルダー。トランスフォーマーはメッセージペイロードを変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">処理されるメッセージを制御する検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-security-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">システムへのアクセスを制御するセキュリティ検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-intercepting-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">捕捉ルーター要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-observer-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを監視し、ロギングなどに使用するためにメッセージの変更を行うことはないメッセージプロセッサーのプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の場所で定義されたメッセージプロセッサーへの参照。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">custom-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-mixed-content-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージプロセッサー要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">property</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティを設定します。これは、コンポーネント、サービスなどに設定できる名前と値のペアであり、システムを設定する一般的な方法を提供します。通常、ほぼすべての機能は専用の要素を介して公開されるため、このような汎用プロパティを使用する必要はありません。ただし、あいまいなオプションや見落とされがちなオプションを設定したり、汎用エンドポイント要素からのトランスポートを設定したりする場合に役立つ可能性があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">properties</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティのマップ。</p></td>
</tr>
</tbody>
</table>

## [](#アウトバウンドエンドポイント)アウトバウンドエンドポイント

![generic connector outbound](/mulesoft/current/ja-jp/generic-connector/latest/_images/generic-connector-outbound.png)

Figure 2. Anypoint Studio の視覚化

デフォルトのアウトバウンドエンドポイント XML

​`<outbound-endpoint address="" doc:name="Generic"/>`​

アウトバウンドエンドポイントは、関連付けられたトランスポートを介してメッセージを送信します。グローバルエンドポイントと同様に、各トランスポートは独自のアウトバウンドエンドポイント要素を実装します。

### [](#アウトバウンドエンドポイントの属性)アウトバウンドエンドポイントの属性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">name (名前) (スペースなし)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">戦略のエンドポイントを識別します。インバウンドエンドポイントまたはアウトバウンドエンドポイントに「name」属性を設定する必要はなく、グローバルエンドポイントにのみ設定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントを作成するためのテンプレートとして使用されるグローバルエンドポイントへの参照。テンプレートではアドレス (プロトコル、パス、ホストなど) を修正し、さまざまなプロパティの初期値を指定できますが、(アドレスが変更されない限り) ローカルでさらに多くのプロパティを定義することもできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントの汎用アドレス。この属性を使用する場合、プロトコルを URI の一部として指定する必要があります。または、ほとんどのトランスポートにはアドレス (パス、ホストなど) を指定するための独自の属性が用意されています。address 属性を「ref」またはトランスポートが提供する代替属性と組み合わせることはできません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTimeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">integer (整数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">同期エンドポイントコールを行う場合の応答のタイムアウト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">encoding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージで使用する文字列エンコード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">connector-ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントに関連付けられているコネクタの名前。このトランスポートに複数のコネクタが定義されている場合、これを指定する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントに配信される前にメッセージに (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTransformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートを介して返される前に同期応答に (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">disableTransportTransformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントのトランスポートに対応するデフォルトのインバウンド/アウトバウンド/応答トランスフォーマーは使用しないでください (存在する場合)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mime type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME タイプ (text/plain または application/json など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange-pattern</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">enumeration (列挙)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#アウトバウンドエンドポイントの子要素)アウトバウンドエンドポイントの子要素

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">基数</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-reconnection-strategy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再接続戦略要素のプレースホルダー。再接続戦略は、Mule が接続の失敗を処理する方法を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-multi-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マルチトランザクション要素のプレースホルダー。マルチトランザクションでは、JMS や JDBC などの異なるトランスポートにわたる一連の操作をグループ化できますが、XA のオーバーヘッドはありません。トレードオフは、XA の信頼性が保証されないことで、サービスが重複を処理できる必要があります。これは 1.5 PC の概念と非常に似ています。EE のみの機能。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">response</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-redelivery-policy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再配信ポリシーのプレースホルダー。再配信ポリシーは、同じメッセージが繰り返し再配信されるときに実行するアクションを決定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクション要素のプレースホルダー。トランザクションでは、一連の操作をグループ化できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスフォーマー要素のプレースホルダー。トランスフォーマーはメッセージペイロードを変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">処理されるメッセージを制御する検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-security-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">システムへのアクセスを制御するセキュリティ検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-intercepting-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">捕捉ルーター要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-observer-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを監視し、ロギングなどに使用するためにメッセージの変更を行うことはないメッセージプロセッサーのプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の場所で定義されたメッセージプロセッサーへの参照。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">custom-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-mixed-content-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージプロセッサー要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">property</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティを設定します。これは、コンポーネント、サービスなどに設定できる名前と値のペアであり、システムを設定する一般的な方法を提供します。通常、ほぼすべての機能は専用の要素を介して公開されるため、このような汎用プロパティを使用する必要はありません。ただし、あいまいなオプションや見落とされがちなオプションを設定したり、汎用エンドポイント要素からのトランスポートを設定したりする場合に役立つ可能性があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">properties</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティのマップ。</p></td>
</tr>
</tbody>
</table>

## [](#グローバル設定リファレンス)グローバル設定リファレンス

XML のみで、グローバル汎用エンドポイントを定義して、フロー内の特定のエンドポイントから参照することもできます。

## [](#エンドポイント)エンドポイント

グローバルエンドポイント名を参照することで、設定の他の場所にインバウンドエンドポイントまたはアウトバウンドエンドポイントを作成するために使用できるテンプレートとして機能するグローバルエンドポイント。各トランスポートは、よりわかりやすい構文の独自のエンドポイント要素を実装しますが、この汎用要素は正しいアドレス URI を指定することで任意のトランスポートで使用できます。たとえば、「vm://foo」は VM トランスポートエンドポイントを示します。

### [](#endpoint-の属性)<endpoint…​> の属性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">name (名前) (スペースなし)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の要素が参照できるようにエンドポイントを識別します。この名前は MuleClient でも参照できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントを作成するためのテンプレートとして使用されるグローバルエンドポイントへの参照。テンプレートではアドレス (プロトコル、パス、ホストなど) を修正し、さまざまなプロパティの初期値を指定できますが、(アドレスが変更されない限り) ローカルでさらに多くのプロパティを定義することもできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">address</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントの汎用アドレス。この属性を使用する場合、プロトコルを URI の一部として指定する必要があります。または、ほとんどのトランスポートにはアドレス (パス、ホストなど) を指定するための独自の属性が用意されています。address 属性を「ref」またはトランスポートが提供する代替属性と組み合わせることはできません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTimeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">integer (整数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">同期エンドポイントコールを行う場合の応答のタイムアウト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">encoding</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージで使用する文字列エンコード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">connector-ref</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントに関連付けられているコネクタの名前。このトランスポートに複数のコネクタが定義されている場合、これを指定する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">transformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントに配信される前にメッセージに (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">responseTransformer-refs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">list of names (名前のリスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートを介して返される前に同期応答に (順番に) 適用するトランスフォーマーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">disableTransportTransformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">このエンドポイントのトランスポートに対応するデフォルトのインバウンド/アウトバウンド/応答トランスフォーマーは使用しないでください (存在する場合)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mime type</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">string (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIME タイプ (text/plain または application/json など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange-pattern</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">enumeration (列挙)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">no (いいえ)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#endpoint-の子要素)<endpoint…​> の子要素

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">基数</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-reconnection-strategy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再接続戦略要素のプレースホルダー。再接続戦略は、Mule が接続の失敗を処理する方法を定義します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-multi-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マルチトランザクション要素のプレースホルダー。マルチトランザクションでは、JMS や JDBC などの異なるトランスポートにわたる一連の操作をグループ化できますが、XA のオーバーヘッドはありません。トレードオフは、XA の信頼性が保証されないことで、サービスが重複を処理できる必要があります。これは 1.5 PC の概念と非常に似ています。EE のみの機能。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">response</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-redelivery-policy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">再配信ポリシーのプレースホルダー。再配信ポリシーは、同じメッセージが繰り返し再配信されるときに実行するアクションを決定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transaction</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクション要素のプレースホルダー。トランザクションでは、一連の操作をグループ化できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-transformer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスフォーマー要素のプレースホルダー。トランスフォーマーはメッセージペイロードを変換します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">処理されるメッセージを制御する検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-security-filter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">システムへのアクセスを制御するセキュリティ検索条件要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-intercepting-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">捕捉ルーター要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-observer-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージを監視し、ロギングなどに使用するためにメッセージの変更を行うことはないメッセージプロセッサーのプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">他の場所で定義されたメッセージプロセッサーへの参照。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">custom-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">abstract-mixed-content-message-processor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージプロセッサー要素のプレースホルダー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">property</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..*</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティを設定します。これは、コンポーネント、サービスなどに設定できる名前と値のペアであり、システムを設定する一般的な方法を提供します。通常、ほぼすべての機能は専用の要素を介して公開されるため、このような汎用プロパティを使用する必要はありません。ただし、あいまいなオプションや見落とされがちなオプションを設定したり、汎用エンドポイント要素からのトランスポートを設定したりする場合に役立つ可能性があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">properties</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0..1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule プロパティのマップ。</p></td>
</tr>
</tbody>
</table>