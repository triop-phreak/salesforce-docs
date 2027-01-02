---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbb50bcc30c78fe14be084522726fb4225e60b66b7d288ec0031fab567302072
title: EDIFACT EDI Connector 2.6 リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.6/edifact-edi-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.6/edifact-edi-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb12689c3bf1604618b6ed4908e16b9fa9e52e5c0c3b22c1280b74eafde648b3
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.6"
latest: false
---
# EDIFACT EDI Connector 2.6 リファレンス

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
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタはこの名前の設定を参照します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expiration Policy (有効期限ポリシー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ExpirationPolicy</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Runtime で期限切れに相当するとみなされます。これは、インスタンスが有効期限の対象となった瞬間にプラットフォームでそのインスタンスが期限切れになるということではありません。ランタイムによって適切と判断されたときに、インスタンスが実際にパージされます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule interchange ID (Mule インターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エクスチェンジ内の Mule の ID (UNB セグメント)。この値は、セルフ ID インターチェンジ識別子の修飾子の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。受信側では、UNB インターチェンジの受信者 ID がこの値と一致する必要があります。送信側では、この値はメッセージパラメーターで上書きされない限り UNB インターチェンジの送信者 ID として使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule ID qualifier (Mule ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エクスチェンジ内の Mule の ID 修飾子 (UNB セグメント)。この値は、セルフ ID インターチェンジ識別子の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。受信側では、UNB インターチェンジの受信者 ID コード修飾子がこの値と一致する必要があります。送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り UNB インターチェンジの送信者 ID コード修飾子として使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner interchange ID (パートナーインターチェンジ ID)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エクスチェンジ内のパートナーの ID (UNB セグメント)。この値は、パートナー ID インターチェンジ識別子の修飾子の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。受信側では、UNB インターチェンジの送信者 ID がこの値と一致する必要があります。送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り UNB インターチェンジの受信者 ID として使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner ID qualifier (パートナー ID 修飾子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エクスチェンジ内のパートナーの ID 修飾子 (UNB セグメント)。この値は、パートナー ID インターチェンジ識別子の値と組み合わせて使用されます。一方が設定されている場合、もう一方も設定されている必要があります。この値が設定されている場合、送信メッセージの処理と受信メッセージの処理の両方に影響します。受信側では、UNB インターチェンジの送信者 ID コード修飾子がこの値と一致する必要があります。送信側では、この値は送信設定またはメッセージパラメーターで上書きされない限り UNB インターチェンジの受信者 ID コード修飾子として使用されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Schema definitions (スキーマ定義)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Array of String (文字列の配列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">モジュールで使用するスキーマのパスのリスト。ファイルシステムまたはクラスパスのどちらかのパスを使用できます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Substitution character (置換文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">構文レベル UNOA または UNOB を使用する場合、文字列値内の無効な文字を置き換えるために使用する置き換え文字。この置き換え文字を設定した場合、その実際の使用方法は、個別のパーサーおよび書き換えフラグによって制御されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Separators usage (区切り文字の使用方法)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock">USE_DEFAULTS​
​USE_SPECIFIED_FOR_WRITES​
​USE_SPECIFIED_FOR_ALL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定した区切り文字とリリース文字の使用方法:</p>
<p class="tableblock">USE_DEFAULTS​ - EDIFACT 構文バージョンの標準で定義されたデフォルトを使用します。
USE_SPECIFIED_FOR_WRITES​ - 読み取りでは標準のデフォルト区切り文字を使用し、書き込みでは指定した区切り文字をデフォルトとして使用します。
USE_SPECIFIED_FOR_ALL​ - 読み取りと書き込みの両方で、指定した区切り文字をデフォルトとして使用します。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジヘッダー (UNB) セグメントの日時要素に適用される UTC からのタイムゾーンオフセット。この項目では、たとえば ​<code>-01:00</code>​、​<code>+0100</code>​、​<code>-0130</code>​ など、ISO 8601 (UTC ベース) に準拠している値しか受け入れません。</p>
<p class="tableblock">この項目の値を指定しない場合、インターチェンジヘッダーセグメントの日時が Mule Runtime のローカル時刻に設定されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最小長と最大長を適用します。true の場合、値が長すぎるまたは短すぎるメッセージが拒否されます。false に設定した場合、その値が使用され、トランザクションは拒否されません。いずれの場合も、エラーが記録され、CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce value repeats (値の反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の反復数制限を適用します。true の場合、値の反復数が多すぎるまたは少なすぎるメッセージは拒否されます。false の場合、値は受け入れられ、トランザクションは拒否されません。いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効な文字を適用します (構文レベル UNOA および UNOB を使用する場合にのみ適用されます)。true の場合、構文レベルで許可されない文字を含む受信メッセージは拒否されます。false の場合、文字は (置き換え文字が設定されているかどうかに応じて) 通過するか置き換えられ、メッセージは拒否されません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unknown segments (不明なセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内の不明なセグメントを許可します。false の場合、不明なセグメントが含まれるメッセージが拒否されます。true の場合、不明なセグメントが無視され、メッセージは拒否されません。いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment order (セグメント順序を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメント順序を適用します。true の場合、セグメントの順序が不適切なメッセージは拒否されます。false の場合、かつ、セグメントを並び替えることができる場合、メッセージは拒否されません。いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unused segments (未使用のセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内で「未使用」としてマークされたセグメントを許可します。false の場合、スキーマで未使用とマークされたセグメントが含まれるメッセージが拒否されます。true の場合、メッセージは拒否されず、未使用のセグメントは無視されます。いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment repeats (セグメントの反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメントの反復数制限を適用します。true の場合、反復回数が多すぎるセグメントが含まれるメッセージが拒否されます。false の場合、メッセージは拒否されません。いずれの場合も、エラーが CONTRL 機能肯定応答で報告されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding override (文字エンコードの上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信メッセージの文字エンコードの上書き。通常、文字エンコードは UNB ヘッダーセグメント内の構文識別子によって決まりますが、この値が設定されている場合、代わりにこの値が使用されます。値は Java 文字エンコード名である必要があります。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique interchanges (一意のインターチェンジを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御参照が以前に処理されている場合、インターチェンジを拒否します。通常の動作では、以前に処理されたインターチェンジ番号が記録され、同じパートナー (インターチェンジの送信者および受信者 ID により判別) からの重複するインターチェンジ番号が拒否されます。false の場合、代わりに、受信したインターチェンジの処理の続行が許可され、インターチェンジはアプリケーションフローに従い、番号が追跡され、適切に処理されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique messages (一意のメッセージを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したメッセージのグローバルで一意のメッセージ参照番号 (UNH.1) を適用します。デフォルトでは、メッセージ参照番号は特定のインターチェンジでのみ一意である必要があります。true の場合、代わりに、同じパートナーおよびアプリケーション (インターチェンジの送信者および受信者 ID により判別) から受信したすべてのインターチェンジにわたってメッセージ参照番号が一意であることが要求されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Store time-to-live (保存の存続期間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意性を確認するためにインターチェンジおよびメッセージ番号を保存する最小日数。この値は、設定で一意のインターチェンジ番号またはメッセージ番号が要求されている場合にのみ使用されます。受信した識別子番号の保存には、Mule 設定からのデフォルトの永続的なオブジェクトストアが常に使用されます。このパラメーターでは、この保存された値のエントリ存続期間を設定します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Write character encoding (書き込み文字エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock"><strong> ASCII_A​
</strong> ASCII_B​
<strong> ISO8859_1​
</strong> ISO8859_2​
<strong> ISO8859_3​
</strong> ISO8859_4​
<strong> ISO8859_5​
</strong> ISO8859_6​
<strong> ISO8859_7​
</strong> ISO8859_8​
<strong> ISO8859_9​
</strong> UTF8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの書き込みで使用する文字エンコード。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASCII_B</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Syntax version (構文バージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock">VERSION2
VERSION3
VERSION4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージの構文バージョン。送信と受信の DataSense メタデータ内のサービスセグメントおよび CONTRL 肯定応答メッセージ構造で使用するデータ構造を決定するためにも使用されます。受信メッセージの実際のメッセージデータは、受信したインターチェンジで使用されている構文バージョンを反映します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VERSION4</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment line ending (セグメント行末)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock">NONE
LF
CRLF
CR</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。これにより、セグメント間に行末を追加して、出力メッセージテキストを読みやすくすることができます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">None (なし)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always send UNA (UNA を常に送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNA サービスセグメントを常に送信します。デフォルト設定の false では、構文の区切り文字が、使用中の構文バージョンと文字コードのデフォルトに一致しない場合にのみ、UNA がインターチェンジに含まれます。true に設定した場合、UNA は常に送信されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効な文字を適用します (構文レベル UNOA および UNOB を使用する場合にのみ適用されます)。true の場合、構文レベルで許可されない文字を含む受信メッセージは拒否されます。false の場合、文字は (置き換え文字が設定されているかどうかに応じて) 通過するか置き換えられ、メッセージは拒否されません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique message numbers (一意のメッセージ番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のメッセージ参照番号を送信します (UNH.1)。デフォルトでは、メッセージ参照番号は各インターチェンジ内で順次割り当てられ、別のインターチェンジで再利用されます。true の場合、代わりに、同じパートナー (インターチェンジの送信者および受信者 ID により判別) に送信されたすべてのインターチェンジにわたって一意のトランザクションセット番号が割り当てられます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">肯定応答要求項目を使用して、送信インターチェンジの肯定応答を要求します (UNB.9)。true の場合、送信されたすべてのインターチェンジで CONTRL 肯定応答が要求されます。false の場合、受信確認のみが要求されます。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Use Supplied Values (指定された値の使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御セグメント情報 (制御番号など) について指定された値を書き込むまたは使用するときに制御番号を生成するかどうか。デフォルトの動作では、書き込むときに必ず制御番号が生成されます。これにより、代わりに選択した値を使用することができます。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Truncate values exceeding the length limits (長さ制限を超える値を切り捨て)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">長さの適用の値が ​<code>true</code>​ の場合に有効です。​<code>true</code>​ の場合、最大長を超える値は切り捨てられます。​<code>false</code>​ の場合、値はそのまま書き込まれます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce code set validations (コードセット検証を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>true</code>​ の場合、EDIFACT スキーマで定義されているコードセット検証を適用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use Version Association Code (関連付けコードを使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>true</code>​ の場合、UNH0205 (バージョン関連付けコード) を使用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use segment line ending in the last line (最後の行でセグメント行末を使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Boolean (ブール)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>true</code>​ の場合、設定されている ​<strong>Segment Line Ending (セグメント行末)</strong>​ 値をセグメントの最後の行の末尾で使用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#操作)操作

- Read
- Write
- Write batch

## [](#read)Read

`<edifact:read>`

EDI テキストの入力ストリームを EDI データのマップおよびリストの構造に変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary (バイナリ)</p></td>
<td class="tableblock halign-left valign-top"></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力を評価する式。式の結果は対象変数に保存されます。</p></td>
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

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

## [](#write)Write

`<edifact:write>`

EDI データのマップおよびリストの構造を EDI テキストストリームに変換します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Streaming Strategy (ストリーミング戦略)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">repeatable-in-memory-stream
repeatable-file-store-stream
non-repeatable-stream</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復可能なストリームとその動作を使用するように設定します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力が配置される変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価する式。その式の結果は対象変数に保存されます。</p></td>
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

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

## [](#write-batch)Write batch

`<edifact:write-batch>`

特定の期間で作成および累積された個々の EDIFACT メッセージを 1 つのインターチェンジ (UNB) にマージします。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Object (オブジェクト)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Variable (対象変数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力が配置される変数の名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target Value (対象値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">String (文字列)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価する式。その式の結果は対象変数に保存されます。</p></td>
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

- EDIFACT:SCHEMA
- EDIFACT:WRITE
- EDIFACT:UNKNOWN
- EDIFACT:PARSE

## [](#型)型

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">型</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>説明</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルト値</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>必須</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Max Idle Time (最大アイドル時間)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効期限の対象とみなされるまで、動的設定インスタンスがアイドル状態を維持できる最大時間のスカラー時間値</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time Unit (時間単位)</p>
</div></div></td>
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
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>maxIdleTime 属性の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#repeatable-in-memory-stream)Repeatable In Memory Stream (反復可能なメモリ内ストリーム)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ストリームをコンシュームし、ランダムアクセスを提供するために割り当てられるメモリ量。ストリームのデータ量がバッファサイズを超える場合は、​<code>bufferSizeIncrement</code>​ 属性に従って、​<code>maxInMemorySize</code>​ を上限としてバッファが拡張されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Size Increment (バッファサイズ増分)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バッファサイズが初期サイズを超えた場合に、どれだけ拡張するか。値を 0 以下に設定すると、バッファが拡張されません。つまり、バッファがフルになると、​STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Buffer Size (最大バッファサイズ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number (数値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用するメモリの最大量。これを超えると、​STREAM_MAXIMUM_SIZE_EXCEEDED​ エラーが発生します。0 以下の値は無制限を意味します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock">BYTE
KB
MB
GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">これらのすべての属性の単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#repeatable-file-store-stream)Repeatable File Store Stream (反復可能なファイルストアストリーム)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">データをメモリ内に保持するためにストリームで使用する最大メモリを定義します。これを超えると、ディスクへのコンテンツのバッファが開始されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Buffer Unit (バッファ単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enumeration (列挙)。次のいずれかになります。</p>
<p class="tableblock">BYTE
KB
MB
GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">maxInMemorySize で表される単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)