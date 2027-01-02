---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1a98089a899347aef0d828feadda44d82192d44a45584a160c80ae0462cd8074
title: EDIFACT EDI Connector 2.10
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.10/index.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.10/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dabd4bc8dadec34551f6b5c3c9bbecd182d44c724f00b7ccc9fd2badf5f78a4d
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.10"
latest: true
---
# EDIFACT EDI Connector 2.10

EDIFACT EDI 用 Anypoint Connector (EDIFACT Connector) を使用すると、リストとマップを使用して、DataWeave 互換の表現との間で EDIFACT メッセージを変換できます。

提供されているすべての標準メッセージのスキーマ定義については、​[サポート対象の EDIFACT バージョン](https://docs.mulesoft.com/jp/edifact-edi-connector/2.10/edifact-edi-versions)​で確認できます。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio (Studio) を使用した Mule アプリケーションの作成

EDIFACT EDI Connector を使用するには、以下が必要です。

- Anypoint B2B 用の MuleSoft ライセンス
- Anypoint Studio 7.0 以降

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">EDIFACT Connector は最大 15 MB のサイズのファイルをサポートし、メモリ要件は約 40 対 1 です。 たとえば、1 MB のファイルは処理するために最大 40 MB のメモリが必要であるため、このメモリ要件を、大きな X12 ファイルの TPS (1 秒あたりのトランザクション数) のニーズと組み合わせて考慮することが重要です。 これは正確な数値ではありません。この値は、マッピング命令の複雑さによって異なります。</td></tr></tbody></table>

### [](#edi-スキーマ言語について)EDI スキーマ言語について

EDIFACT EDI Connector では、EDI スキーマ言語 (ESL) と呼ばれる YAML 形式を使用して EDI スキーマを表します。基本 ESL では、次の観点で EDI メッセージの構造が定義されます。

- EDIFACT 用語としての構造 (メッセージと呼ばれる)
- グループ、セグメント、複合、要素

_オーバーレイスキーマ_​を定義することで、ユーザーのデータに合わせて EDIFACT スキーマ定義をカスタマイズできます。​_オーバーレイスキーマ_​は ESL の 1 つの種別であり、これを使用して、ユーザー固有の規定でベーススキーマ (EDIFACT D.98B ORDERS スキーマなど) を変更できます。標準で定義されている構造を使用する場合、​_オーバーレイスキーマ_​は不要ですが、ほとんどの EDI エクスチェンジの実装規定でベース定義が変更されています。

また、独自のスキーマを定義したり、ベース EDIFACT スキーマ定義をコピーしてデータに合わせて編集したりできます (​[「EDI スキーマ言語リファレンス」](https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-schema-language-reference)​を参照)。

## [](#スキーマの場所)スキーマの場所

このコネクタを使用するには、プロジェクトのスキーマの場所を把握しておく必要があります。ベース EDIFACT スキーマを使用して、何もカスタマイズしていない場合、スキーマの場所は ​`/edifact/{version}/{message}.esl`​ 規定に従います。 たとえば、D.98B バージョンの ORDERS メッセージを使用している場合、スキーマの場所は ​`/edifact/d98b/ORDERS.esl`​ になります。

1 つ以上のカスタムスキーマを使用している場合、それらを ​`src/main/resources`​ ディレクトリに配置し、このディレクトリを基準とする相対的な場所を参照します。 たとえば、ORDERS スキーマ (オーバーレイまたはフル) を ​`src/main/resources/mypartner/ORDERS.esl`​ に配置した場合、スキーマの場所は ​`/mypartner/ORDERS.esl`​ になります。

## [](#edifact-connector-メッセージ構造の階層)EDIFACT Connector メッセージ構造の階層

このコネクタを使用して、正規の EDI メッセージ構造との間で EDIFACT ドキュメントの読み書きを行います。この構造は、Java マップおよびリストオブジェクトの階層です。DataWeave またはコードを使用してこれらを操作します。トランザクションごとに、スキーマで定義される独自の構造があります。

メッセージには以下のキーが含まれます。一部のキーは、示されているように Read 操作または Write 操作のどちらかに適用されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー名</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delimiters</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内で使用する省略可能な区切り文字セット。Read 操作で使用する場合、区切り文字は、Read 操作で処理された最新のインターチェンジに基づきます。Write 操作で使用する場合、区切り文字はモジュール設定の値を上書きします。区切り文字の文字列内の文字は、文字列内の位置に基づいて、データ要素の区切り文字、コンポーネント要素の区切り文字、反復の区切り文字、セグメントの終端文字、リリース文字の順に解釈されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Errors (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力全体または有効なトランザクションセットのないインターチェンジに関連付けられているエラーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FunctionalAcksGenerated (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read 操作中にモジュールによって生成された ​<code>CONTRL</code>​ 肯定応答のリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FunctionalAcksToSend (書き込みのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Write 操作中にモジュールによって送信された ​<code>CONTRL</code>​ 肯定応答のリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange (書き込みのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジの Write 操作中にデフォルトとして使用する UNB インターチェンジヘッダーセグメントの値のマップ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Messages</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read 操作中にモジュールにより読み取られるメッセージまたは Write 操作中にモジュールにより送信されるメッセージの階層。この最上位キーの値は、キーとしての標準バージョンへのマップで、​<code>D96A</code>​ の形式で表されます。たとえば、バージョン ​<code>D96.A ORDERS</code>​ および ​<code>CUSRES</code>​ メッセージを使用している場合、Messages には 1 つのキー ​<code>D96A</code>​ を持つマップが含まれます。このキーの値は、2 つのキー (​<code>ORDERS</code>​ と ​<code>CUSRES</code>​) を備えた別のマップとなります。この各キーに、処理される個々の ORDERS メッセージおよび CUSRES メッセージのリストが含まれます。</p></td>
</tr>
</tbody>
</table>

個々のメッセージには、以下のキーを持つ独自のマップがあります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Detail</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの詳細セクションからのセグメントまたはループのマップ。値は、1 回のみ発生するセグメントまたはループのマップです。複数回発生する値には、マップのリストが使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Errors (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージに関連付けられたエラーのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Heading</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの見出しセクションからのセグメントまたはループのマップ。値は、1 回のみ発生するセグメントまたはループのマップです。マップのリストは複数回発生する値のために存在します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ ID は、含まれているメッセージリストのキーに一致する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNB インターチェンジヘッダーセグメントの値のマップ。Read メッセージの場合、マップは、囲んでいるインターチェンジからの実際のデータになります。これは、インターチェンジ内のすべてのメッセージからリンクされた 1 つのマップです。Write メッセージの場合、マップ値により、囲んでいるインターチェンジが作成されます。たとえば、実際のマップが同じかどうかに関係なく、同じインターチェンジ値を持つメッセージを 1 つのインターチェンジに集めます。このマップの値がない場合、デフォルトは、メッセージレベルのインターチェンジマップから取得された値になります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Group (グループ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UNG グループヘッダーセグメント値が含まれるマップ。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>読み取りメッセージでは、このマップは囲んでいるグループからデータで構成されます。このマップは、グループ内のすべてのトランザクションセットからリンクされた単一マップです。</p>
</li>
<li>
<p>書き込みメッセージでは、マップ値によって囲んでいるグループが作成されます。このマップに値がない場合、デフォルトではメッセージレベルのグループマップから取得された値で構成されます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MessageHeader</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNH メッセージヘッダーセグメントの値のマップ。これにより、Read 操作の実際のヘッダーデータが提供され、Write 操作の設定の上書きを提供できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Summary (概要)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの概要セクションからのセグメントまたはループのマップ。値は、1 回のみ発生するセグメントまたはループのマップです。複数回発生する値には、マップのリストが使用されます。</p></td>
</tr>
</tbody>
</table>

生成された CONTRL 機能肯定応答メッセージは、インターチェンジ情報の処理で受信したメッセージとは異なります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー名</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信処理で生成された機能肯定応答の場合、このマップは、送信者と受信者の ID コンポーネント (UNB2.1/UNB2.2 および UNB2.1/UNB3.2) を持つ、含まれているインターチェンジのデータのコピーになります。Write メッセージの場合、これらの値は、囲んでいるインターチェンジを作成するために使用されます。たとえば、実際のマップが同じかどうかに関係なく、同じインターチェンジ値を持つメッセージを 1 つのインターチェンジに集めます。このマップの値がない場合、デフォルトは、メッセージレベルのインターチェンジマップから取得された値になります。</p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/edifact-edi-connector/2.10/edifact-edi-connector-studio)​ で独自のアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)