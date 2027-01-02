---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 085321e4472462add01d5d2ae2e82d229b50534dd26347936668eb50d5fd14db
title: EDIFACT EDI Connector
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/edifact-edi-connector/2.1/index.md
canonical_url: https://docs.mulesoft.com/jp/edifact-edi-connector/2.1/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d28e840f2a6745d46b38b6217d219a43bbaccc0bf78c10344cf0f130eaa882c8
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.1"
latest: false
---
# EDIFACT EDI Connector

サポートカテゴリ: [Premium](https://www.mulesoft.com/legal/versioning-back-support-policy#anypoint-connectors)

EDIFACT EDI Connector v2.1.1

EDIFACT EDI Connector を使用すると、リストとマップを使用して、DataWeave 互換の表現との間で EDIFACT メッセージを変換できます。 このコネクタは、すべての標準メッセージ用に提供されているスキーマ定義と共に EDIFACT バージョン D.00A、D.00B、D.01A、D.01B、D.01C、D.02A、D.02B、D.03A、D.03B、D.04A、D.04B、D.05A、D.05B、D.06A、D.06B、D.07A、D.07B、D.08A、D.08B、D.09A、D.09B、D.10A、D.10B、D.11A、D.11B、D.12A、D.12B、D.13A、D.13B、D.14A、D.14B、D.15A、D.15B、D.93A、D.95B、D.96A、D.97A、D.98A、D.98B、D.99A、D.99B をサポートします。

## [](#前提条件)前提条件

このドキュメントは、読者が EDIFACT、Mule、Anypoint Connector、Anypoint Studio、Mule フロー、Mule グローバル要素に精通していることを前提としています。

互換性情報については、リリースノートを参照してください。リリースノートへのリンクは、このドキュメントの「関連情報」セクションに含まれます。

本番環境で EDIFACT EDI Connector を使用するには、Anypoint B2B 用の MuleSoft ライセンスを購入している必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">EDIFACT EDI Connector は最大 15 MB のファイルをサポートし、メモリ要件は約 40 対 1 です。たとえば、1 MB のファイルは処理に最大 40 MB のメモリを必要とするため、大きい EDIFACT ファイルに対する TPS のニーズと組み合わせてこのメモリ要件を考慮することが重要です。これは正確な数値ではありません。この値は、マッピング命令の複雑さによって異なる可能性があります。</td></tr></tbody></table>

## [](#このコネクタの新機能)このコネクタの新機能

EDIFACT EDI Connector 2.x では、EDIFACT EDI Connector 1.x で実装されたものについて、設定と処理にいくつかの変更が加えられます。

- EDIFACT EDI Connector 1.x では、標準の 1 つのバージョンからのメッセージのみがサポートされました。Mule 4 EDIFACT EDI Connector 2.x では、標準の複数のバージョンからのメッセージがサポートされます。メッセージヘッダー (UNH セグメント) データ内のバージョン情報を使用して標準バージョンを識別し、メッセージ識別子により特定のスキーマが決まります。
- 読み取りおよび書き込み操作で ID パラメーターが使用されなくなりました。書き込み操作に渡す実際のメッセージデータ内ですべてのパラメーター値を設定できます。
- データが出力ストリームに書き込まれる前に、書き込まれるすべてのメッセージがチェックされ、エラーがないかどうかが確認されます。
- ドキュメント化されていなかった、EDIFACT EDI Connector 1.x の「デフォルト」のスキーマ設定が EDIFACT EDI Connector 2.x で正式にサポートされるようになりました。設定でスキーマが参照されていない場合、メッセージごとに標準バージョンのスキーマがクラスパスから検索され、読み取りと書き込みで使用されます。これを行う場合、メタデータをメッセージデータ構造で使用することはできません。設計時に実際のメッセージが不明なためです。

## [](#anypoint-studio-7-でこのコネクタをインストールする方法)Anypoint Studio 7 でこのコネクタをインストールする方法

1. Anypoint Studio で、Studio タスクバーの Exchange アイコンをクリックします。
2. Anypoint Exchange で \[Login (ログイン)\] をクリックします。
3. コネクタを検索して \[Install (インストール)\] をクリックします。
4. 画面の指示に従ってコネクタをインストールします。

Studio の更新がある場合、右下隅にメッセージが表示されます。メッセージをクリックすると、更新をインストールできます。

EDIFACT EDI Connector 2.0.0 を使用するようにデフォルトの Anypoint 設定を変更する必要があります。

## [](#スキーマの作成方法)スキーマの作成方法

実装規定が標準とは異なる場合、スキーマを作成し、実装に従ってメッセージを記述することができます。すべての定義済みの EDIFACT メッセージに対するスキーマの標準バージョンとサポートされるバージョンがディストリビューションに含まれます。

### [](#edi-スキーマ言語について)EDI スキーマ言語について

EDIFACT EDI Module では、ESL (EDI スキーマ言語) と呼ばれる YAML 形式を使用して EDI スキーマを表します。基本 ESL は、構造 (EDIFACT 用語のメッセージ)、グループ、セグメント、複合、および要素の観点で、EDI メッセージの構造を定義します。EDIFACT バージョン d00a、d00b、d01a、d01b、d01c、d02a、d02b、d03a、d03b、d04a、d04b、d05a、d05b、d06a、d06b、d07a、d07b、d08a、d08b、d09a、d09b、d10a、d10b、d11a、d11b、d12a、d12b、d13a、d13b、d14a、d14b、d15a、d15b、d93a、d95b、d96a、d97a、d98a、d98b、d99a、d99b の ESL が含まれます。

オーバーレイスキーマを定義することで、データに合わせて EDIFACT スキーマ定義をカスタマイズできます。オーバーレイスキーマは特別な形式の ESL です。これを使用すると、ユーザー固有の規定を使用してベーススキーマ (EDIFACT D.98B ORDERS スキーマなど) を変更できます。標準で定義されている構造を使用する場合、オーバーレイスキーマは不要ですが、ほとんどの EDI 交換の実装規定でベース定義が変更されています。

独自のスキーマを最初から定義したり、ベース EDIFACT スキーマ定義をコピーしてデータに合わせて編集したりできます。詳細は、​[「EDI スキーマ言語リファレンス」](#1.0@partner-manager::edi-schema-language-reference.adoc)​を参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>YAML では、リストとキー-値ペアのセットの組み合わせが使用されます。必須項目が存在する場合、値の順序は重要ではありません。数字で構成される可能性があっても文字列として解釈するように意図される値は、引用符 (単一引用符または二重引用符) で囲みます (そうしないと、YAML パーサーは値を数値として処理するため)。インデントを使用して、リストのネストを示します。</p>
</div>
<div class="paragraph">
<p>読みやすくすることを目的として、ここで示している ESL 構造では、同じ定義の一部であるリストの前に、すべての簡単なキー-値ペアを定義しています。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#オーバーレイスキーマを使用して実装規定を定義する方法)オーバーレイスキーマを使用して実装規定を定義する方法

実装規定に従ってスキーマを指定するには、次の手順に従います。

1. カスタマイズするベーススキーマをインポートするオーバーレイスキーマを作成します (例: EDIFACT 005010 850)。
2. セグメントの使用方法、位置、グループ、および数に関する全体的な構造をカスタマイズします。
3. 使用方法や数など、セグメントをカスタマイズします。

オーバーレイスキーマの構造は​[完全なスキーマ定義](#1.0@partner-manager::edi-schema-language-reference.adoc)​とよく似ていますが、オーバーレイスキーマでは、スキーマ構造のすべての詳細が提供される代わりに、変更のみがリストされます。オーバーレイスキーマでは、実装規定をどのように使用するかを特定の取引パートナーと共に特定し、標準を拡張およびカスタマイズします。

次の例は、基本の EDIFACT D.98B ORDERS メッセージ定義を変更するオーバーレイスキーマの例の開始部分を示しています。この例では、PAI セグメントをカスタマイズし、それが未使用であることを指定しています。これにより、PAI セグメントは Anypoint Studio のマッピング構造に表示されなくなります。

```yaml
form: EDIFACT
version: 'd98b'
imports: [ '/edifact/d98b/ORDERS.esl' ]
structures:
- idRef: 'ORDERS'
  name: Purchase Order
  heading:
  - { idRef: 'PAI', position: '0040', usage: U }
```

### [](#構造オーバーレイ)構造オーバーレイ

構造オーバーレイでは、EDIFACT メッセージのベーススキーマ定義への変更の詳細を記述します。ほとんどの場合、この変更では、ベース定義内のセグメントまたはグループを未使用としてマークするという形式が使用されますが、使用方法または反復数の変更が許可されます。

構造オーバーレイで使用される形式を次に示します。

```yaml
- idRef: 'ORDERS'
  heading:
  - { idRef: 'PAI', position: '0040', usage: U }
  - { idRef: 'IMD', position: '0060', usage: U }
  - groupIdRef: 'Segment group 15'
    position: '0560'
    items:
    - { idRef: 'HAN', position: '0570', usage: U }
    - { idRef: 'MEA', position: '0580', usage: U }
    - { idRef: 'FTX', position: '0590', usage: U }
```

この例内の変更では、標準の ORDERS 見出しの PAI および IMD セグメントと、Segment group 15 内の選択したいくつかのセグメントを未使用にすることを指定しています。

構造レベルのキー-値ペアを次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>idRef</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>変更するメッセージの ID。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージ名 (省略可能)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>heading (見出し)、detail (詳細)、summary (概要)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>構造の各セクション内のセグメントおよびグループの変更のリスト。これらは省略可能であり、該当のセクションに変更がある場合にのみそれぞれが使用されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

構造の各セクション (heading、detail、summary) のセグメント変更のリストはすべて同じ構造を使用します。リスト内の各項目はセグメント参照またはグループ定義です。セグメント参照はコンパクト YAML 構文を使用して示されます。この構文では、各参照の値は、中括弧で囲まれたカンマ区切りのキー-値ペアとして提供されます。

次の値があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>idRef</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>参照されるセグメント ID。これは省略可能で、指定された場合は検証されますが、それ以外の場合は無視されます。position (位置) の値を使用して、セクション内のセグメントを一意に識別します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>position (位置)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージセクション内のセグメントの位置。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usage (使用方法)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用方法コード。必須 (Mandatory) を表す M、省略可能 (Optional) を表す O、条件付き (Conditional) を表す C、未使用 (Unused) を表す U を使用できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>count (数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最大反復数の値。数値、または任意の反復数を意味する特別な値「​<code>&gt;1</code>​」を使用できます。
[count (数)] の値は省略可能です。値を指定しない場合、ベース定義の値が使用されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

グループオーバーレイは、キー-値ペアが個別の行に含まれる拡張形式で示されます。

グループ定義内の値を次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>groupIdRef</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>参照されるグループ ID。このキーは省略可能で、指定された場合は検証されますが、それ以外の場合は無視されます。position (位置) の値を使用して、セクション内のグループを一意に識別します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>position (位置)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージセクション内のセグメントの位置。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usage (使用方法)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用方法コード。必須 (Mandatory) を表す M、省略可能 (Optional) を表す O、条件付き (Conditional) を表す C、未使用 (Unused) を表す U を使用できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>count (数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最大反復数の値。数値、または任意の反復数を意味する特別な値「​<code>&gt;1</code>​」を使用できます。
[count (数)] の値は省略可能です。値を指定しない場合、ベース定義の値が使用されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>items (項目)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>グループを構成するセグメント (およびネストされている可能性のあるグループ) のリスト。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#セグメントオーバーレイ)セグメントオーバーレイ

セグメントオーバーレイでは、ベーススキーマ定義の変更の詳細を記述します。ほとんどの場合、この変更では、ベース定義内の要素または複合を未使用としてマークするという形式が使用されますが、使用方法または反復数の変更が許可されます。

セグメントオーバーレイの例:

```yaml
segments:
- { idRef: FTX, trim: 20 }
- idRef: LIN
  items:
  - { position: 40, usage: U }
- { idRef: ALC, trim: 30 }
- idRef: PCI
  items:
  - { position: 20, usage: U }
  - { position: 40, usage: U }
```

上の例では、切り捨てのみを含むセグメント変更のコンパクト形式を使用していますが、個々の値の変更は拡張形式で表されています。他のすべての YAML の例と同様に、この 2 つの形式は実際には同等であり、区別なく使用できます。

セグメントオーバーレイ内のキー-値ペアを次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>idRef</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セグメント識別子。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>trim</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セグメント内の切り取り位置。つまり、この位置以降のすべての値は未使用としてマークされます (省略可能)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>items (項目)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>個々の値の変更のリスト。</p>
</div></div></td>
</tr>
</tbody>
</table>

この項目リストは、セグメント内の値を位置によって参照します。この参照の値を次に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>position (位置)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セグメント内の値の位置。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>name (名前)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セグメント内の値の名前 (省略可能。指定しない場合はベース定義の値を使用)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>usage (使用方法)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用方法コード。必須 (Mandatory) を表す M、省略可能 (Optional) を表す O、条件付き (Conditional) を表す C、未使用 (Unused) を表す U を使用できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>count (数)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最大反復数の値。数値、または任意の反復数を意味する特別な値「​<code>&gt;1</code>​」を使用できます。
[count (数)] の値は省略可能です。値を指定しない場合、ベース定義の値が使用されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#edifact-スキーマの場所を特定する方法)EDIFACT スキーマの場所を特定する方法

コネクタを使用するには、プロジェクト内のスキーマの場所を認識しておく必要があります。標準の EDIFACT スキーマを使用し、何もカスタマイズしていない場合、スキーマの場所は ​`/edifact/{version}/{message}.esl`​ のパターンに従います。したがって、ORDERS メッセージの D.98B バージョンの場合、スキーマの場所は「/edifact/d98b/ORDERS.esl」になります。

1 つ以上のカスタムスキーマを使用している場合、それらを ​`src/main/resources`​ の下に配置し、このディレクトリを基準とする相対的な場所を参照する必要があります。 たとえば、ORDERS スキーマ (オーバーレイまたはフル) を「src/main/resources/mypartner/ORDERS.esl」に配置した場合、スキーマの場所は ​`/mypartner/ORDERS.esl`​ になります。

## [](#anypoint-studio-7-で-mule-プロジェクトを作成する方法)Anypoint Studio 7 で Mule プロジェクトを作成する方法

コネクタをインストールし、(必要に応じて) スキーマをカスタマイズしたら、コネクタの使用を開始できます。実装規定ごとに個別の設定を作成します。

1. キャンバスの下部にある \[Global Elements (グローバル要素)\] タブをクリックし、\[Create (作成)\] をクリックします。
2. \[Choose Global Type (グローバル種別の選択)\] ウィザードで \[EDIFACT EDI: Configuration (EDIFACT EDI: 設定)\] を見つけて選択し、\[OK\] をクリックします。
3. \[OK\] をクリックして、グローバルコネクタ設定を保存します。
4. Studio の \[Message Flow (メッセージフロー)\] タブに戻ります。

以降のセクションで説明するように、\[Global Element Properties (グローバル要素のプロパティ)\] の各タブを設定します。

### [](#general-一般-タブについて)\[General (一般)\] タブについて

![\[General (一般)\] タブのプロパティ](_images/edifact-edi-general.jpg)

\[General (一般)\] タブでは、EDIFACT メッセージの読み取りと書き込みに関する設定を定義できます。

- 使用するメッセージ構造のスキーマ定義のリストを手動で作成するか、編集します。
- 文字列置き換え文字。文字列データ内の無効な文字を置き換えるために使用します。
- 区切り文字の使用方法。指定した値を書き込みのみのデフォルトとして使用するか、書き込みだけでなく読み取りのデフォルトとしても使用するか。
- データ要素のデフォルトの区切り文字。
- コンポーネント要素のデフォルトの区切り文字。
- 反復のデフォルトの区切り文字。
- セグメントのデフォルトの終端文字。
- デフォルトのリリース文字。

### [](#identity-id-タブについて)\[Identity (ID)\] タブについて

![\[Identity (ID)\] タブのプロパティ](_images/edifact-edi-identity.jpg)

\[Identity (ID)\] タブでは、EDIFACT EDI Connector 設定内にある自分側と取引パートナー側のインターチェンジヘッダー (UNB) 識別子の値を設定できます。このすべての値は省略可能です。いずれかが設定されている場合、その値は、入力メッセージの読み取り時に検証されます。また、出力メッセージの書き込み時に出力データに値が指定されていない場合、デフォルトとして使用されます。

設定可能な値は、Mule アプリケーションと取引パートナーのインターチェンジ ID 修飾子とインターチェンジ ID です。Mule の値は、受信メッセージの受信者項目 (UNB3.1/UNB3.2) を特定し、送信メッセージの送信者項目 (UNB2.1/UNB2.2) に入力されます。

### [](#parser-パーサー-タブについて)\[Parser (パーサー)\] タブについて

![\[Parser (パーサー)\] タブのプロパティ](_images/edifact-edi-parser.jpg)

必要に応じて受信メッセージのパーサー検証を制御する以下のオプションを設定できます。

- 受信値の最小長と最大長を適用します。
- 受信値の反復数制限を適用します。
- UNOA/UNOB 構文レベルの有効な文字を適用します。
- メッセージ内の不明なセグメントを許可します。
- メッセージ内のセグメント順序を適用します。
- メッセージ内で「未使用」としてマークされたセグメントを許可します。
- メッセージ内のセグメントの反復数制限を適用します。

その他のパーサーオプションでは以下のことができます。

- 受信メッセージの文字エンコードを上書きします。
- 一意のインターチェンジ制御参照を要求します (UNB.5)。
- グローバルで一意のメッセージ参照番号を要求します (UNH.1)。
- ユニーク性を確認するためのインターチェンジおよびメッセージ番号を保存する最小日数を設定します。

### [](#writer-ライター-タブについて)\[Writer (ライター)\] タブについて

![\[Writer (ライター)\] タブのプロパティ](_images/edifact-edi-writer.jpg)

メッセージを書き込むための設定。

- メッセージの書き込みで使用する文字エンコードを設定します。文字エンコードは EDIFACT 構文バージョンで定義する必要があります。
- 構文バージョンを設定します (UNB1.2)。
- 出力を読みやすくするように、セグメント間に書き込まれる行末を有効にします。
- UNA サービスセグメントを常に送信します (通常は、非標準の区切り文字を使用する場合にのみ送信されます)。
- UNOA および UNOB 構文レベルの有効な文字を適用します。
- 肯定応答要求項目を使用して、送信インターチェンジの肯定応答を要求します (UNB.9)。
- 送信インターチェンジで使用するテストインジケーター桁を設定します (UNB.11)。
- 制御セグメント情報 (制御番号など) について指定された値を使用するかどうか。
- 出力の MIME タイプのデフォルト ​`application/plain`​ を使用するか、EDIFACT 固有の代替方法 ​`application/edifact`​ を使用するか。

## [](#例-edifact-studio)例: EDIFACT Studio

次のフローをプロジェクトの XML に読み込むことができます。

![マッピングフローの図](/mulesoft/current/ja-jp/edifact-edi-connector/2.1/_images/edifact-edi-mapping-flow.jpg)

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
xmlns:edifact="http://www.mulesoft.org/schema/mule/edifact"
xmlns:http="http://www.mulesoft.org/schema/mule/http"
xmlns="http://www.mulesoft.org/schema/mule/core"
xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core
http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/http
http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/edifact
http://www.mulesoft.org/schema/mule/edifact/current/mule-edifact.xsd
http://www.mulesoft.org/schema/mule/ee/core
http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd">
  <http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config">
    <http:listener-connection host="localhost" port="8081" />
  </http:listener-config>
  <edifact:config name="EDIFACT_EDI_Config" doc:name="EDIFACT EDI Config"
    interchangeIdSelf="mule"
    interchangeIdQualifierSelf="ZZZ"
    interchangeIdPartner="partner"
    interchangeIdQualifierPartner="ZZZ">
    <edifact:schemas>
      <edifact:schema value="/edifact/d96a/ORDERS.esl"/>
      <edifact:schema value="/edifact/d99b/CUSRES.esl"/>
    </edifact:schemas>
  </edifact:config>
  <flow name="edifactmappingFlow">
     <http:listener doc:name="Listener" config-ref="HTTP_Listener_config" path="/map" />
     <edifact:read doc:name="Read" config-ref="EDIFACT_EDI_Config"/>
     <ee:transform doc:name="Transform Message">
       <ee:message >
         <ee:set-payload ><![CDATA[%dw 2.0
output application/java
---
{
    Messages: {
        D96A: {
            ORDERS: payload.Messages.D96A.ORDERS
        }
    }
}]]></ee:set-payload>
       </ee:message>
     </ee:transform>
     <edifact:write doc:name="Write" config-ref="EDIFACT_EDI_Config"/>
  </flow>
</mule>
```

### [](#xml-での設定オプション)XML での設定オプション

Studio 設定に含まれるすべての値を XML で直接設定できます。

一般パラメーターでは、送信と受信の両方のドキュメント処理を制御します (すべてが省略可能であり、デフォルト値は次に示すとおりです)。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Visual Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">schemas=値のリスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタで使用するスキーマのパスのリスト。ファイルシステムまたはクラスパスのどちらかのパスを使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">stringSubstitutionChar</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">構文レベル UNOA または UNOB を使用する場合、文字列値内の無効な文字を置き換えるために使用する置き換え文字。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">separatorUsage="​USE_DEFAULTS​" "​USE_SPECIFIED_FOR_WRITES​" "​USE_SPECIFIED_FOR_ALL​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージのデフォルトとしての、指定した区切り文字/リリース文字の使用方法。</p></td>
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

セルフ ID パラメーターでは、取引パートナーリレーションの自分側を必要に応じて識別できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Visual Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdSelf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule インターチェンジ送信者/受信者 ID (UNB2.1/UNB3.1)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierSelf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジ送信者/受信者 ID 修飾子 (UNB2.2/UNB3.2)。</p></td>
</tr>
</tbody>
</table>

パートナー ID パラメーターでは、パートナーを必要に応じて識別できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Visual Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションのパートナーインターチェンジ送信者/受信者 ID (UNB2.1/UNB3.1)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">interchangeIdQualifierPartner</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーインターチェンジ送信者/受信者 ID 修飾子 (UNB2.2/UNB3.2)。</p></td>
</tr>
</tbody>
</table>

パーサーパラメーターでは、パーサー操作と、受信メッセージの拒否の原因となるエラー条件の種別を制御します (すべてが省略可能であり、デフォルト値は次に示すとおりです)。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Visual Studio オプション</th>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取りで有効な文字を適用します (構文レベル UNOA および UNOB を使用する場合にのみ適用されます)。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内で「未使用」としてマークされたセグメントを許可します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceSegmentRepeats="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ内のセグメントの反復数制限を適用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receiveEncodingOverride="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信メッセージで使用する Java 文字エンコード (受信 UNB を上書きします)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueInterchanges="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のインターチェンジ制御参照を要求します (UNB.5)。デフォルトの動作では、以前に処理されたインターチェンジ番号が記録され、同じパートナー (インターチェンジの送信者および受信者 ID により判別) からの重複するインターチェンジ番号が拒否されます。false の場合、代わりに、受信したインターチェンジの処理の続行が許可され、インターチェンジはアプリケーションフローに従い、番号が追跡され、適切に処理されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">requireUniqueMessages="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">受信したメッセージのグローバルで一意のメッセージ参照番号 (UNH.1) を適用します。デフォルトでは、メッセージ参照番号は特定のインターチェンジでのみ一意である必要があります。true の場合、代わりに、同じパートナーおよびアプリケーション (インターチェンジの送信者および受信者 ID により判別) から受信したすべてのインターチェンジにわたってメッセージ参照番号が一意であることが要求されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">daysToStore="30"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユニーク性を確認するためのインターチェンジ、グループ、およびメッセージ番号を保存する最小日数。</p></td>
</tr>
</tbody>
</table>

書き換えパラメーターでは、書き換え操作を制御します (すべてが省略可能であり、デフォルト値は次に示すとおりです)。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">XML 値</th>
<th class="tableblock halign-left valign-top">Visual Studio オプション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">characterEncoding="​ASCII_B​"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの書き込みで使用する文字エンコード (EDIFACT 構文バージョンで定義されたものである必要があります)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendSyntaxVersion="VERSION4"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">送信メッセージの構文バージョン。送信と受信の DataSense メタデータ内のサービスセグメントおよび CONTRL 肯定応答メッセージ構造で使用するデータ構造を決定するためにも使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">lineEnding="NONE" "LF" "CRLF" "CR"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメント間に追加する行末。デフォルトは NONE。これにより、セグメント間に行末を追加して、出力メッセージテキストを読みやすくすることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">alwaysSendUNA="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNA サービスセグメントを常に送信します。デフォルト設定の false では、構文の区切り文字が、使用中の構文バージョンと文字エンコードのデフォルトに一致しない場合にのみ、UNA がインターチェンジに含まれます。true に設定した場合、UNA は常に送信されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">enforceWriteCharacters="true"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">書き込みで有効な文字を適用します (構文レベル UNOA および UNOB を使用する場合にのみ適用されます)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sendUniqueMessageNumbers="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意のメッセージ参照番号を送信します (UNH.1)。デフォルトでは、メッセージ参照番号は各インターチェンジ内で順次割り当てられ、別のインターチェンジで再利用されます。true の場合、代わりに、同じパートナー (インターチェンジの送信者および受信者 ID により判別) に送信されたすべてのインターチェンジにわたって一意のトランザクションセット番号が割り当てられます。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">送信インターチェンジで使用するテストインジケーター桁 (UNB.11)。デフォルトでは、インターチェンジはテストとして送信されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">useSuppliedValues="false"</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">制御セグメント識別子 (UNB や UNZ セグメントなど) について独自のデータ値を選択するか、指定された値を使用します。デフォルトの動作では、書き込むときに必ず制御番号を生成するため、代わりに選択した値を使用することができます。</p></td>
</tr>
</tbody>
</table>

## [](#スキーマの場所を設定する方法)スキーマの場所を設定する方法

Anypoint Studio XML ビューでスキーマの場所を設定できます。

Anypoint Studio で、\[Configuration XML (設定 XML)\] をクリックして XML ビューに切り替えて、各ドキュメント種別の [ma\[edi:schema](http://edischema)\>+\`​ 要素を追加することで、含めたいすべてのスキーマのリストが含まれるように EDIFACT EDI 設定を変更します。

```xml
<edifact-edi:config name="EDIFACT_EDI__Configuration" identKeys="true" doc:name="EDIFACT EDI: Configuration">
  <edifact-edi:schemas>
    <edifact:schema value="/edifact/d96a/ORDERS.esl"/>
  </edifact-edi:schemas>
</edifact-edi:config>
```

EDIFACT EDI のグローバル要素を作成したら、スキーマと操作を設定します。

## [](#edifact-メッセージ構造について)EDIFACT メッセージ構造について

コネクタを使用すると、正規の EDI メッセージ構造との間で EDIFACT ドキュメントの読み書きができます。この構造は、DataWeave またはコードを使用して操作できる Java マップおよびリストの階層として表されます。各トランザクションには、上述のように、スキーマで定義された独自の構造があります。

メッセージ自体には以下のキーが含まれます (一部のキーは、以下に示すように、読み取り操作または書き込み操作のどちらかにのみ適用されます)。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Delimiters (省略可能)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージで使用する区切り文字 (読み取り操作で処理された最後のインターチェンジに基づいて設定されます)。書き込み操作に対して設定した場合、これはモジュール設定の値を上書きします。文字列内の文字は位置に基づいて次の順序で解釈されます。(データ要素の区切り文字)、(コンポーネント要素の区切り文字)、(反復の区切り文字)、(セグメントの終端文字)、(リリース文字)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Errors (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">入力全体、または有効なメッセージのないインターチェンジに関連付けられるエラーのリスト。以下の「EDIFACT EDI メッセージの読み取りと検証の方法」セクションの EdifactError 構造の説明を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FunctionalAcksGenerated (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取り操作中にモジュールにより生成された CONTRL 肯定応答メッセージのリスト。肯定応答を送信するには、肯定応答の送信に関する以下のセクションを参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FunctionalAcksToSend (書き込みのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">書き込み操作中にモジュールにより送信される CONTRL 肯定応答メッセージのリスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange (書き込みのみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターチェンジの書き込み時にデフォルトとして使用する UNB インターチェンジヘッダーセグメントの値のマップ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Messages</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">読み取り操作中にモジュールにより読み取られたメッセージ、または書き込み操作中にモジュールにより送信されるメッセージの階層。この最上位キーの値は、キーとしての標準バージョンへのマップです。たとえば、「D96A」の形式で表されます。たとえば、バージョン D96.A の ORDERS および CUSRES メッセージを使用している場合、Messages には 1 つのキー「D96A」へのマップが含まれます。このキーの値は、別のマップになります。このマップには「ORDERS」と「CUSRES」の 2 つのキーがあります。この各キーに個々の ORDERS メッセージおよび CUSRES メッセージのリストが含まれ、それらを後で処理できます。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの詳細セクションからのセグメントまたはループのマップ。値は、最大で 1 回のみ実行されるセグメントまたはループのマップです。反復する可能性のある値には、マップのリストが使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Errors (参照のみ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージに関連付けられたエラーのリスト。(EDI メッセージの読み取りと検証に関する以下のセクションの EdifactError クラスの説明を参照してください)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Heading</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの見出しセクションからのセグメントまたはループのマップ。値は、最大で 1 回のみ実行されるセグメントまたはループのマップです。反復する可能性のある値には、マップのリストが使用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ ID。含まれているメッセージリストのキーに一致する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Interchange</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNB インターチェンジヘッダーセグメントの値のマップ。メッセージの読み取り時に、このマップは、囲んでいるインターチェンジからの実際のデータになります (インターチェンジ内のすべてのメッセージからリンクされた 1 つのマップ)。メッセージの書き込み時に、この値を使用して、囲んでいるインターチェンジを作成します (実際のマップが同じかどうかに関係なく、同じインターチェンジ値を持つメッセージを 1 つのインターチェンジに集めます)。このマップで入力されていない値は、デフォルトでメッセージレベルのインターチェンジマップからの値になります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MessageHeader</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">UNH メッセージヘッダーセグメントの値のマップ。これにより、読み取り操作の実際のヘッダーデータが提供され、書き込み操作の設定の上書きを提供できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージ名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">概要</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージの概要セクションからのセグメントまたはループのマップ。値は、最大で 1 回のみ実行されるセグメントまたはループのマップです。反復する可能性のある値には、マップのリストが使用されます。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">UNB インターチェンジヘッダーセグメントの値のマップ。受信処理で生成された機能肯定応答の場合、このマップは、交換された送信者と受信者の ID コンポーネント (UNB2.1/UNB2.2 および UNB2.1/UNB3.2) を持つ、含まれているインターチェンジのデータのコピーになります。メッセージの書き込み時に、この値を使用して、囲んでいるインターチェンジを作成します (実際のマップが同じかどうかに関係なく、同じインターチェンジ値を持つメッセージを 1 つのインターチェンジに集めます)。このマップで入力されていない値は、デフォルトでメッセージレベルのインターチェンジマップからの値になります。</p></td>
</tr>
</tbody>
</table>

## [](#edifact-edi-メッセージの読み取りと検証の方法)EDIFACT EDI メッセージの読み取りと検証の方法

1. EDIFACT メッセージを読み取るには、EDIFACT EDI のパレットを探し、EDIFACT Read 操作をフローにドラッグします。
2. プロパティビューに移動し、上で作成したコネクタ設定を選択して、Read 操作を選択します。この操作では、任意のバイトストリームを、EDIFACT スキーマで記述された構造に読み取ります。

EDIFACT Module はメッセージの読み取り時にメッセージを検証します。メッセージ検証では、メッセージ内の実際のメッセージだけでなく、エンベロープセグメント UNB および UNZ の構文とコンテンツを確認します。通常、エラーは記録および蓄積され、CONTRL 肯定応答メッセージでレポートされます。受け入れられたすべてのメッセージは (エラーがなくても、または致命的でないエラーであっても) 渡されて、出力メッセージのマップの一部として処理されます。入力データの読み取りでエラーになると、例外がスローされます。

受信データのマップに入力されたエラーデータは、以下のプロパティを持つ参照のみの JavaBean である EdifactError クラスを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">segment</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーの原因となったセグメントの入力内の開始値 0 のインデックス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">fatal</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">致命的エラーのフラグ。エラーの結果として、関連付けられたメッセージ、グループ、またはインターチェンジが拒否されたことを意味します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">errorCode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDIFACT 構文エラーコード。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">errorText</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーの説明。</p></td>
</tr>
</tbody>
</table>

エラーデータは、データ構造のルートレベルとメッセージレベルの両方で、「Errors」キーを持つ省略可能なリストとして読み取り操作によって返されます。メッセージレベルでは、このリストには、そのメッセージの解析中に発生した致命的でないエラーが含まれます。ルートレベルでは、このリストには、インターチェンジエラーと致命的なメッセージエラーの両方が含まれます。

## [](#edifact-edi-メッセージの書き込み方法)EDIFACT EDI メッセージの書き込み方法

出力メッセージを書き込むには、EDIFACT EDI のパレットを探し、EDIFACT Write 操作をフローにドラッグします。書き込み操作への入力として上で定義されている構造に従って、出力 EDIFACT EDI メッセージを作成します。書き込み操作で致命的なエラーが見つからない場合、通常のフローが続行されます。それ以外の場合、エラーを記述する例外がスローされます。

## [](#機能肯定応答の送信方法)機能肯定応答の送信方法

生成された機能肯定応答 (CONTRL メッセージ) を送信する方法は、読み取り操作中に生成された肯定応答にトランザクションを設定することを除いて、他の EDI メッセージを書き込む方法と同じです。

次に例を示します。

![肯定応答フローの図](/mulesoft/current/ja-jp/edifact-edi-connector/2.1/_images/edifact-edi-ack-flow.jpg)

```xml
<edifact-edi:read config-ref="EDIFACT_EDI__Configuration" doc:name="Read EDI Doc"/>
  ...
<dw:transform-message doc:name="Create Outgoing Acks Message">
    <dw:set-payload><![CDATA[%dw 1.0
%output application/java
---
{
	FunctionalAcksToSend: payload.FunctionalAcksGenerated
}]]></dw:set-payload>
</dw:transform-message>
<edifact-edi:write config-ref="EDIFACT_EDI__Configuration" doc:name="Send Acks"/>
```

生成された機能肯定応答には、元のメッセージの送信者に返信するためのインターチェンジデータがセットアップされているため、送信を行うためにトランザクション内の何かを変更する必要はありません。

## [](#関連情報)関連情報

- [EDIFACT EDI Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/edifact-edi-connector-release-notes)​。
- [EDI スキーマ言語リファレンス](#1.0@partner-manager::edi-schema-language-reference.adoc)​。
- [Anypoint Exchange の EDIFACT EDI Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-edifact-extension/)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)