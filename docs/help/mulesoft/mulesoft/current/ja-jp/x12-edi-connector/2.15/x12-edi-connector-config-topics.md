---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5a680e127e1a614e8589425f7b20daa20fb832af877662f228a9a180600da8d
title: X12 EDI Connector 2.15 スキーマと取引パートナーの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/x12-edi-connector/2.15/x12-edi-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5d0a0e179635f9d71daaf6508841dfd050d578b63c68c68af935fe5d02eab748
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.15"
latest: false
---
# X12 EDI Connector 2.15 スキーマと取引パートナーの設定

これら追加の XML 設定オプションを使用して、以下を行います。

- カスタムスキーマを使用している場合はスキーマの場所を設定する。
- 自分の ID またはパートナーの ID を設定して取引パートナーリレーションを定義する。

受信トランザクションセットを拒否するエラー条件の種別と、ライターメッセージ区切り文字操作を設定できます。 これらの一般パラメーターで、送信と受信の両方のドキュメント処理を制御します。

## [](#スキーマの場所の設定)スキーマの場所の設定

1 つ以上のカスタムスキーマを使用している場合、これらを ​`src/main/resources`​ のディレクトリに配置し、このディレクトリに対して相対的な位置を参照します。 たとえば、​`850`​ スキーマ (オーバーレイまたはフル) が ​`src/main/resources/mypartner/850.esl`​ にある場合、スキーマの場所は ​`/mypartner/850.esl`​ になります。

Anypoint Studio XML ビューでスキーマの場所を設定できます。スキーマファイルはコネクタが初期化されるときに読み込まれるため、フロー変数などのランタイム表現はサポートされません。

Anypoint Studio でスキーマを設定する手順は、次のとおりです。

1. \[Configuration XML (設定 XML)\] をクリックして XML ビューに切り替えます。
2. 各ドキュメント種別の ​`<x12:schema>`​ 要素を追加することで、必要なすべてのスキーマのリストを使用するように X12 EDI 設定を変更します。

```xml
<x12-edi:config name="X12_EDI__Configuration" identKeys="true" doc:name="X12 EDI: Configuration">
  <x12-edi:schemas>
    <x12:schema value="/x12/005010/850.esl"/>
  </x12-edi:schemas>
</x12-edi:config>
```

設定にスキーマを含めていない場合、X12 EDI Connector はコネクタに用意されている標準 X12 スキーマ定義を読み込もうとします。ただし、この場合、コネクタの内外に渡されるデータの構造を定義するためのメタデータが表示されません。

スキーマ定義設定に ​`997`​ または ​`999`​ 機能肯定応答スキーマが含まれる場合、そのスキーマが機能肯定応答の生成に使用されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">機能肯定応答スキーマ種別 (​<code>997</code>​ または ​<code>999</code>​) を使用するには、そのスキーマが ​<code>generate999Acks</code>​ パーサーパラメーター (​<code>997</code>​ の場合は ​<code>false</code>​、​<code>999</code>​ の場合は ​<code>true</code>​) に一致する必要があります。</td></tr></tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">formValidation="X12"/"​HIPAA_SNIP1​"/"​HIPAA_SNIP2​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スキーマ形式および検証レベルには X12 または HIPAA を指定できます。デフォルトは X12 です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schemas=値のリスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタで使用できるスキーマパスのリスト。これらのパスにはファイルシステムまたは ​<code>classpath</code>​ を指定できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">characterEncoding="PLATFORM"/"ASCII"/"​ISO8859_1​"/"IBM1047"/"UTF8"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの送受信に使用される文字エンコード。デフォルトの ​<code>PLATFORM</code>​ は Mule のデフォルトエンコードです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">stringCharacterSet="BASIC"/"EXTENDED"/"UNRESTRICTED"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">無効な文字には置換文字を使用するか、​<code>none</code>​ に設定されているかパーサーオプションの受信メッセージで有効になっている場合は、エラーとして拒否します。  デフォルトは文字列データの ​<code>EXTENDED</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">stringSubstitutionChar="?"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列値の無効な文字を置換するために使用される置換文字。デフォルト値は ​<code>none</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">versionIdentifierSuffix="XYZ"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グループのバージョン識別子コードサフィックス (GS)。この値を設定すると、送信メッセージの処理と受信メッセージの処理の両方に影響します。受信側では、GS08 バージョンコードに X12 スキーマバージョン (​<code>004010</code>​、​<code>005010</code>​ など) が含まれており、このサフィックスが続く必要があります。この値を設定しない場合、受信のみで GS バージョン識別子コードの先頭が設定されたスキーマバージョンであることのみ検証されます。送信側では、X12 スキーマバージョンとこのサフィックスが組み合わさって GS08 値になります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lockMechanism="AUTO"/"​RUNTIME_LOCK_MANAGER​"/"​OBJECT_STORE​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御番号シーケンスのロックを管理するために使用するメカニズム。</p></td>
</tr>
</tbody>
</table>

