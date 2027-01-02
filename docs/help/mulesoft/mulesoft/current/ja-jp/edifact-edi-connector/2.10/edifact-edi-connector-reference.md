---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fc04e8c07833cf9ccf1d0ac4a33d45686ce34f1b971a2d58da1a064cf8fa68f
title: EDIFACT EDI Connector 2.10 リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.10/edifact-edi-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.10/edifact-edi-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c137a6a87332b58407dc79dd173513ddaf45017559214e923dd57ddf2095937
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.10"
latest: true
---
# EDIFACT EDI Connector 2.10 リファレンス

## [](#デフォルト設定)デフォルト設定

### [](#パラメーター)パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この設定の参照に使用される ID。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expiration Policy (有効期限ポリシー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExpirationPolicy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。インスタンスが期限切れとみなされた瞬間にインスタンスが期限切れになるという意味ではありません。必要に応じて、インスタンスがパージされます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule interchange ID (Mule インターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内の Mule アプリケーションの ID (UNB セグメント)。この値は、​<strong>[Mule ID qualifier (Mule ID 修飾子)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNB インターチェンジの受信者 ID がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージパラメーターで上書きされない限り、コネクタにより UNB インターチェンジの送信者 ID として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule ID qualifier (Mule ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内の Mule アプリケーションの ID 修飾子 (UNB セグメント)。この値は、​<strong>[Mule interchange ID (Mule インターチェンジ ID)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNB インターチェンジの受信者 ID コード修飾子がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNB インターチェンジの送信者 ID コード修飾子として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule application sender/recipient ID (Mule アプリケーション送信者/受信者 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内の Mule アプリケーションの ID (UNG セグメント)。この値は、​<strong>[Mule application sender/recipient ID qualifier (Mule アプリケーション送信者/受信者 ID 修飾子)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNG グループの受信者 ID がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージパラメーターで上書きされない限り、コネクタにより UNG グループの送信者 ID として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule application sender/recipient ID qualifier (Mule アプリケーション送信者/受信者 ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内の Mule アプリケーションの ID 修飾子 (UNG セグメント)。この値は、​<strong>[Mule application sender/recipient ID (Mule アプリケーション送信者/受信者 ID)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNG グループの受信者 ID コード修飾子がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNG グループの送信者 ID コード修飾子として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner interchange ID (パートナーインターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内のパートナーの ID (UNB セグメント)。この値は、​<strong>[Partner ID qualifier (パートナー ID 修飾子)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNB インターチェンジの送信者 ID がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNB インターチェンジの受信者 ID コードとして使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner ID qualifier (パートナー ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内のパートナーの ID 修飾子 (UNB セグメント)。この値は、​<strong>[Partner Interchange ID (パートナーインターチェンジ ID)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNB インターチェンジの送信者 ID コード修飾子がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNB インターチェンジの受信者 ID コード修飾子として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner application sender/recipient ID (パートナーアプリケーション送信者/受信者 ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内のパートナーの ID (UNG セグメント)。この値は、​<strong>[Partner application sender/recipient ID qualifier (パートナーアプリケーション送信者/受信者 ID 修飾子)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNG グループの送信者 ID がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNG グループの受信者 ID コードとして使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner application sender/recipient ID qualifier (パートナーアプリケーション送信者/受信者 ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ内のパートナーの ID 修飾子 (UNG セグメント)。この値は、​<strong>[Partner application sender/recipient ID (パートナーアプリケーション送信者/受信者 ID)]</strong>​ 項目の値と組み合わせて使用されます。一方の項目が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
設定されている場合、この値は、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、UNG グループの送信者 ID コード修飾子がこの値と一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り、コネクタにより UNG グループの受信者 ID コード修飾子として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Schema definitions (スキーマ定義)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array of String (文字列の配列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用するモジュールのスキーマファイルのシステムパスまたはクラスパスのリスト。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Substitution character (置換文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">構文レベル ​<code>UNOA</code>​ または ​<code>UNOB</code>​ を使用する場合、文字列値内の無効な文字を置き換えるために使用する置換文字。この置換文字を設定した場合、その使用方法は、個別のパーサーおよびライターフラグによって制御されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Separators usage (区切り文字の使用方法)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>USE_DEFAULTS​</p>
</li>
<li>
<p>USE_SPECIFIED_FOR_WRITES​</p>
</li>
<li>
<p>USE_SPECIFIED_FOR_ALL</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定した区切り文字とリリース文字の使用方法を定義します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>USE_DEFAULTS​</p>
<div class="paragraph">
<p>EDIFACT 構文バージョンの標準で定義されたデフォルトを使用します。</p>
</div>
</li>
<li>
<p>USE_SPECIFIED_FOR_WRITES​</p>
<div class="paragraph">
<p>読み取りでは標準のデフォルト区切り文字を使用し、書き込みでは指定した区切り文字をデフォルトとして使用します。</p>
</div>
</li>
<li>
<p>USE_SPECIFIED_FOR_ALL​</p>
<div class="paragraph">
<p>読み取りと書き込みの両方で、指定した区切り文字をデフォルトとして使用します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">USE_SPECIFIED_FOR_ALL</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator (データ要素区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素のデフォルトの区切り文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">+</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component element separator (コンポーネント要素の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネント要素の区切り文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">:</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator (セグメント終端文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">'</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release character (リリース文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リリース文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">?</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Timezone offset (タイムゾーンオフセット)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジヘッダー (UNB) セグメントの日時要素に適用される UTC からのタイムゾーンオフセット。この項目では、たとえば ​<code>-01:00</code>​、​`0100`​、​`-0130`​ など、ISO 8601 (UTC ベース) に準拠している値しか受け入れません。
{sp}
<br>
この項目の値を指定しない場合、インターチェンジヘッダーセグメントの日時が Mule Runtime のローカル時刻に設定されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信値の最小長と最大長を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、値が長すぎるまたは短すぎるメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは値を使用し、メッセージを拒否しません。</p>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが記録され、CONTRL 機能肯定応答で報告されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce value repeats (値の反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信値の反復数制限を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、値の反復が多すぎるまたは少なすぎるメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは値を使用し、メッセージを拒否しません。</p>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>構文レベル UNOA および UNOB を使用する場合、有効な文字を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、構文レベルで許可されない文字が含まれる受信したメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>置換文字が設定されている場合、コネクタではその文字を許可されない文字の代わりに使用します。それ以外の場合、コネクタでは許可されない文字をそのまま使用します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unknown segments (不明なセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージ内の不明なセグメントを許可します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは不明なセグメントを無視し、メッセージを拒否しません。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは不明なセグメントが含まれるメッセージを拒否します。</p>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment order (セグメント順序を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージ内のセグメント順序を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタは順不同なセグメントが含まれるメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは、順不同なセグメントの並び替えが可能な場合、メッセージを拒否しません。</p>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unused segments (未使用のセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージ内で ​<code>Unused</code>​ としてマークされたセグメントを許可します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは未使用のセグメントを無視し、メッセージを拒否しません。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは、スキーマ内で ​<code>Unused</code>​ としてマークされたセグメントが含まれるメッセージを拒否します。</p>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment repeats (セグメントの反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージ内のセグメントの反復数制限を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、セグメントの反復が多すぎるメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタではメッセージを拒否しません。</p>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding override (文字エンコードの上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信メッセージの文字エンコードの上書き。Java 文字エンコード名である必要があります。通常、文字エンコードは UNB ヘッダーセグメント内の構文識別子によって決まりますが、この値が設定されている場合、代わりにこの値がコネクタで使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique interchanges (一意のインターチェンジを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インターチェンジ制御参照が以前に処理されている場合、インターチェンジを拒否します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>以前に処理されたインターチェンジ番号を記録し、同じパートナー (インターチェンジの送信者および受信者 ID により判別) からの重複するインターチェンジ番号を拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>アプリケーションフローで番号を追跡して適切に処理します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique groups (一意のグループが必要)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グループ制御参照が以前に処理されている場合、グループを拒否します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>以前に処理されたグループ番号を記録し、同じパートナー (インターチェンジの送信者および受信者 ID により判別) からの重複するグループ番号を拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>アプリケーションフローで番号を追跡して適切に処理します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique messages (一意のメッセージを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信したメッセージのグローバルで一意のメッセージ参照番号 (UNH.1) を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>同じパートナーおよびアプリケーション (インターチェンジの送信者および受信者 ID により判別) から受信したすべてのインターチェンジでメッセージ参照番号が一意である必要があります。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>メッセージ参照番号は特定のインターチェンジ内で一意である必要があります。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Store time-to-live (保存の存続期間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジおよびメッセージ番号をデフォルトの永続的なオブジェクトストアに保存する最小日数。この値は、一意のインターチェンジ番号、メッセージ番号、またはその両方が設定で要求されている場合にのみ使用されます。これらの保存された値のエントリ存続期間を設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Write character encoding (書き込み文字エンコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASCII_A​</p>
</li>
<li>
<p>ASCII_B​</p>
</li>
<li>
<p>ISO8859_1​</p>
</li>
<li>
<p>ISO8859_2​</p>
</li>
<li>
<p>ISO8859_3​</p>
</li>
<li>
<p>ISO8859_4​</p>
</li>
<li>
<p>ISO8859_5​</p>
</li>
<li>
<p>ISO8859_6​</p>
</li>
<li>
<p>ISO8859_7​</p>
</li>
<li>
<p>ISO8859_8​</p>
</li>
<li>
<p>ISO8859_9​</p>
</li>
<li>
<p>UTF8</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの書き込みで使用する文字エンコード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASCII_B</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Syntax version (構文バージョン)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>VERSION1</p>
</li>
<li>
<p>VERSION2</p>
</li>
<li>
<p>VERSION3</p>
</li>
<li>
<p>VERSION4</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージの構文バージョン。送信および受信メッセージの DataSense メタデータ内のサービスセグメントおよび CONTRL 肯定応答メッセージ構造で使用するデータ構造がこのバージョンによって決まります。受信メッセージの実際のメッセージデータは、受信したインターチェンジで使用されている構文バージョンを反映します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VERSION4</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment line ending (セグメント行末)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NONE</p>
</li>
<li>
<p>LF</p>
</li>
<li>
<p>CRLF</p>
</li>
<li>
<p>CR</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。これにより、出力メッセージテキストを読みやすくすることができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NONE</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always send UNA (UNA を常に送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>UNA サービスセグメントを常に送信します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>構文の区切り文字が、使用中の構文バージョンと文字エンコードのデフォルトに一致しない場合に、UNA をインターチェンジに含めます。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>構文レベル UNOA および UNOB を使用する場合、有効な文字を適用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、構文レベルで許可されない文字が含まれる受信したメッセージを拒否します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは、置換文字を使用するか (置換文字が設定されている場合)、許可されない文字をそのまま使用します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use Functional Groups (機能性グループを使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UNG-UNE エンベロープ内の同じ機能グループ識別子でメッセージをグループ化します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>UNG-UNE セグメントにメッセージをグループ化します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>すべてのメッセージを同じインターチェンジに書き込みます。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique group numbers (一意のグループ番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一意のメッセージ参照番号 (UNG.5) を送信します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>同じパートナー (グループの送信者および受信者 ID により判別) に送信されたすべてのグループで一意のトランザクションセット番号を割り当てます。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>メッセージ参照番号を各グループ内で順次割り当てて、異なるインターチェンジで再利用します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique message numbers (一意のメッセージ番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一意のメッセージ参照番号を送信します (UNH.1)。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>同じパートナー (インターチェンジの送信者および受信者 ID により判別) に送信されたすべてのインターチェンジで一意のトランザクションセット番号を割り当てます。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>メッセージ参照番号を各インターチェンジ内で順次割り当てて、異なるインターチェンジで再利用します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial group reference (初期グループ参照)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージで使用する初期グループ制御参照。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial interchange reference (初期インターチェンジ参照)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージで使用する初期インターチェンジ制御参照。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial message reference (初期メッセージ参照)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージで使用する初期メッセージ参照番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request acknowledgments (肯定応答を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>肯定応答要求項目を使用して、送信インターチェンジの肯定応答を要求します (UNB.9)。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>送信されたすべてのインターチェンジで CONTRL 肯定応答を要求します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>受信確認を要求します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Test indicator (テストインジケーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信インターチェンジで使用するテストインジケーター桁。デフォルトでは、インターチェンジはテストとして送信されません。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use Supplied Values (指定された値を使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>制御セグメント情報 (制御番号など) について指定された値を書き込むまたは使用するときに制御番号を生成するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、指定された制御セグメント情報を使用します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは、書き込み時に制御番号を自動的に生成します。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange control number key (インターチェンジ制御番号キー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御キーとインターチェンジ制御番号のキー-値ペア。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NONE</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message control number key (メッセージ制御番号キー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ制御キーとメッセージ制御番号のキー-値ペア。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NONE</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Group control number key (グループ制御番号キー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グループ制御キーとグループ制御番号のキー-値ペア。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">NONE</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Truncate values exceeding the length limits (長さ制限を超える値を切り捨て)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>長さ制限を超える値を切り捨てるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p><strong>[Enforce length limits (長さ制限を適用)]</strong>​ 項目も true の場合、コネクタでは最大長を超える値を切り取ります。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは値をそのまま書き込みます。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce code set validations (コードセット検証を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コードセット検証を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、EDIFACT スキーマで定義されているコードセット検証を適用します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタではコードセット検証を適用しません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use Version Association Code (関連付けコードを使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>UNH0205 (バージョン関連付けコード) を使用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは UNH0205 (バージョン関連付けコード) を使用します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは UNH0205 (バージョン関連付けコード) を使用しません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use segment line ending in the last line (最後の行でセグメント行末を使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セグメントの最後の行でセグメント行末文字を使用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>true</p>
<div class="paragraph">
<p>コネクタでは、設定されている ​<strong>[Segment line ending (セグメント行末)]</strong>​ 値をセグメントの最後の行の末尾で使用します。</p>
</div>
</li>
<li>
<p>false</p>
<div class="paragraph">
<p>コネクタでは、設定されている ​<strong>[Segment line ending (セグメント行末)]</strong>​ 値をセグメントの最後の行の末尾で使用しません。</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Lock Mechanism (ロックメカニズム)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AUTO</p>
</li>
<li>
<p>RUNTIME_LOCK_MANAGER​</p>
</li>
<li>
<p>OBJECT_STORE</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>制御番号シーケンスのロックを管理するために使用するメカニズムを決定します。有効な値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>AUTO</code>​</p>
<div class="paragraph">
<p>コネクタは、Mule アプリケーションが実行されている環境に基づいて ​<code>OBJECT_STORE</code>​ または ​<code>RUNTIME_LOCK_MANAGER</code>​ のいずれかを選択します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>アプリケーションが CloudHub 1.0 にデプロイされている場合、コネクタは ​<code>OBJECT_STORE</code>​ メカニズムを使用してロックを管理します。</p>
</li>
<li>
<p>アプリケーションがスタンドアロン Mule Runtime、Runtime Fabric、または CloudHub 2.0 にデプロイされている場合、コネクタは​<a href="https://docs.mulesoft.com/mule-runtime/latest/distributed-locking" class="xref page">ランタイムの分散ロッキング</a>​を使用します。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>このオプションは以下で使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>複数のワーカーまたはレプリカのある CloudHub 1.0 デプロイメント</p>
</li>
<li>
<p>1 つのワーカーまたはレプリカのある CloudHub 2.0 および Runtime Fabric デプロイメント</p>
</li>
<li>
<p>ハイブリッドスタンドアロンデプロイメント (クラスタリングされた Mule Runtime など)</p>
</li>
</ul>
</div>
</li>
<li>
<p><code>RUNTIME_LOCK_MANAGER</code>​</p>
<div class="paragraph">
<p>コネクタは常にランタイムの分散ロッキングメカニズムを使用します。1 つのワーカーのみがある環境の場合にお勧めします。</p>
</div>
<div class="paragraph">
<p>このオプションは以下で使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>1 つのワーカーまたはレプリカのある CloudHub 1.0、CloudHub 2.0、Runtime Fabric デプロイメント</p>
</li>
<li>
<p>ハイブリッドスタンドアロンデプロイメント (クラスタリングされた Mule Runtime など)</p>
</li>
</ul>
</div>
</li>
<li>
<p><code>OBJECT_STORE</code>​</p>
<div class="paragraph">
<p>ランタイムの分散ロッキングメカニズムが機能しない環境では、コネクタは常に代替メカニズムを使用します。複数のワーカーがある環境の場合にお勧めします。</p>
</div>
<div class="paragraph">
<p>このオプションは以下で使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>複数のワーカーまたはレプリカのある CloudHub 1.0、CloudHub 2.0、Runtime Fabric デプロイメント</p>
</li>
<li>
<p>ハイブリッドスタンドアロンデプロイメント (クラスタリングされた Mule Runtime など)</p>
</li>
</ul>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AUTO</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#操作)操作

- [Read](#read)
- [Write](#write)
- [Write batch](#write-batch)

### [](#read)Read

`<edifact:read>`

EDI テキストの入力ストリームをマップに変換し、EDI データの構造をリストします。

#### [](#パラメーター-2)パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read Content (読み取りコンテンツ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力ペイロード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#出力)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type (型)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#次の設定の場合)次の設定の場合

- config

#### [](#スロー)スロー

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

### [](#write)Write

`<edifact:write>`

マップを変換し、EDI テキストストリームの EDI データの構造をリストします。

#### [](#パラメーター-3)パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Write Content (書き込みコンテンツ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力ペイロード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Streaming Strategy (ストリーミング戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="#repeatable-file-store-stream">Repeatable file store stream (反復可能なファイルストアストリーム)</a>​</p>
</li>
<li>
<p><a href="#repeatable-in-memory-stream">Repeatable in memory stream (反復可能なメモリ内ストリーム)</a>​</p>
</li>
<li>
<p>Non repeatable stream (反復不可能ストリーム)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule によるストリームの処理方法を設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repeatable file store stream (反復可能なファイルストアストリーム)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#出力-2)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type (型)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#次の設定の場合-2)次の設定の場合

- config

#### [](#スロー-2)スロー

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

### [](#write-batch)Write batch

`<edifact:write-batch>`

特定の期間で作成および累積された個々の EDIFACT メッセージを 1 つのインターチェンジ (UNB) にマージします。

#### [](#パラメーター-4)パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configuration (設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する設定の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Batch Content (バッチのコンテンツ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力ペイロード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

#### [](#出力-3)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type (型)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

#### [](#次の設定の場合-3)次の設定の場合

- config

#### [](#スロー-3)スロー

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

## [](#型)型

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Idle Time (最大アイドル時間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最大時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Time Unit (時間単位)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>DAYS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Max Idle Time (最大アイドル時間)]</strong>​ 項目の時間単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-stream)Repeatable in memory stream (反復可能なメモリ内ストリーム)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial Buffer Size (初期バッファサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データストリームに割り当てるメモリの初期容量。ストリーミングされたデータがこの値を超える場合は、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ の単位で ​<strong>[Max In Memory Size (最大メモリ内サイズ)]</strong>​ 値を上限としてバッファが拡張されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Size Increment (バッファサイズ増分)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッファサイズが初期サイズを超えた場合に、拡張する量。値を ​<code>0</code>​ またはそれ以下に設定すると、バッファは拡張されません。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Buffer Size (最大バッファサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッファの最大サイズ。バッファサイズがこの値を超える場合、​<code>STREAM_MAXIMUM_SIZE_EXCEEDED</code>​ エラーが発生します。​<code>0</code>​ 以下の値は無制限を意味します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">この表内の項目を表す単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-stream)Repeatable file store stream (反復可能なファイルストアストリーム)

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max In Memory Size (最大メモリ内サイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ストリームのデータで使用できるメモリの最大量。メモリ量がこの値を超えると、コンテンツはディスクにバッファされます。パフォーマンスを最適化する方法は、次のとおりです。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>バッファサイズを大きくすると、Mule がバッファをディスクに書き込む回数を減らせます。
<br>
<br>
これによってパフォーマンスが高まりますが、より多くのメモリが必要になるため、アプリケーションが処理できる同時要求数が制限されます。</p>
</li>
<li>
<p>バッファサイズを小さくすると、メモリの負荷は低減しますが、応答時間が長くなります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Max In Memory Size (最大メモリ内サイズ)]</strong>​ 項目の単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)