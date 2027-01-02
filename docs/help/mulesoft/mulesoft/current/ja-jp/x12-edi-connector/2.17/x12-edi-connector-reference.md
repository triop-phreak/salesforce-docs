---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 693f89f50152b9d9be570ad626fc2af177aded7d0711cfe5593432738046f368
title: X12 EDI Connector 2.17 リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/x12-edi-connector/2.17/x12-edi-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/x12-edi-connector/2.17/x12-edi-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b4bce30aee0ae69dbbe8d0a66dccac73beb1824e029144c8e01a96295be7268
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.17"
latest: true
---
# X12 EDI Connector 2.17 リファレンス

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
<td class="tableblock halign-left valign-top"><p class="tableblock">この設定の名前。コネクタはこの名前の設定を参照します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expiration Policy (有効期限ポリシー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ExpirationPolicy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Mule Runtime で期限切れに相当するとみなされます。インスタンスが期限切れとみなされた瞬間にインスタンスが期限切れになるという意味ではありません。必要に応じて、インスタンスがパージされます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule ID qualifier (Mule ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ (ISA) セグメントでの Mule の ID 修飾子。この値は、セルフ ID インターチェンジの ID の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、ISA Interchange Receiver ID Qualifier (ISA インターチェンジ受信者 ID 修飾子) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの ISA Interchange Sender ID Qualifier (ISA インターチェンジ送信者 ID 修飾子) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule interchange ID (Mule インターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ (ISA) セグメントでの Mule の ID。この値は、セルフ ID インターチェンジの ID の修飾子の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、ISA Interchange Receiver ID (ISA インターチェンジ受信者 ID) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの ISA Interchange Sender ID (ISA インターチェンジ送信者 ID) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule application code (Mule アプリケーションコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グループ (GS セグメント) での Mule のアプリケーションコード。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、GS Application Receiver’s Code (GS アプリケーション受信者のコード) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの GS Application Sender’s Code (GS アプリケーション送信者のコード) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner ID qualifier (パートナー ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ (ISA セグメント) でのパートナーの ID 修飾子。この値は Partner Identification Interchange ID (パートナー ID インターチェンジ ID) の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、ISA Interchange Sender ID Qualifier (ISA インターチェンジ送信者 ID 修飾子) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの ISA Interchange Receiver ID Qualifier (ISA インターチェンジ受信者 ID 修飾子) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner interchange ID (パートナーインターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エクスチェンジ (ISA セグメント) でのパートナーの ID。この値は Partner Identification Interchange ID qualifier (パートナー ID インターチェンジ ID 修飾子) の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、ISA Interchange Sender ID (ISA インターチェンジ送信者 ID) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの ISA Interchange Receiver ID (ISA インターチェンジ受信者 ID) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner application code (パートナーアプリケーションコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グループ (GS セグメント) でのパートナーのアプリケーションコード。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、GS Application Sender’s Code (GS アプリケーション送信者のコード) がこの値に一致する必要があります。</p>
</li>
<li>
<p>送信側では、この値はメッセージデータで設定されていない場合にデフォルトの GS Application Receiver’s Code (GS アプリケーション受信者のコード) として使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Form and validation (形式および検証)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>X12</p>
</li>
<li>
<p>HIPAA_SNIP1​</p>
</li>
<li>
<p>HIPAA_SNIP2</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スキーマ形式および検証レベル。設定で使用されるスキーマは選択したフォームに一致する必要があります。SNIP 種別 1 および SNIP 種別 2 の検証は、HIPAA スキーマのみに適用されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">X12</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Schema definitions (スキーマ定義)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタで使用するスキーマのパスのリスト。ファイルシステムまたはクラスパスを使用できます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding (文字エンコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASCII</p>
</li>
<li>
<p>IBM1047</p>
</li>
<li>
<p>ISO8859_1​</p>
</li>
<li>
<p>PLATFORM</p>
</li>
<li>
<p>UTF8</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの文字エンコード。この文字エンコードは、必ずメッセージの送受信両方に使用されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PLATFORM</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character set (文字セット)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。
<br>
<br>
<strong> BASIC
</strong> EXTENDED
** UNRESTRICTED</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列データで使用できる文字。無効な文字は、置換文字が指定されている場合は置換文字で置換され、置換文字が設定されていないかパーサーオプションの受信メッセージで有効になっていない場合はエラーとして拒否されます。いずれの場合も無効な文字はログに記録されます。</p>
<p class="tableblock">受信メッセージの場合は無効な文字が 997 機能肯定応答でレポートされます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNRESTRICTED</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Substitution character (置換文字)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列値の無効な文字を置換するために使用される置換文字。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Version identifier suffix (バージョン識別子サフィックス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グループ (GS セグメント) のバージョン識別子コードサフィックス。
<br>
<br>
この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>受信側では、GS Version (GS バージョン)、Release (リリース)、Industry Identifier Code (業種識別子コード) が X12 スキーマバージョン (004010、005010 など) にこのサフィックスが続く必要があります。この値を設定しない場合、受信で GS バージョン識別子コードの先頭が設定されたスキーマバージョンであることのみ検証されます。</p>
</li>
<li>
<p>送信側では、X12 スキーマバージョンとこのサフィックスの組み合わせは GS バージョン識別子コードとして使用されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Timezone offset (タイムゾーンオフセット)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジヘッダー (ISA) セグメントの日時要素に適用される UTC からのタイムゾーンオフセット。この項目では、たとえば ​<code>-01:00</code>​、​`0100`​、​`-0130`​ など、UTC ベースの ISO 8601 に準拠している値しか受け入れません。
{sp}
<br>
この項目の値を指定しない場合、ISA セグメントの日時が Mule Runtime のローカル日時に設定されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パーサー値およびライター値の最小長と最大長を適用するかどうか。
<br>
<br>
パーサー値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは値が長すぎるか短すぎるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは値を使用し、トランザクションを拒否しません。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーが記録され、997/999 肯定応答でレポートされます。
<br>
<br>
ライター値:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは値が長すぎるか短すぎるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは値を使用し、トランザクションを拒否しません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce character set (文字セットを適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用可能な文字セットを適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは無効な文字が含まれるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、文字がそのまま使用されるか置き換えられ、コネクタはトランザクションを拒否しません。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce value repeats (値の反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信値の反復数制限を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは値の反復が多すぎるか少なすぎるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは値を受け入れ、トランザクションを拒否しません。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allows unknown segments (不明なセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションセットで不明なセグメントを許可するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは不明なセグメントを無視し、トランザクションを拒否しません。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは不明なセグメントが含まれるトランザクションを拒否します。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment order (セグメント順序を適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションセットでセグメント順を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは順不同なセグメントが含まれるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはセグメントを並び替え、トランザクションを拒否しません。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unused segments (未使用のセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションセットで ​<code>[Unused (未使用)]</code>​ とマークされたセグメントを許可するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは未使用のセグメントを無視し、トランザクションを拒否しません。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはスキーマ内で未使用としてマークされたセグメントが含まれるトランザクションを拒否します。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment repeats (セグメントの反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションセットでセグメントの反復数の制限を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは値の反復が多すぎるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは反復するセグメントを無視し、トランザクションを拒否しません。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>いずれの場合も、エラーは 997/999 肯定応答でレポートされます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique interchanges (一意のインターチェンジを要求)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信されるメッセージに一意のインターチェンジ制御番号 (ISA13) を必須にするかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは以前に処理されたインターチェンジ番号を記録し、同じパートナー (インターチェンジの送信者および受信者 ID により判別される) からの重複するインターチェンジ番号を拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは受信したインターチェンジ番号の処理を続行し、アプリケーションフローに従ってインターチェンジ番号を追跡し、適切に処理します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique groups (一意のグループが必要)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信した機能グループのグローバルに一意であるグループ制御番号 (GS06) を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、グループ番号は同じパートナーおよびアプリケーションから受信するすべてのインターチェンジで一意である必要があります (インターチェンジの送信者および受信者の ID によって判断され、機能グループの送信者および受信者のアプリケーションコードと組み合わされます)。</p>
</li>
<li>
<p><code>false</code>​ の場合、グループ番号はインターチェンジ内で一意である必要があります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique transactions (一意のトランザクションが必要)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信したトランザクションセットのグローバルに一意であるトランザクションセット制御番号 (ST02) を適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、トランザクションセット番号は同じパートナーおよびアプリケーションから受信するすべての機能グループで一意である必要があります (インターチェンジの送信者および受信者の ID によって判断され、機能グループの送信者および受信者のアプリケーションコードと組み合わされます)。</p>
</li>
<li>
<p><code>false</code>​ の場合、トランザクションセット制御番号は特定の機能グループ内で一意である必要があります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Store time-to-live (保存の存続期間)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意性を確認するためにインターチェンジ、グループ、トランザクションセットの番号を保存する最小日数。この値は、一意のインターチェンジ番号、グループ番号、またはトランザクションセット番号が設定で要求されている場合にのみ使用されます。
<br>
<br>
受信した識別子番号の保存には、Mule 設定からのデフォルトの永続的なオブジェクトストアが常に使用されます。このパラメーターでは、この保存された値のエントリ存続期間を設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Acknowledge every transaction (すべてのトランザクションを肯定応答)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>受信したすべてのトランザクションセットの個別の AK2/AK5 (997) または AK2/IK5 (999) 肯定応答を含めるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは受信する各トランザクションセットを明示的に肯定応答します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはエラーが含まれるトランザクションセットのみを肯定応答に含めます。含まれないトランザクションセットは暗黙的に肯定応答されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Generate 999 acknowledgments (999 肯定応答を生成)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>997 機能肯定応答ではなく、999 実装肯定応答を生成するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタはインターチェンジを受信するたびに 997 機能肯定応答トランザクションセットではなく 999 実装肯定応答を生成します。999 実装肯定応答のサポートに CTX セグメントの生成は含まれません。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはインターチェンジを受信するたびに 997 機能肯定応答トランザクションセットを生成します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Report segment details (セグメント詳細をレポート)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>997/999 機能肯定応答で送信者にセグメントエラーの詳細をレポートするかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、生成される 997/999 にセグメントエラーの詳細が含まれます。</p>
</li>
<li>
<p><code>false</code>​ の場合、詳細は含まれません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Include Acknowledgment schema (肯定応答スキーマを含める)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>997 または 999 機能肯定応答を予期し、997 または 999 スキーマを含めるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは X12 Connector によって使用されるスキーマのセット内の 997 または 999 肯定応答トランザクションセットのスキーマを自動的に含めます。</p>
</li>
<li>
<p><code>false</code>​ の場合、997 スキーマ、999 スキーマ、またはその両方を入力として処理する場合に直接指定する必要があります。997 または 999 機能肯定応答を生成するために使用されるスキーマはハードコード化されており、変更できません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator (データ要素区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素の区切り文字。設定された値は、デフォルトですべての出力メッセージに使用されますが、メッセージレベルで上書きできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component element separator (コンポーネント要素の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネント要素の区切り文字。設定された値は、デフォルトですべての出力メッセージに使用されますが、メッセージレベルで上書きできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">&gt;</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字 (使用されている場合)。設定された値は、デフォルトですべての出力メッセージに使用されますが、メッセージレベルで上書きできます。​<code>「U」</code>​の値は反復が使用されないことを意味します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">U</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator (セグメント終端文字)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字。設定された値は、デフォルトですべての出力メッセージに使用されますが、メッセージレベルで上書きできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">~</p></td>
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
<p>None (なし)</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加して、出力メッセージテキストを読みやすくするための行末。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">None (なし)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique group numbers (一意のグループ番号)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グローバルに一意であるグループ制御番号 (GS06) を送信するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のグループ番号を割り当てます (インターチェンジの送信者および受信者の ID によって判断され、機能グループの送信者および受信者のアプリケーションコードと組み合わされます)。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは機能グループ制御番号を各インターチェンジ内で連続的に割り当て、異なるインターチェンジで番号を再利用します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique transaction numbers (一意のトランザクション番号)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グローバルに一意であるトランザクション制御番号 (ST02) を送信するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のトランザクションセット番号を割り当てます (インターチェンジの送信者および受信者の ID によって判断され、機能グループの送信者および受信者のアプリケーションコードと組み合わされます)。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはトランザクションセット制御番号を各インターチェンジ内で連続的に割り当て、異なるグループで制御番号を再利用します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Implementation reference (実装参照)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションの実装規定参照 (ST03)。この値が設定されている場合、メッセージパラメーターで上書きされない限り、ST03 実装規定参照として使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial interchange number (初期インターチェンジ番号)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期インターチェンジ制御番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial group number (初期グループ番号)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期グループ制御番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial transaction number (初期トランザクション番号)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期トランザクションセット制御番号。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Requests acknowledgments (肯定応答を要求)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>送信されるトランザクションフラグ (ISA14) の肯定応答 (TA1 など) を要求するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、送信されるすべてのトランザクションで TA1 肯定応答が要求されます。</p>
</li>
<li>
<p><code>false</code>​ の場合、TA1 肯定応答は要求されません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default usage indicator (デフォルトの使用インジケーター)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトのインターチェンジ使用インジケーター (ISA15)。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>I</code>​: 情報</p>
</li>
<li>
<p><code>P</code>​: 本番データ</p>
</li>
<li>
<p><code>T</code>​: テストデータ</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">P</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Set acknowledgement schema by inbound message (インバウンドメッセージ別の肯定応答スキーマを設定)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>acknowledgmentSchemaPath</strong>​ が ​<code>EMPTY</code>​ で、このプロパティが ​<code>true</code>​ の場合、インバウンドメッセージの ​<strong>[Version (バージョン)] / [Release (リリース)] / [Industry Identifier Code (GS08) (業界識別子コード (GS08))]</strong>​ 項目値を使用して、機能/実装肯定応答構造が設定されます。​<code>false</code>​ の場合、005010 バージョンのハードコード化された機能/実装肯定応答構造が使用されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Acknowledgement schema path (肯定応答スキーマパス)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ファイルシステムまたは ​<code>classpath</code>​ のパス。パスが指定された場合は、デフォルトの肯定応答パスを上書きします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce conditional rules (条件ルールを適用)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランザクションで条件ルールを適用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは条件ルーツを満たさない値が含まれるトランザクションを拒否します。</p>
</li>
<li>
<p><code>false</code>​ の場合、値が使用され、トランザクションは拒否されません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Truncate values exceeding the length limits (長さ制限を超える値を切り捨て)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Enforce length limits (長さ制限を適用)]</strong>​ 項目が ​<code>true</code>​ の場合に長さ制限を超える値を切り捨てるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、コネクタは最大長の制限を超える値を切り取ります。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタは値をそのまま書き込みます。</p>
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
<p><code>true</code>​ の場合、コネクタは X12 スキーマで定義されたコードセット検証を適用します。</p>
</li>
<li>
<p><code>false</code>​ の場合、コネクタはコードセット検証を適用しません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use segment line ending in last line (最後の行にセグメント行末を使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IEA セグメントの最後の行で設定された行末を使用するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、IEA セグメントの最後に設定済みの ​<strong>[Segment line ending (セグメント行末)]</strong>​ 項目値を追加します。</p>
</li>
<li>
<p><code>false</code>​ の場合、IEA セグメントに設定済みの ​<strong>[Segment line ending (セグメント行末)]</strong>​ 値を追加しません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Report non-fatal errors in acknowledgments (致命的でないエラーを肯定応答で報告)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ブール</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>致命的でないエラーを肯定応答で報告するかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、致命的でないエラーを肯定応答の IK3/AK3 セグメントに表示します。</p>
</li>
<li>
<p><code>false</code>​ の場合、致命的でないエラーを肯定応答の IK3/AK3 セグメントに表示しません。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Include trailer segment details (トレーラーセグメントの詳細を含める)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インターチェンジおよびグループトレーラーセグメントの詳細をマップに含めるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、インターチェンジトレーラー、グループトレーラー、セットトレーラーの詳細が各トランザクションに含まれます。</p>
</li>
<li>
<p><code>false</code>​ の場合、セットトレーラーの詳細のみが各トランザクションに含まれます。</p>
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
<p>OBJECT_STORE​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>制御番号シーケンスのロックを管理するために使用されるメカニズムを決定します。</p>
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
<p>アプリケーションがスタンドアロンの Mule Runtime、Runtime Fabric、または CloudHub 2.0 にデプロイされると、コネクタは​<a href="https://docs.mulesoft.com/mule-runtime/latest/distributed-locking" class="xref page">ランタイムの分散ロック</a>​を使用します。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>このオプションは以下で使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>複数のワーカーやレプリカを含む CloudHub 1.0 のデプロイメント</p>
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
<p>複数のワーカーやレプリカを含む CloudHub 1.0、CloudHub 2.0、Runtime Fabric のデプロイメント</p>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Include ignored segments (無視されたセグメントを含める)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用方法の種別が ​<code>[Ignore (無視)]</code>​ のセグメントのデータ要素を、出力マップとメタデータに含めるかどうか。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>true</code>​ の場合、使用方法の種別が ​<code>[Ignore (無視)]</code>​ のセグメントのデータ要素は出力マップとメタデータの両方に含められます。</p>
</li>
<li>
<p><code>false</code>​ の場合、使用方法の種別が ​<code>[Ignore (無視)]</code>​ のセグメントのデータ要素は出力マップとメタデータの両方で無視されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#関連操作)関連操作

- Read
- Write
- Write batch

## [](#read)Read

`<x12:read>`

EDI テキストの入力ストリームを EDI データのマップとリストの構造に変換します。

### [](#パラメーター-2)パラメーター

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力ペイロード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合)次の設定の場合

- config

### [](#スロー)スロー

- X12:UNKNOWN
- X12:WRITE
- X12:SCHEMA
- X12:PARSE

## [](#write)Write

`<x12:write>`

EDI データのマップとリストの構造を EDI テキストストリームに変換します。

### [](#パラメーター-3)パラメーター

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力ペイロード。</p></td>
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
<p><a href="#repeatable-in-memory-stream">Repeatable in memory stream (反復可能なメモリ内ストリーム)</a>​</p>
</li>
<li>
<p><a href="#repeatable-file-store-stream">Repeatable file store stream (反復可能なファイルストアストリーム)</a>​</p>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力-2)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-2)次の設定の場合

- config

### [](#スロー-2)スロー

- X12:UNKNOWN
- X12:WRITE
- X12:SCHEMA
- X12:PARSE

## [](#write-batch)Write batch

`<x12:write-batch>`

特定の期間で作成および累積された個々の X12 メッセージを 1 つのインターチェンジ (UNB) にマージします。

### [](#パラメーター-4)パラメーター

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力ペイロード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を保存する変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は ​<strong>[Target Variable (対象変数)]</strong>​ 項目に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力-3)出力

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>型</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Binary (バイナリ)</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-3)次の設定の場合

- config

### [](#スロー-3)スロー

- X12:UNKNOWN
- X12:WRITE
- X12:SCHEMA
- X12:PARSE

## [](#expiration-policy-有効期限ポリシー-型)Expiration Policy (有効期限ポリシー) 型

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効期限の対象とみなされるまで、動的設定インスタンスがアイドル状態を維持できる最大時間のスカラー時間値。</p></td>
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
<p>NANOSECONDS (ナノ秒)</p>
</li>
<li>
<p>MICROSECONDS (マイクロ秒)</p>
</li>
<li>
<p>MILLISECONDS (ミリ秒)</p>
</li>
<li>
<p>SECONDS (秒)</p>
</li>
<li>
<p>MINUTES (分)</p>
</li>
<li>
<p>HOURS (時間)</p>
</li>
<li>
<p>DAYS (日)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Max Idle Time (最大アイドル時間)]</strong>​ 項目の時間単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#repeatable-in-memory-stream)Repeatable In Memory Stream Type (反復可能なメモリ内ストリーム種別)

データが ​**\[Max Buffer Size (最大バッファサイズ)\]**​ 項目値を超えた場合に要求が失敗するメモリ内ストリーミング戦略を設定します。ユースケースで最適なバッファサイズは、必ずパフォーマンステストを実施して決めてください。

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データストリームに割り当てるメモリの初期容量。ストリーミングされたデータがこの値を超える場合は、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ の単位で ​<strong>[Max Buffer Size (最大バッファサイズ)]</strong>​ を上限としてバッファが拡張されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Size Increment (バッファサイズ増分)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッファサイズが初期サイズを超えた場合に、拡張する量。値を ​<code>0</code>​ またはそれ以下に設定すると、バッファは拡張されません。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Buffer Size (最大バッファサイズ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Initial Buffer Size (初期バッファサイズ)]</strong>​ 項目、​<strong>[Buffer Size Increment (バッファサイズ増分)]</strong>​ 項目、​<strong>[Max Buffer Size (最大バッファサイズ)]</strong>​ 項目の単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#repeatable-file-store-stream)Repeatable File Store Stream Type (反復可能なファイルストアストリーム種別)

反復可能なファイルストアストリーミング戦略を設定します。この戦略では、ストリームコンテンツの一部がメモリ内に格納されます。ストリームのコンテンツが、設定されたバッファサイズよりも大きい場合、Mule はバッファのコンテンツをディスクにバックアップしてからメモリをクリアします。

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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大メモリサイズ。これ以上のメモリがコンシュームされると、コネクタによってコンテンツがディスクにバッファされます。</p></td>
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

## [](#システムプロパティ)システムプロパティ

コネクタの以下のシステムプロパティを設定できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>strictValidationOfYear</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">年 ​<code>0000</code>​ の厳格な検証を有効にします。​<code>true</code>​ の場合、年 ​<code>0000</code>​ が無効になります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
</tr>
</tbody>
</table>

システムプロパティについての詳細は、​[「システムプロパティ」](https://docs.mulesoft.com/mule-runtime/latest/mule-app-properties-system)​を参照してください。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)