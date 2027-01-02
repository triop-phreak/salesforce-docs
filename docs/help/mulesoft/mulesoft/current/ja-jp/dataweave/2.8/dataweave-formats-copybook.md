---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a53889f3072cdb792cb9292ccd0a30c6f96679194469dfa495f51298acf8ca21
title: COBOL コピーブック形式
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dataweave-formats-copybook.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-formats-copybook
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 97e0a7f355c335716e0e7ef4aa92a407678356875b44ce2c7290aac833d7148e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# COBOL コピーブック形式

MIME タイプ: `application/flatfile`

ID: `flatfile`

COBOL コピーブックは、COBOL データファイルのレコードと項目のレイアウトを記述するフラットファイルの種別です。

Transform Message コンポーネントは、COBOL コピーブック形式を処理するための設定を提供します。たとえば、COBOL 定義を Transform Message コンポーネントにインポートしてコピーブック変換で使用できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DataWeave の COBOL コピーブックは最大 15 MB のファイルをサポートし、メモリ要件は約 40 対 1 です。たとえば、1 MB のファイルは処理に最大 40 MB のメモリを必要とするため、大きいコピーブックファイルに対する TPS のニーズと組み合わせてこのメモリ要件を考慮することが重要です。これは正確な数値ではありません。この値は、マッピング命令の複雑さによって異なる可能性があります。</td></tr></tbody></table>

## [](#cobol_metadata)コピーブック定義のインポート

コピーブック定義をインポートすると、Transform Message コンポーネントは、​`schemaPath`​ プロパティで参照できるフラットファイルスキーマに定義を変換します。

コピーブック定義をインポートする方法

1. Studio で Transform コンポーネントの入力ペイロードを右クリックし、​**\[Set Metadata (メタデータを設定)\]**​ を選択して \[Set Metadata Type (メタデータ型を設定)\] ダイアログを開きます。
    
    コピーブック定義をインポートする前に、メタデータ型を定義する必要があります。
2. コピーブックメタデータの名前を入力します (例: `copybook`​)。
3. **\[Type (型)\]**​ ドロップダウンメニューから \[Copybook (コピーブック)\] 型を選択します。
4. コピーブック定義ファイルをインポートします。
5. \[Select (選択)\] をクリックします。
    
    ![コピーブック定義ファイルをインポートするためのメタデータ型の選択インターフェース](/mulesoft/current/ja-jp/dataweave/2.8/_images/copybook-import.png)
    
    Figure 1. コピーブック定義ファイルのインポート

たとえば、次のようなコピーブック定義ファイル (​`mailing-record.cpy`​) があるとします。

       01  MAILING-RECORD.
           05  COMPANY-NAME            PIC X(30).
           05  CONTACTS.
               10  PRESIDENT.
                   15  LAST-NAME       PIC X(15).
                   15  FIRST-NAME      PIC X(8).
               10  VP-MARKETING.
                   15  LAST-NAME       PIC X(15).
                   15  FIRST-NAME      PIC X(8).
               10  ALTERNATE-CONTACT.
                   15  TITLE           PIC X(10).
                   15  LAST-NAME       PIC X(15).
                   15  FIRST-NAME      PIC X(8).
           05  ADDRESS                 PIC X(15).
           05  CITY                    PIC X(15).
           05  STATE                   PIC XX.
           05  ZIP                     PIC 9(5).

- コピーブック定義は常に ​`01`​ エントリから始まる必要があります。コピーブック内の ​`01`​ 定義ごとに個別のレコードタイプが生成されます (コピーブックを使用できるようにするには 1 つ以上の ​`01`​ 定義が存在する必要があります。定義がない場合は、任意の名前を使用して、コピーブックの開始位置に定義を追加します)。コピーブックファイルに複数の ​`01`​ 定義がある場合、変換で使用する定義をドロップダウンリストから選択できます。
- COBOL 形式では、各行の列 7 ～ 72 のみを使用するように定義する必要があります。列 1 ～ 5 と列 72 より後のデータは、インポートプロセスで無視されます。列 6 は、行継続マーカーです。