## [](#自分の-id-のパラメーター)自分の ID のパラメーター

次のパラメーターを使用して、取引パートナーリレーションの自分側を識別します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierSelf="ZZ"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange での Mule の ID 修飾子 (​<em>ISA セグメント</em>​と呼ばれる)。この値は、​<code>Interchange ID</code>​ 値と組み合わせて使用します。両方の値を指定するか、両方とも指定しないかのどちらかである必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdSelf="MULE"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange での Mule Runtime Engine の ID 修飾子 (ISA セグメントと呼ばれる)。この値は、​<code>Interchange ID</code>​ 値と組み合わせて使用します。両方の値を指定するか、両方とも指定しないかのどちらかである必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">groupIdSelf="MULEAPP"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グループでの Mule Runtime Engine のアプリケーションコード (GS セグメント)。</p></td>
</tr>
</tbody>
</table>

## [](#パートナーの-id-パラメーター)パートナーの ID パラメーター

これらのパラメーターでパートナーを識別します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierSelf="ZZ"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange でのパートナーの ID 修飾子 (​<em>ISA セグメント</em>​と呼ばれる)。この値は、​<code>Interchange ID</code>​ 値と組み合わせて使用します。両方の値を指定するか、両方とも指定しないかのどちらかである必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdSelf="PARTNER"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange でのパートナーの ID 修飾子 (​<em>ISA セグメント</em>​と呼ばれる)。この値は、​<code>Interchange ID</code>​ 値と組み合わせて使用します。両方の値を指定するか、両方とも指定しないかのどちらかである必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">groupIdSelf="PARTNERAPP"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グループでのパートナーのアプリケーションコード (GS セグメント)。</p></td>
</tr>
</tbody>
</table>

## [](#エラー条件のパーサーパラメーター)エラー条件のパーサーパラメーター

