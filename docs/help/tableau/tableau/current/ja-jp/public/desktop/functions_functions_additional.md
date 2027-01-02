---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f282d988a1baf8fb54584d1c993774dde5349d53bb57cb502c0da9819f81a20f
title: その他の関数 (Regex、Hadoop Hive、Google Big Query)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/functions_functions_additional.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_additional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d33fa718652a6c9685be44c3e3b90846448e5cd81756fdff563ac16a4a4fb512
description: Reference for additional functions including regular expressions, Hadoop Hive, and BigQuery.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# その他の関数 (Regex、Hadoop Hive、Google Big Query)

[「パススルー関数 (RAWSQL)」](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_passthrough.htm)も参照してください。

## 正規表現 

正規表現の構文の詳細については、お使いのデータ ソースのドキュメントを参照してください。Tableau 抽出の場合、正規表現の構文は ICU 規格 (Unicode の国際的なコンポーネント)、Unicode サポートのための成熟した C/C++ ライブラリと Java ライブラリのオープン ソース プロジェクト、ソフトウェアの国際化、およびソフトウェアのグローバル化に準拠しています。オンラインの ICU ユーザー ガイドの[「正規表現」](http://userguide.icu-project.org/strings/regexp)のページを参照してください。

### REGEXP\_REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>構文</td><td><code>REGEXP_REPLACE(string, pattern, replacement)</code></td></tr><tr><td>出力</td><td>文字列</td></tr><tr><td>定義</td><td>正規表現のパターンが置換文字列に置き換えられている特定の文字列のコピーを返します。</td></tr><tr><td>例</td><td><pre>REGEXP_REPLACE('abc 123', '\s', '-') = 'abc-123'</pre></td></tr><tr><td>注</td><td><p>この関数はテキスト ファイル、Hadoop Hive、Google BigQuery、PostgreSQL、Tableau Data Extract、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata (バージョン 14.1 以上)、Snowflake、および Oracle データ ソースで利用できます。</p><p>Tableau データ抽出では、パターンおよび置換を定数にする必要があります。</p></td></tr></tbody></table>

### REGEXP\_MATCH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>構文</td><td><code>REGEXP_MATCH(string, pattern)</code></td></tr><tr><td>出力</td><td>ブール値</td></tr><tr><td>定義</td><td>指定した文字列のサブストリングが正規表現パターンに一致した場合に true を返します。</td></tr><tr><td>例</td><td><pre>REGEXP_MATCH('-([1234].[The.Market])-','\[\s*(\w*\.)(\w*\s*\])')=true</pre></td></tr><tr><td>注</td><td><p>この関数はテキスト ファイル、Google BigQuery、PostgreSQL、Tableau Data Extract、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata (バージョン 14.1 以降)、Impala 2.3.0 (Cloudera Hadoop データ ソースを介して)、Snowflake、および Oracle データ ソースで利用できます。</p><p>Tableau データ抽出では、パターンを定数にする必要があります。</p></td></tr></tbody></table>

### REGEXP\_EXTRACT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>構文</td><td><code>REGEXP_EXTRACT(string, pattern)</code></td></tr><tr><td>出力</td><td>文字列</td></tr><tr><td>定義</td><td>正規表現のパターンと一致する文字列の一部を返します。</td></tr><tr><td>例</td><td><pre>REGEXP_EXTRACT('abc 123', '[a-z]+\s+(\d+)') = '123'</pre></td></tr><tr><td>注</td><td><p>この関数はテキスト ファイル、Hadoop Hive、Google BigQuery、PostgreSQL、Tableau Data Extract、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata (バージョン 14.1 以上)、Snowflake、および Oracle データ ソースで利用できます。</p><p>Tableau データ抽出では、パターンを定数にする必要があります。</p></td></tr></tbody></table>

### REGEXP\_EXTRACT\_NTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>構文</td><td><code>REGEXP_EXTRACT_NTH(string, pattern, index)</code></td></tr><tr><td>出力</td><td>文字列</td></tr><tr><td>定義</td><td>正規表現のパターンと一致する文字列の一部を返します。部分文字列は n 番目 (n は指定されたインデックス) のキャプチャリング グループと照合されます。index が 0 の場合、文字列全体が返されます。</td></tr><tr><td>例</td><td><pre>REGEXP_EXTRACT_NTH('abc 123', '([a-z]+)\s+(\d+)', 2) = '123'</pre></td></tr><tr><td>注</td><td><p>この関数は、テキスト ファイル、PostgreSQL、Tableau Data Extract、Microsoft Excel、Salesforce、Vertica、Pivotal Greenplum、Teradata (バージョン 14.1 以降)、および Oracle データ ソースで利用できます。</p><p>Tableau データ抽出では、パターンを定数にする必要があります。</p></td></tr></tbody></table>

## Hadoop Hive 固有の関数

**注**: PARSE\_URL および PARSE\_URL\_QUERY 関数は、Cloudera Impala データ ソースにのみ対応しています。

### GET\_JSON\_OBJECT(JSON string, JSON path)

JSON パスに基づいた JSON 文字列内の JSON オブジェクトを返します。

### PARSE\_URL(string, url\_part)

コンポーネントが url\_part で定義されている特定の URL 文字列のコンポーネントを返します。有効な url\_part の値は、'HOST'、'PATH'、'QUERY'、'REF'、'PROTOCOL'、'AUTHORITY'、'FILE'、'USERINFO' などです。

例

`PARSE_URL('http://www.tableau.com', 'HOST') = 'www.tableau.com'`

### PARSE\_URL\_QUERY(string, key)

特定の URL 文字列内にある指定したクエリ パラメーターの値を返します。クエリ パラメーターはキーで定義されます。

例

`PARSE_URL_QUERY('http://www.tableau.com?page=1&cat=4', 'page') = '1'`

### XPATH\_BOOLEAN(XML string, XPath expression string)

XPath 式がノードに一致した場合、または true に評価された場合に true を返します。

例

`XPATH_BOOLEAN('<values> <value id="0">1</value><value id="1">5</value>', 'values/value[@id="1"] = 5') = true`

### XPATH\_DOUBLE(XML string, XPath expression string)

XPath 式の浮動小数点値を返します。

例

`XPATH_DOUBLE('<values><value>1.0</value><value>5.5</value> </values>', 'sum(value/*)') = 6.5`

### XPATH\_FLOAT(XML string, XPath expression string)

XPath 式の浮動小数点値を返します。

例

`XPATH_FLOAT('<values><value>1.0</value><value>5.5</value> </values>','sum(value/*)') = 6.5`

### XPATH\_INT(XML string, XPath expression string)

XPath 式の数値を返します。または、XPath 式が数字に評価できない場合はゼロを返します。

例

`XPATH_INT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_LONG(XML string, XPath expression string)

XPath 式の数値を返します。または、XPath 式が数字に評価できない場合はゼロを返します。

例

`XPATH_LONG('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_SHORT(XML string, XPath expression string)

XPath 式の数値を返します。または、XPath 式が数字に評価できない場合はゼロを返します。

例

`XPATH_SHORT('<values><value>1</value><value>5</value> </values>','sum(value/*)') = 6`

### XPATH\_STRING(XML string, XPath expression string)

最初に一致したノードのテキストを返します。

例

`XPATH_STRING('<sites ><url domain="org">http://www.w3.org</url> <url domain="com">http://www.tableau.com</url></sites>', 'sites/url[@domain="com"]') = 'http://www.tableau.com'`

## Google BigQuery 固有の関数

### DOMAIN(string\_url)

URL 文字列が指定された場合に、ドメインを文字列として返します。

例

`DOMAIN('http://www.google.com:80/index.html') = 'google.com'`

### GROUP\_CONCAT(expression)

各レコードの値をコンマで区切られた 1 つの文字列に連結します。この機能は、文字列に対して SUM() を実行するのと同じです。

例

`GROUP_CONCAT(Region) = "Central,East,West"`

### HOST(string\_url)

URL 文字列が指定された場合に、ホスト名を文字列として返します。

例

`HOST('http://www.google.com:80/index.html') = 'www.google.com:80'`

### LOG2(number)

数値の対数 (底 2) を返します。

例

`LOG2(16) = '4.00'`

### LTRIM\_THIS(string, string)

最初の string から、2 つ目の string を先頭から削除した文字列を返します。

例

`LTRIM_THIS('[-Sales-]','[-') = 'Sales-]'`

### RTRIM\_THIS(string, string)

最初の string から、2 つ目の string を末尾から削除した文字列を返します。

例

`RTRIM_THIS('[-Market-]','-]') = '[-Market'`

### TIMESTAMP\_TO\_USEC(expression)

TIMESTAMP データ型を UNIX タイムスタンプ (ミリ秒単位) に変換します。

例

`TIMESTAMP_TO_USEC(#2012-10-01 01:02:03#)=1349053323000000`

### USEC\_TO\_TIMESTAMP(expression)

UNIX タイムスタンプ (ミリ秒単位) を TIMESTAMP データ型に変換します。

例

`USEC_TO_TIMESTAMP(1349053323000000) = #2012-10-01 01:02:03#`

### TLD(string\_url)

URL 文字列が指定された場合に、URL 内のトップ レベル ドメインと国ドメイン (ある場合) を返します。

例

`TLD('http://www.google.com:80/index.html') = '.com'`

`TLD('http://www.google.co.uk:80/index.html') = '.co.uk'`