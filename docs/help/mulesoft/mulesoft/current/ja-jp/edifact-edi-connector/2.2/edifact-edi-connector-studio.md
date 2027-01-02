---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e9a4a4c6af4e7a50b94d64a2e81b65e723591227d9642c5f6004905a34715092
title: Anypoint Studio を使用した EDIFACT EDI Connector 2.2 の設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.2/edifact-edi-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da29848f83650a72e65578640e54732e4ce2fd0e55243dd5e0d03df39b273f9b
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.2"
latest: false
---
# Anypoint Studio を使用した EDIFACT EDI Connector 2.2 の設定 - Mule 4

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [​Mule プロジェクトを作成](#create-mule-project)​します。
2. [​コネクタを Mule プロジェクトに追加](#add-connector-to-project)​します。
3. [​コネクタのフローのソースを設定](#configure-source)​します。
4. [​コネクタ操作をフローに追加](#add-connector-operation)​します。
5. [​コネクタのグローバル要素を設定](#configure-global-element)​します。
6. [​他のコネクタ項目を設定します](#configure-other-fields)​。

このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「EDIFACT EDI リファレンス」](https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

EDIFACT EDI Connector を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`EDIFACT EDI`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[EDIFACT EDI\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 EDIFACT EDI Connector でこのソースを使用するように設定できます。

- HTTP Listener (HTTP リスナー)  
    設定されたホストとポートで要求を受信するたびにフローを開始します。

たとえば、HTTP Listener ソースを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[HTTP\] > \[Listener\]**​ を選択します。
2. **\[Listener\]**​ を Studio キャンバスにドラッグします。
3. **\[Listener (リスナー)\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Path (パス)\]**​ 項目の値を指定します。
5. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内の HTTP Listener ソースのすべてのインスタンスで使用できるグローバル要素を設定します。
6. **\[General (一般)\]**​ タブで、コネクタの接続情報を指定します。
7. **\[TLS\]**​ タブで、必要に応じてコネクタの TLS 情報を指定します。
8. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
10. **\[OK\]**​ をクリックします。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加するときは、そのコネクタで実行するアクションを指定しています。 EDIFACT EDI Connector の操作を追加する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[EDIFACT EDI\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

## [](#configure-global-element)コネクタのグローバル要素を設定する

コネクタを設定する場合、アプリケーション内のそのコネクタのすべてのインスタンスで使用できるグローバル要素を設定します。グローバル要素を設定するには、コネクタが対象の EDIFACT EDI システムにアクセスするために必要な認証ログイン情報を指定する必要があります。

EDIFACT EDI Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    ANT スタイルのプロパティプレースホルダーを含む設定ファイルを参照するか (推奨)、グローバル設定プロパティに認証ログイン情報を入力できます。
4. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略を含む再接続情報を指定します。
5. **\[Test Connection (接続をテスト)\]**​ をクリックして、Mule が指定されたサーバーに接続できることを確認します。
6. **\[OK\]**​ をクリックします。

## [](#configure-other-fields)その他のコネクタ項目の設定

EDIFACT EDI のグローバル要素を設定したら、コネクタの他の省略可能な項目または必須項目を設定します。必須項目は、使用するコネクタ操作によって異なります。

### [](#general-一般-タブ)\[General (一般)\] タブ

**\[General (一般)\]**​ タブを使用して、EDIFACT メッセージの読み取りと書き込みに関する設定を定義します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Schema definitions (スキーマ定義)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ構造で使用するスキーマ定義のリストを手動で作成するか、編集します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Substitution character (置換文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">文字列データ内の無効な文字を置き換えるために使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Separators usage (区切り文字の使用方法)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定した値を書き込みまたは読み取りのデフォルトとして使用するかどうか</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator (データ要素区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素のデフォルトの区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component element separator (コンポーネント要素の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネント要素のデフォルトの区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復のデフォルトの区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator (セグメント終端文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントのデフォルトの終端文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release character (リリース文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトのリリース文字</p></td>
</tr>
</tbody>
</table>

### [](#identity-id-タブ)\[Identity (ID)\] タブ

**\[Identity (ID)\]**​ タブを使用して、EDIFACT EDI Connector 設定内にある自分側と取引パートナー側のインターチェンジヘッダー (UNB) 識別子の値を設定します。設定されている場合、その値は、入力メッセージの読み取り時に検証され、出力メッセージの書き込み時にデフォルトとして使用されます。これは、値出力データが指定されていない場合のみです。

これらの値は、Mule アプリケーションとパートナーに対して設定できます。

- Interchange ID qualifier (インターチェンジ ID 修飾子)
- Interchange ID (インターチェンジ ID)

Mule の値は、受信メッセージの受信者項目 (UNB3.1/UNB3.2) を指定し、送信メッセージの送信者項目 (UNB2.1/UNB2.2) に入力されます。

### [](#parser-パーサー-タブ)\[Parser (パーサー)\] タブ

必要に応じて、受信メッセージのパーサー検証を制御する以下の項目を設定します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の最小長と最大長を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce value repeats (値の反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信値の反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNOA/UNOB 構文レベルの有効な文字を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unknown segments (不明なセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内の不明なセグメントを許可します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment order (セグメント順序を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメント順序を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Allow unused segments (未使用のセグメントを許可)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内で ​<code>Unused</code>​ としてマークされたセグメントを許可します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce segment repeats (セグメントの反復を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメントの反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding override (文字エンコードの上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信メッセージの文字エンコードを上書きします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique interchanges (一意のインターチェンジを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のインターチェンジ制御参照を要求します (UNB.5)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Require unique messages (一意のメッセージを要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グローバルで一意のメッセージ参照番号を要求します (UNH.1)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Store time-to-live (保存の存続期間)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意性を確認するためにインターチェンジおよびメッセージ番号を保存する最小日数を設定します。</p></td>
</tr>
</tbody>
</table>

### [](#writer-ライター-タブ)\[Writer (ライター)\] タブ

**\[Writer (ライター)\]**​ タブを使用して、メッセージの書き込み設定を指定します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Write character encoding (書き込み文字エンコード)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの書き込みで使用する文字エンコードを設定します。文字エンコードは EDIFACT 構文バージョンで定義する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Syntax version (構文バージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">構文バージョンを設定します (UNB1.2)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment line ending (セグメント行末)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力を読みやすくするように、セグメント間に書き込まれる行末を有効にします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always send UNA (UNA を常に送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNA サービスセグメントを常に送信します。これは、非標準の区切り文字を使用する場合にのみ送信されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNOA および UNOB 構文レベルの有効な文字を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Request acknowledgments (肯定応答を要求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">肯定応答要求項目を使用して、送信インターチェンジの肯定応答を要求します (UNB.9)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Test indicator (テストインジケーター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信インターチェンジで使用するテストインジケーター桁を設定します (UNB.11)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Unique message numbers (一意のメッセージ番号)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御セグメント情報 (制御番号など) について指定された値を使用するかどうか</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Initial message reference (初期メッセージ参照)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">出力の MIME タイプのデフォルト ​<code>application/plain</code>​ を使用するか、EDIFACT 固有の代替方法 ​<code>application/edifact</code>​ を使用するか</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御番号キー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御キーとインターチェンジ制御番号のキー-値ペア</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ制御番号キー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ制御キーとトランザクション制御番号のキー-値ペア</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力データに長さ制限を適用するかどうか</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御番号キー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ制御キーとインターチェンジ制御番号のキー-値ペア。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ制御番号キー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ制御キーとメッセージ制御番号のキー-値ペア。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#次のステップ)次のステップ

詳細な設定手順については、​[「スキーマの設定」](https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-config-topics)​を参照してください。

## [](#関連情報)関連情報

- [EDIFACT EDI Connector リファレンス](https://docs.mulesoft.com/jp/edifact-edi-connector/2.2/edifact-edi-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)