スキーマをインポートすると、Transform コンポーネントは、Muke プロジェクトの ​`src/main/resources/schema`​ フォルダーに保存しているフラットファイルスキーマにコピーブックファイルを変換します。フラットファイル形式では、上記のコピーブック定義は次のようになります。

form: COPYBOOK
id: 'MAILING-RECORD'
values:
- { name: 'COMPANY-NAME', type: String, length: 30 }
- name: 'CONTACTS'
  values:
  - name: 'PRESIDENT'
    values:
    - { name: 'LAST-NAME', type: String, length: 15 }
    - { name: 'FIRST-NAME', type: String, length: 8 }
  - name: 'VP-MARKETING'
    values:
    - { name: 'LAST-NAME', type: String, length: 15 }
    - { name: 'FIRST-NAME', type: String, length: 8 }
  - name: 'ALTERNATE-CONTACT'
    values:
    - { name: 'TITLE', type: String, length: 10 }
    - { name: 'LAST-NAME', type: String, length: 15 }
    - { name: 'FIRST-NAME', type: String, length: 8 }
- { name: 'ADDRESS', type: String, length: 15 }
- { name: 'CITY', type: String, length: 15 }
- { name: 'STATE', type: String, length: 2 }
- { name: 'ZIP', type: Integer, length: 5, format: { justify: ZEROES, sign: UNSIGNED } }

コピーブックをインポートしたら、​`schemaPath`​ プロパティを使用して ​`output`​ ディレクティブを介して関連付けられているフラットファイルを参照できます。たとえば、​`output application/flatfile schemaPath="src/main/resources/schemas/mailing-record.ffd"`​ です。

## [](#サポートされるコピーブック機能)サポートされるコピーブック機能

すべてのコピーブック機能が DataWeave の COBOL コピーブック形式でサポートされるとは限りません。一般に、この形式では次を含む最も一般的な使用方法と簡単なパターンがサポートされます。

