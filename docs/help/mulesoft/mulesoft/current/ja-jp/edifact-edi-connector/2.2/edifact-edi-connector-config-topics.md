---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8aa2845fb260c02cc682c8417b74c447ee22b97e3ff8450dad629c25ffd41bfb
title: EDIFACT EDI Connector 2.2 -スキーマの設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.2/edifact-edi-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e541571ea4626f4b1a639cfabfe98177094fcb1b7f1c303ad59f1eff27d85704
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.2"
latest: false
---
# EDIFACT EDI Connector 2.2 -スキーマの設定 - Mule 4

すべての定義済みの EDIFACT メッセージに対するスキーマの標準バージョンとサポートされるバージョンがこのコネクタに付属します。実装規定が標準とは異なる場合、スキーマを作成し、メッセージを記述することができます。

## [](#スキーマの場所の設定)スキーマの場所の設定

Anypoint Studio でスキーマを設定する手順は、次のとおりです。

1. **\[Configuration XML (設定 XML)\]**​ をクリックして、XML ビューに切り替えます。
2. ドキュメント種別ごとに [ma\[edi:schema](http://edischema)\>+\`​ 要素を追加することで、すべてのスキーマのリストが含まれるように EDIFACT EDI 設定を変更します。

```xml
<edifact-edi:config name="EDIFACT_EDI__Configuration" identKeys="true" doc:name="EDIFACT EDI: Configuration">
  <edifact-edi:schemas>
    <edifact:schema value="/edifact/d96a/ORDERS.esl"/>
  </edifact-edi:schemas>
</edifact-edi:config>
```

Studio で EDIFACT EDI のグローバル要素を作成したら、スキーマと操作を設定します。

### [](#xml-での設定オプション)XML での設定オプション

Studio 設定に含まれるすべての値を XML で直接設定できます。

一般パラメーターでは、送信と受信の両方のドキュメント処理を制御します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schemas=値のリスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタで使用できるスキーマパスのリスト。各パスでファイルシステムまたは ​<code>classpath</code>​ のどちらかを使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">stringSubstitutionChar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">構文レベル UNOA または UNOB を使用する場合に文字列値内の無効な文字を置き換えるために使用する置き換え文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">separatorUsage="​USE_DEFAULTS​" "​USE_SPECIFIED_FOR_WRITES​" "​USE_SPECIFIED_FOR_ALL​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">区切り文字またはリリース文字をメッセージのデフォルトとして使用するための仕様。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">dataSeparator="+"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素の区切り文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">componentSeparator=":"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネント要素の区切り文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">repetitionSeparator="*"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">segmentTerminator="'"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">releaseCharacter="?"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リリース文字。</p></td>
</tr>
</tbody>
</table>

## [](#セルフ-id-パラメーター)セルフ ID パラメーター

これらのパラメーターを使用して、取引パートナーリレーションの自分側を識別します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdSelf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule インターチェンジ送信者または受信者 ID (UNB2.1/UNB3.1)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierSelf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ送信者または受信者 ID 修飾子 (UNB2.2/UNB3.2)。</p></td>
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
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションのパートナーインターチェンジ送信者または受信者 ID (UNB2.1/UNB3.1)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーインターチェンジ送信者または受信者 ID 修飾子 (UNB2.2/UNB3.2)。</p></td>
</tr>
</tbody>
</table>

## [](#エラー条件のパーサーパラメーター)エラー条件のパーサーパラメーター

これらのパラメーターでパーサー操作と、受信メッセージを拒否するエラー条件の種別を制御します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceValueRepeats="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceReadCharacters="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read 操作の有効な文字を適用します。構文レベル ​<code>UNOA</code>​ および ​<code>UNOB</code>​ を使用する場合にのみ適用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">allowUnknownSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内の不明なセグメントを許可します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceSegmentOrder="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメント順序を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">allowUnusedSegments="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内で ​<code>Unused</code>​ としてマークされたセグメントを許可します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceSegmentRepeats="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメントの反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receiveEncodingOverride="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信メッセージで使用する Java 文字エンコード。これは受信 UNB を上書きします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueInterchanges="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のインターチェンジ制御参照を要求します (UNB.5 など)。デフォルトの動作では、以前に処理されたインターチェンジ番号が記録され、同じパートナーからの重複するインターチェンジ番号が拒否されます。この番号はインターチェンジの送信者および受信者 ID から派生します。​<code>false</code>​ に設定すると、受信したインターチェンジの処理を続行でき、アプリケーションフローに従って番号が追跡され、適切に管理されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueMessages="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したメッセージのグローバルで一意のメッセージ参照番号 (UNH.1) を適用します。デフォルトでは、メッセージ参照番号は特定のインターチェンジ内でのみ一意である必要があります。​<code>true</code>​ に設定すると、同じパートナーおよびアプリケーションから受信したすべてのインターチェンジでメッセージ参照番号が一意であることが要求されます。この番号はインターチェンジの送信者および受信者 ID から派生します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">daysToStore="30"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意性を確認するためにインターチェンジ、グループ、およびメッセージ番号を保存する最小日数。</p></td>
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
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">characterEncoding="​ASCII_B​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの書き込みで使用する文字エンコード。各 EDIFACT 構文バージョンで 1 つ定義されている必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendSyntaxVersion="VERSION4"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージの構文バージョン。送信と受信の DataSense メタデータ内のサービスセグメントおよび CONTRL 肯定応答メッセージ構造で使用するデータ構造を決定するために使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lineEnding="NONE" "LF" "CRLF" "CR"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。セグメント間に行末を追加して、出力メッセージテキストを読みやすくします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alwaysSendUNA="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNA サービスセグメントを常に送信します。構文の区切り文字が、使用中の構文バージョンと文字エンコードの両方のデフォルトに一致しない場合にのみ、UNA がインターチェンジに含まれます。​<code>true</code>​ に設定すると、UNA は常に送信されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceWriteCharacters="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Write 操作の有効な文字を適用します。これは、構文レベル ​<code>UNOA</code>​ および ​<code>UNOB</code>​ を使用する場合に適用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendUniqueMessageNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のメッセージ参照番号を送信します (UNH.1)。​<code>false</code>​ (デフォルト) では、メッセージ参照番号は各インターチェンジ内で順次割り当てられ、異なるインターチェンジで再利用されます。​<code>true</code>​ では、同じパートナーに送信されたすべてのインターチェンジで一意のトランザクションセット番号が割り当てられます。この番号はインターチェンジの送信者および受信者 ID から派生します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialInterchangeReference="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージで使用する初期インターチェンジ制御参照。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">initialMessageReference="1"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージで使用する初期メッセージ参照番号。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requestAcks="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">肯定応答要求項目を使用して、送信インターチェンジの肯定応答を要求します (UNB.9)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">testIndicator=""</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信インターチェンジで使用するテストインジケーター桁 (UNB.11)。デフォルトではインターチェンジはテストとして送信されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">useSuppliedValues="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御セグメント識別子 (​<code>UNB</code>​ や ​<code>UNZ</code>​ セグメントなど) について独自のデータ値を選択するか、指定された値を使用します。​<code>false</code>​ では、書き込むときに必ず制御番号を生成するため、値を選択することができます。</p></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)