これらにより、parser 操作と、受信トランザクションセットが拒否されるエラー条件の種別を制御します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceLengthLimits="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最小長と最大長を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">truncateExceedingMaxLength="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最大長に切り捨てます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceCharacterSet="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能な文字セットを適用する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceValueRepeats="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">allowUnknownSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションセットで不明なセグメントを許可する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceSegmentOrder="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションセットでセグメント順を適用する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">allowUnusedSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションセットで ​<code>Unused</code>​ とマークされたセグメントを許可する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceSegmentRepeats="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションセットでセグメントの反復数の制限を適用する。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueInterchanges="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意の ISA インターチェンジ制御番号 (ISA13 など) を必要とする。デフォルトの動作では、以前に処理されたインターチェンジ番号が記録され、同じパートナーからの重複するインターチェンジ番号が拒否されます。この番号はインターチェンジの送信者および受信者 ID から派生します。​<code>false</code>​ に設定すると、受信したインターチェンジの処理が続行され、アプリケーションフローを利用して番号が追跡され、適切に処理されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueGroups="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信した機能グループのグローバルに一意であるグループ制御番号 (GS06) を適用する。デフォルトでは、グループ番号はインターチェンジ内で一意である必要があります。​<code>true</code>​ に設定すると、同じパートナーおよびアプリケーションから受信したすべてのインターチェンジでグループ番号が一意であることが要求されます。これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueTransactionSets="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したトランザクションセットのグローバルに一意であるトランザクションセット制御番号 (ST02) を適用する。デフォルトでは、トランザクションセット制御番号は特定の機能グループ内でのみ一意である必要があります。​<code>true</code>​ に設定すると、同じパートナーおよびアプリケーションから受信したすべての機能グループでトランザクションセット番号が一意であることが要求されます。  これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">daysToStore="30"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意性の確認のためにインターチェンジ、グループ、トランザクションセットの番号を保存する最小日数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ackAllSets="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したすべてのトランザクションセットの個別の AK2/AK5 (​<code>997</code>​) または AK2/IK5 (​<code>999</code>​) 肯定応答を含める。デフォルト (​<code>false</code>​) では、エラーが含まれるトランザクションセットは肯定応答の一部であり、他のすべてのトランザクションセットは暗黙的に肯定応答されます。​<code>true</code>​ に変更すると、受信する各トランザクションセットを肯定応答します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">generate999Acks="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>997</code>​ 機能肯定応答ではなく、​<code>999</code>​ 実装肯定応答を生成する。​<code>false</code>​ に設定すると、​<code>997</code>​ 機能肯定応答トランザクションセットはインターチェンジを受信するたびに生成されます。​<code>true</code>​ に生成すると、代わりに ​<code>999</code>​ 実装肯定応答が生成されます。​<code>999</code>​ 実装肯定応答のサポートに CTX セグメントの生成は含まれません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">reportSegmentErrors="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>997</code>​ または ​<code>999</code>​ フラグで送信者にセグメントエラーの詳細をレポートする。​<code>true</code>​ に設定すると、​<code>997</code>​ または ​<code>999</code>​ フラグで生成されるセグメントエラーの詳細が含まれます。​<code>false</code>​ に設定すると、詳細が含まれなくなります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">includeFASchema="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>997</code>​ または ​<code>999</code>​ 機能肯定応答を予期し、​<code>997</code>​ または ​<code>999</code>​ スキーマを含める。  <code>true</code>​ では、X12 EDI Connector によって使用されるスキーマのセット内の ​<code>997</code>​ または ​<code>999</code>​ 肯定応答トランザクションセットのスキーマが自動的に含まれます。​<code>false</code>​ に設定すると、入力として処理する ​<code>997</code>​ または ​<code>999</code>​ スキーマを直接指定することになります。​<code>997</code>​ または ​<code>999</code>​ 機能肯定応答を生成するために使用されるスキーマはハードコード化されており、変更できません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">setAckSchemaByInboundMessage="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>acknowledgmentSchemaPath</strong>​ が ​<code>EMPTY</code>​ で、このプロパティが ​<code>true</code>​ の場合、インバウンドメッセージの ​<strong>[Version (バージョン)] / [Release (リリース)] / [Industry Identifier Code (GS08) (業界識別子コード (GS08))]</strong>​ 項目値を使用して、機能/実装肯定応答構造が設定されます。​<code>false</code>​ の場合、005010 バージョンのハードコード化された機能/実装肯定応答構造が使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">acknowledgmentSchemaPath=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルシステムまたは ​<code>classpath</code>​ のどちらかのパスを想定します。パスが指定された場合は、デフォルトの肯定応答パスを上書きします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceConditionalRules="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の条件ルールを適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceCodeSetValidationsParse="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Read</strong>​ 操作にコードセット検証を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">reportWarningMessagesInACK="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">致命的でないエラーを肯定応答で報告します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">includeTrailerSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">各トランザクションに「InterchangeTrailer」と「GroupTrailer」を含めます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">includeElementsFromIgnoredSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用方法の種別が [Ignore (無視)] のセグメントのデータ要素を、出力マップとメタデータに含めるかどうか。</p></td>
</tr>
</tbody>
</table>

## [](#ライターパラメーター)ライターパラメーター