- DISPLAY、BINARY (COMP)、COMP-5 および PACKED-DECIMAL (COMP-3) の使用方法。 文字エンコードの制限については、​[文字エンコード](#character_encoding)​を参照してください。
- 以下のみで構成される数値の PICTURE 句
    
    - 「9」- 1 つ以上の数字位置
    - 「S」- 1 つの省略可能な符号文字位置 (先頭または末尾)
    - 「V」- 1 つの省略可能な小数点
    - 「P」- 1 つ以上の 10 進数位取り位置
- 「X」文字位置のみで構成される英数字値の PICTURE 句
- PICTURE 句での「9」、「P」、および「X」文字の反復数 (5 桁数値の場合の ​`9(5)`​ など)
- スキーマの ​`controlVal`​ プロパティが含まれる OCCURS DEPENDING ON。含まれる構造内で制御値がネストされている場合、生成されたスキーマを手動で変更して、「container.value」の値のフルパスを指定する必要があります。
- REDEFINES 句 (レコードデータの同じ部分の異なるビューを提供するために使用 - 以下のセクションの詳細を参照)

次の機能は​_サポートされていません_​。

- 英数字で編集された PICTURE 句
- 挿入、置換、およびゼロサプレスのすべての形式を含む、数値で編集された PICTURE 句
- 特殊なレベル番号:
    
    - レベル 66 - 項目またはグループの代替名
    - レベル 77 - 独立データ項目
    - レベル 88 - 条件名 (値の列挙に相当)
- グループレベルの SIGN 句 (PICTURE 句を含む基本項目でのみサポートされます)
- COMP-1 または COMP-2 の USAGE、およびグループレベルの USAGE 句 (PICTURE 句を含む基本項目でのみサポートされます)
- VALUE 句 (リテラルまたは別のデータ項目からデータ項目または条件名の値を定義するために使用)
- SYNC 句 (レコード内で値を一致させるために使用)

## [](#redefines-のサポート)REDEFINES のサポート

REDEFINES は、レコードのデータの動的な解析を促進します。REDEFINES を指定してコピーブックをインポートする場合、生成されたスキーマでは、「\*」 (同じレベルで複数の REDEFINES グルーピングが指定される場合は、「\*1」、「\*2」など) という名前の特殊なグルーピングを使用して、異なるすべての解析を結合します。この特殊なグルーピング名は、他のグルーピング名と同様に DataWeave 式で使用します。

REDEFINES グルーピングを使用すると、通常のコピーブックグルーピングよりもオーバーヘッドが大きくなるため、可能な場合は Studio にインポートする前にコピーブックから REDEFINES を削除することをお勧めします。

## [](#character_encoding)文字エンコード

BINARY (COMP)、COMP-5、または PACKED-DECIMAL (COMP-3) の使用方法は、256 個の文字コード候補の範囲全体を使用する 1 バイト文字エンコードでのみサポートされます。これらの使用方法では、UTF-8 と他の可変長エンコードはサポートされません (1 バイトではないため)。また、ASCII もサポートされません (範囲全体を使用しないため)。サポートされている文字エンコードには、ISO-8859-1 (完全な 8 ビットへの ASCII の拡張) や他の 8859 バリエーションおよび EBCDIC (IBM037) などがあります。

REDEFINES では、データに 1 バイト/文字の文字エンコードを使用する必要がありますが、BINARY、(COMP)、COMP-5、PACKED-DECIMAL (COMP-3) の使用方法がデータに含まれていない限り、任意の 1 バイト/文字の文字エンコードを使用できます。

## [](#コピーブックのインポートに関する一般的な問題)コピーブックのインポートに関する一般的な問題

コピーブックのインポートに関する最も一般的な問題は、入力行領域の COBOL 標準に従っていないことです。コピーブックのインポート解析では、各行の列 1 ～ 6 のコンテンツが無視され、列 7 に「\*」 (アスタリスク) が含まれているすべての行が無視されます。また、各行の列 72 を超える部分はすべて無視されます。 つまり、実際のすべてのデータ定義が入力行の列 8 ～ 72 の間に存在する必要があります。

タブ位置に関する定義された標準はないため、入力内のタブは展開されません。コピーブックの入力列を数える場合、各タブ文字は 1 個のスペース文字として処理されます。

コピーブックを処理するときにインデントは無視され、レベル番号のみが有意として処理されます。これは通常は問題ではありませんが、COBOL コンパイラーで受け入れられないにも関わらずコピーブックのインポートが受け入れられる可能性があります。

コピーブックのインポートの結果として警告とエラーの両方が報告される場合があります。 一般に、警告は、有意であるかどうかに関係なく、機能がサポートまたは認識されないことを伝えます。エラーは、生成されたスキーマ (ある場合) がコピーブックの完全に正確な表現ではないことを意味する問題の通知です。報告されたすべての警告またはエラーを確認し、適切な処理を決定する必要があります。スキーマを生成されたとおりに単に受け入れたり、入力のコピーブックを変更したり、生成されたスキーマを変更したりすることができます。

## [](#properties)Configuration のプロパティ

DataWeave では、この形式の以下の設定プロパティがサポートされています。

### [](#reader_properties)Reader のプロパティ

この形式は、入力データを読み取るための指示を提供するプロパティを受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 50.0002%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>allowLenientWithBinaryNotEndElement</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スキーマに型が Binary (バイナリ) または Packed (パック) の要素が含まれていると、最後の要素の形式種別に関係なく、​<code>lenient</code>​ オプションで短いレコードが許可されません。このプロパティを ​<code>true</code>​ に設定すると、検証はレコードが Binary (バイナリ) または Packed (パック) の型で終了するケースのみに適用されます。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enforceRequires</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code>​ に設定されていると、必須値がない場合にエラーが発生します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>missingValues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>欠落値を表すために使用される文字を入力します。デフォルト以外の設定をアクティブ化するには、​<code>useMissCharAsDefaultForFill</code>​ プロパティを ​<code>true</code>​ に設定し、​<code>missingValues</code>​ に次のいずれかの値を使用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>none</code>​ (リーダーの場合) または ​<code>NONE</code>​ (ライターの場合): すべてのデータを値として処理する。</p>
</li>
<li>
<p><code>spaces</code>​ (リーダーの場合) または ​<code>SPACES</code>​ (ライターの場合): スペースのみで構成される項目を欠落値として解釈する。フラットファイルまたは固定幅形式のデフォルトです。</p>
</li>
<li>
<p><code>zeroes</code>​ (リーダーの場合) または ​<code>ZEROES</code>​ (ライターの場合): <code>0</code>​ 文字のみで構成される数値項目​<em>と</em>​スペースのみで構成される文字項目を欠落値として解釈する。</p>
</li>
<li>
<p><code>nulls</code>​ (リーダーの場合) または ​<code>NULLS</code>​ (ライターの場合): <code>0</code>​ バイトのみで構成される項目を欠落値として解釈する。COBOL コピーブックスキーマのデフォルトです。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>notTruncateDependingOnSubjectNotPresent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean (ブール)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEPENDING ON の対象が存在しない場合にグループ全体を入力します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>recordParsing</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>'strict'</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>予想される、行/レコード間の分離の種別を指定します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>strict</code>​: 各レコードの末尾で改行が予想される。  <code>strict</code>​ はデフォルトです。</p>
</li>
<li>
<p><code>lenient</code>​: 改行が使用されるが、レコードがスキーマ仕様よりも短いまたは長い場合がある。ペイロードに改行がない場合は、​<code>lenient</code>​ を使用しないでください。​<code>recordParsing</code>​ のもう 1 つのオプションで改行がないレコードがサポートされます。</p>
</li>
<li>
<p><code>noTerminator</code>​: レコードが分離されずに互いに続く。このオプションは、改行がない固定長のレコードでお勧めします。</p>
</li>
<li>
<p><code>singleRecord</code>​: 入力全体が 1 つのレコード。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>種別 ​<code>Binary</code>​ または ​<code>Packed</code>​ のスキーマでは、改行を検出できないため、​<code>recordParsing</code>​ を ​<code>lenient</code>​ に設定すると、長いレコードのみを処理でき、短いレコードは処理できません。現在、このスキーマも特定の 1 バイト文字エンコードでのみ機能します (つまり、UTF-8 などの複数バイト形式では機能しません)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>retainEmptyStringFieldsOnParsing</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean (ブール)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>解析動作の出力マップで、デフォルト値が設定された文字列項目を欠落した状態のまま保持できるようにします。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>schemaPath</code>​ (必須)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スキーマ定義へのパス。入力を解析するスキーマファイルのローカルディスク内の場所を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>segmentIdent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>固定幅のスキーマまたは COBOL コピーブックスキーマのセグメント識別子。スキーマに複数のセグメント定義が含まれている場合、単一セグメントまたはレコード定義を解析するときに必要になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>structureIdent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>フラットファイルスキーマの構造識別子。スキーマに複数の構造定義が含まれている場合、構造定義を解析するときに必要になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>truncateDependingOn</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>COBOL コピーブックの DEPENDING ON 値を、使用される長さに切り捨てます。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>useMissCharAsDefaultForFill</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean (ブール)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトでは、フラットファイルリーダーおよびライターでは、欠落文字にスペースが使用され、​<code>missingValues</code>​ プロパティの設定が無視されます。このプロパティを ​<code>true</code>​ に設定すると、DataWeave は ​<code>missingValues</code>​ プロパティの設定に従います。2021 年 9 月リリースの Mule 4.3.0-20210823 の DataWeave 2.3 (2.3.0-20210823) で導入されました。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>zonedDecimalStrict</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>COBOL コピーブックのゾーン 10 進数値に署名エンコードの 'strict' ASCII 形式を使用します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#writer_properties)Writer のプロパティ

この形式は、出力データを書き込むための指示を提供するプロパティを受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 50.0002%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">型</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>bufferSize</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Number</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8192</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バッファライターのサイズ (バイト)。値は ​<code>8</code>​ よりも大きい必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>deferred</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code>​ に設定すると、出力をデータストリームとして生成し、スクリプトの実行は生成されたコンテンツがコンシュームされるまで延期されます。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>encoding</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>出力で使用するエンコード (UTF-8 など)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>enforceRequires</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code>​ に設定されていると、必須値がない場合にエラーが発生します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>missingValues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>欠落値を表すために使用される文字を入力します。デフォルト以外の設定をアクティブ化するには、​<code>useMissCharAsDefaultForFill</code>​ プロパティを ​<code>true</code>​ に設定し、​<code>missingValues</code>​ に次のいずれかの値を使用します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>none</code>​ (リーダーの場合) または ​<code>NONE</code>​ (ライターの場合): すべてのデータを値として処理する。</p>
</li>
<li>
<p><code>spaces</code>​ (リーダーの場合) または ​<code>SPACES</code>​ (ライターの場合): スペースのみで構成される項目を欠落値として解釈する。フラットファイルまたは固定幅形式のデフォルトです。</p>
</li>
<li>
<p><code>zeroes</code>​ (リーダーの場合) または ​<code>ZEROES</code>​ (ライターの場合): <code>0</code>​ 文字のみで構成される数値項目​<em>と</em>​スペースのみで構成される文字項目を欠落値として解釈する。</p>
</li>
<li>
<p><code>nulls</code>​ (リーダーの場合) または ​<code>NULLS</code>​ (ライターの場合): <code>0</code>​ バイトのみで構成される項目を欠落値として解釈する。COBOL コピーブックスキーマのデフォルトです。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>notTruncateDependingOnSubjectNotPresent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean (ブール)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEPENDING ON の対象が存在しない場合にグループ全体を入力します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>recordTerminator</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>レコード区切り文字の改行。有効な値: <code>lf</code>​、​<code>cr</code>​、​<code>crlf</code>​、​<code>none</code>​。Mule バージョン 4.0.4 以降では、これは、複数のレコードがある場合の区切り文字としてのみ使用されます。値は文字コードに直接変換されます (​<code>none</code>​ では各レコードの終端はありません)。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>schemaPath</code>​ (必須)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スキーマ定義へのパス。入力を解析するスキーマファイルのローカルディスク内の場所を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>segmentIdent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>固定幅のスキーマまたは COBOL コピーブックスキーマのセグメント識別子。スキーマに複数のセグメント定義が含まれている場合、単一セグメントまたはレコード定義を解析するときに必要になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>structureIdent</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>String</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>null</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>フラットファイルスキーマの構造識別子。スキーマに複数の構造定義が含まれている場合、構造定義を解析するときに必要になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>trimValues</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>項目の幅より長い値を切り捨てます。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>truncateDependingOn</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>COBOL コピーブックの DEPENDING ON 値を、使用される長さに切り捨てます。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>useMissCharAsDefaultForFill</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean (ブール)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デフォルトでは、フラットファイルリーダーおよびライターでは、欠落文字にスペースが使用され、​<code>missingValues</code>​ プロパティの設定が無視されます。このプロパティを ​<code>true</code>​ に設定すると、DataWeave は ​<code>missingValues</code>​ プロパティの設定に従います。2021 年 9 月リリースの Mule 4.3.0-20210823 の DataWeave 2.3 (2.3.0-20210823) で導入されました。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>zonedDecimalStrict</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Boolean</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>false</code></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>COBOL コピーブックのゾーン 10 進数値に署名エンコードの 'strict' ASCII 形式を使用します。</p>
</div>
<div class="paragraph">
<p>有効な値は、​<code>true</code>​ または ​<code>false</code>​ です。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#mime_type)サポートされる MIME タイプ

COBOL コピーブック形式では、次の MIME タイプがサポートされています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">MIME タイプ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>*/flatfile</code></p></td>
</tr>
</tbody>
</table>