これらのパラメーターでライター操作の種別を制御します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dataSeparator="*"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素の区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">componentSeparator="&gt;"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントの区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">repetitionSeparator="U"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。  <code>U</code>​ は反復が使用されないことを意味します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">segmentTerminator="~"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lineEnding="NONE"/"LF"/"CRLF"/"CR"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。デフォルト値は ​<code>NONE</code>​ です。セグメント間に行末を追加して、メッセージテキストの出力を読みやすくすることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">writeUseCRLFLastLine="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最後の行の末尾に設定済みの [Segment line ending (セグメント行末)] を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendUniqueGroupNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のグループ制御番号を送信する。  <code>false</code>​ (デフォルト) では、機能グループ制御番号を各インターチェンジ内で連続的に割り当て、異なるインターチェンジで再利用します。  <code>true</code>​ では、同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のグループ番号を割り当てます。これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendUniqueTransactionNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のトランザクションセット制御番号を送信する。  <code>false</code>​ (デフォルト) では、トランザクションセット制御番号を各機能グループ内で連続的に割り当て、異なるグループで再利用します。  <code>true</code>​ では、同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のトランザクションセット番号を割り当てます。これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">implementationConventionReference=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランザクションの実装規定参照 (ST セグメント)。この値を設定すると、メッセージパラメーターで上書きされない限り、ST 実装規定参照を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialInterchangeNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期インターチェンジ制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialGroupNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期グループ制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialSetNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期トランザクションセット制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ackRequested="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信されたトランザクションフラグの応答確認の要求。true の場合、送信されるすべてのトランザクションに ​<code>997</code>​ または ​<code>999</code>​ 肯定応答が要求されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">defaultUsageIndicator="P"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトの ISA15 インターチェンジ使用インジケーター: <code>I</code>​ は情報、​<code>P</code>​ は本番環境データ、​<code>T</code>​ はテストデータ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">useSuppliedValues="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御セグメント識別子 (ISA/IEA、GS/GE、ST/SE セグメント) について指定されたデータから値を使用します。  <code>false</code>​ では、書き込むときに制御番号を生成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">outputEdiMimeType="​APPLICATION_PLAIN​"/"​APPLICATION_EDIX12​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージに設定する、出力の MIME タイプ (デフォルトの ​<code>application/plain</code>​ または X12 固有の代替方法 ​<code>application/edi-x12</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">writeEnforceLengthLimits="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">書き込み値の最小長と最大長を適用します。デフォルトの ​<code>true</code>​ では、要素が長すぎたり短すぎたりすると例外をスローします。  <code>false</code>​ では、値をそのまま使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">writeTruncateExceedingMaxLength="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最大長に切り捨てます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceConditionalRulesOnWriter="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">書き込み値の条件ルールを適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeNumberKey=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアのインターチェンジ番号キー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceCodeSetValidationsWrite="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Write</strong>​ 操作にコードセット検証を適用します。</p></td>
</tr>
</tbody>
</table>

## [](#write-batch-パラメーター)Write Batch パラメーター

これらのパラメーターで Write batch (​`<edifact:write-batch>`​) 操作の種別を制御します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値 (デフォルト)</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchDataSeparator="*"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素の区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchComponentSeparator="&gt;"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントの区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchRepetitionSeparator="U"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。  <code>U</code>​ は反復が使用されないことを意味します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchSegmentTerminator="~"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字。デフォルトでは、すべての出力メッセージに設定された値を使用しますが、メッセージレベルで上書きできます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchLineEnding="NONE"/"LF"/"CRLF"/"CR"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。デフォルト値は ​<code>NONE</code>​ です。セグメント間に行末を追加して、メッセージテキストの出力を読みやすくすることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchUseCRLFLastLine="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">最後の行の末尾に設定済みの [Segment line ending (セグメント行末)] を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchSendUniqueGroupNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のグループ制御番号を送信する。  <code>false</code>​ (デフォルト) では、機能グループ制御番号を各インターチェンジ内で連続的に割り当て、異なるインターチェンジで再利用します。  <code>true</code>​ では、同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のグループ番号を割り当てます。これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchSendUniqueTransactionNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のトランザクションセット制御番号を送信する。  <code>false</code>​ (デフォルト) では、トランザクションセット制御番号を各機能グループ内で連続的に割り当て、異なるグループで再利用します。  <code>true</code>​ では、同じパートナーおよびアプリケーションに送信するすべてのインターチェンジで一意のトランザクションセット番号を割り当てます。これは、インターチェンジの送信者および受信者の ID から派生し、機能グループの送信者および受信者のアプリケーションコードと組み合わされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchInitialInterchangeNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期インターチェンジ制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchInitialGroupNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期グループ制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchInitialSetNumber="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージに使用される初期トランザクションセット制御番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchAckRequested="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信されたトランザクションフラグの応答確認の要求。true の場合、送信されるすべてのトランザクションに ​<code>997</code>​ または ​<code>999</code>​ 肯定応答が要求されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchDefaultUsageIndicator="P"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトの ISA15 インターチェンジ使用インジケーター: <code>I</code>​ は情報、​<code>P</code>​ は本番環境データ、​<code>T</code>​ はテストデータ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchOutputEdiMimeType="​APPLICATION_PLAIN​"/"​APPLICATION_EDIX12​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージに設定する、出力の MIME タイプ (デフォルトの ​<code>application/plain</code>​ または X12 固有の代替方法 ​<code>application/edi-x12</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchInterchangeNumberKey=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアのインターチェンジ番号キー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchGroupNumberKey=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアのグループ番号キー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchTransactionNumberKey=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オブジェクトストアのトランザクション番号キー名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchEnforceLengthLimits="TRUE"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最小長と最大長を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">batchTruncateExceedingMaxLength="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最大長に切り捨てます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceCodeSetValidationsBatch="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Write Batch</strong>​ 操作にコードセット検証を適用します。</p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/x12-edi-connector/2.15/x12-edi-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)