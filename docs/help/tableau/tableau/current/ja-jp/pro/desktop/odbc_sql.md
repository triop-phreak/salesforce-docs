---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa8e090342a6377ed4c68ee8f049db76ee7a5481a1fcdfb138e1ee3fea5d59cb
title: ODBC/SQL カスタマイズの参考資料
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/odbc_sql.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/odbc_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a556efb147f54c99d7d717472eda484c55b6b2b6a5163f539f40b63d3ea275f0
description: Reference for ODBC/SQL customizations set in a TDC file using SQLGetInfo values.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ODBC/SQL カスタマイズの参考資料

ODBC ドライバーでサポートされる ODBC および SQL 標準の部分を定義するため、Tableau Datasource Customization (TDC) ファイルで次の機能のカスタマイズを設定できます。

## SQLGetInfo のためのドキュメント リソース

これらのカスタマイズ内容の名前は、SQLGetInfo のパラメーターとして使用されている識別子から取られています。

詳細については、MSDN ドキュメンテーションおよびソース コード ヘッダー ファイル `sqlext.h` で各カスタマイズ内容と関連する数値およびビットマスク値を参照してください。

- ODBC API 関数 SQLGetInfo に関する Microsoft ドキュメンテーション:
    
    [http://msdn.microsoft.com/ja-jp/library/ms711681%28VS.85%29.aspx](http://msdn.microsoft.com/ja-jp/library/ms711681\(VS.85\).aspx)
- SQLGetInfo と使用される ODBC API 識別子値に関するサンプル ヘッダー ファイル「`sqlext.h`」:
    
    [http://cpansearch.perl.org/src/MIMER/DBD-Mimer-1.00/sqlext.h](http://cpansearch.perl.org/src/MIMER/DBD-Mimer-1.00/sqlext.h)

## SQLGetInfo 長整数型値

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_ODBC_INTERFACE_CONFORMANCE</td>
                                <td colspan="1" rowspan="1">現在使用されていません。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL_CONFORMANCE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。データ ソースが SQL 標準を遵守するレベルを、次のように定義します: 「1」はエントリー レベル SQL-92 準拠、「2」は FIPS 127-2 トランジショナル、「4」は中間、「8」は完全準拠。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CATALOG_USAGE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。カタログ識別子を使用することができる SQL ステートメントを定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SCHEMA_USAGE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。スキーマ識別子を使用することができる SQL ステートメントを定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_AGGREGATE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている標準的な SQL 集計形式を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_NUMERIC_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている SQL スカラー数値関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_STRING_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている SQL スカラー文字列関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_TIMEDATE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている SQL スカラー日付 / 時刻関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_TIMEDATE_ADD_INTERVALS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。TIMESTAMPADD スカラー関数でサポートされている日付 / 時刻間隔を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_TIMEDATE_DIFF_INTERVALS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。TIMESTAMPDIFF スカラー関数でサポートされている日付 / 時刻間隔を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DATETIME_LITERALS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。DATE / TIME 制限および INTERVAL を表現するのにサポートされている SQL-92 リテラルを定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SYSTEM_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。次の特殊な SQL システム スカラー関数のサポートを定義します: IFNULL、DBNAME、および USERNAME。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_VALUE_EXPRESSIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。テスト値および操作値をサポートしている論理関数を定義します: CASE、CAST、および NULLIF。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_NUMERIC_VALUE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。次を含む非数値データから数値を生成することができる関数を定義します: EXTRACT (日付 / 時刻部分抽出)、CHAR_LENGTH, CHARACTER_LENGTH、および POSITION(.. IN ..)。 </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_STRING_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている文字列操作関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_DATETIME_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。現在の日付、時刻、またはタイムスタンプの決定をサポートしている日付 / 時刻操作関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_OJ_CAPABILITIES</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている外部結合の型を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_RELATIONAL_JOIN_OPERATORS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。サポートされている JOIN 操作の型を定義します。例: INNER、OUTER。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SQL92_PREDICATES</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。値の論理テストをサポートしている述語を定義します。例: IS NULL, LIKE, IN.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。1 つのデータ型から別のデータ型への CAST または CONVERT をサポートしている ODBC スカラー関数を定義します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_TINYINT</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。ODBC スカラー関数 CONVERT を使用してこの名前付きの型を変換することができる他のデータ型を判別します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_SMALLINT</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_INTEGER</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_BIGINT</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_REAL</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_FLOAT</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_DOUBLE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_CHAR</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_VARCHAR</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_LONGVARCHAR</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_DECIMAL</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_NUMERIC</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_BIT</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_GUID</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_BINARY</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_VARBINARY</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_LONGVARBINARY</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_DATE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_TIME</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_TIMESTAMP</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CONVERT_INTERVAL_DAY_TIME</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。上記と同じ。</td>
                            </tr>
                        </tbody>
                    </table>

## SQLGetInfo 短整数型値

<table class="simple-table" style="width: 100%;">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td>SQL_CURSOR_COMMIT_BEHAVIOR</td>
                                <td>短整数値。データ ソースのコミット時に準備されたステートメントがクローズされる場合は、"0" です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_MAX_IDENTIFIER_LEN</td>
                                <td colspan="1" rowspan="1">整数値。識別子で使用できる最大文字数を定義します。Tableau は、文字列の終端文字として 1 文字分の余白を残しています。</td>
                            </tr>
                            <tr>
                                <td>SQL_TXN_CAPABLE</td>
                                <td>短整数値。データソースがトランザクションをサポートしていない場合は、"0" です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_QUOTED_IDENTIFIER_CASE</td>
                                <td colspan="1" rowspan="1">整数ビットマスク。</td>
                            </tr>
                        </tbody>
                    </table>

## SQLGetInfo 文字列値

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_COLUMN_ALIAS</td>
                                <td colspan="1" rowspan="1">ブール値。"データ ソースが SELECT 句に挙げられている列の別名の使用をサポートしている場合、「Y」になります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_IDENTIFIER_QUOTE_CHAR</td>
                                <td colspan="1" rowspan="1">文字列値。引用する識別子として使用できる文字を示します。接続カスタマイズは XML ドキュメントであるため、すべてのエンティティは正しくエンコードする必要があります。たとえば、二重引用符は「&amp;quot;」になります。また、この文字は識別子前後では開きかっこおよび閉じかっことして機能するため、識別子を囲うために「[]」が必要なデータ ソースではサポートされていない場合があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CATALOG_NAME_SEPARATOR</td>
                                <td colspan="1" rowspan="1">文字値。識別子をカタログ、スキーマ、または表名で修飾する場合、識別子間に使用する区切り文字を示します。一般的なピリオドです。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SPECIAL_CHARACTERS</td>
                                <td colspan="1" rowspan="1">文字列値。識別子文字列で許可されている特殊文字を示します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_CATALOG_TERM</td>
                                <td colspan="1" rowspan="1">文字列値。この ODBC データ ソースの Tableau 接続ダイアログに表示される、データベース カタログの説明用語です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SCHEMA_TERM</td>
                                <td colspan="1" rowspan="1">文字列値。この ODBC データ ソースの Tableau 接続ダイアログに表示される、データベース スキーマの説明用語です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_TABLE_TERM</td>
                                <td colspan="1" rowspan="1">文字列値。この ODBC データ ソースの Tableau 接続ダイアログに表示される、データベース表の説明用語です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DRIVER_NAME</td>
                                <td colspan="1" rowspan="1">文字列値。データベース ODBC ドライバーの名前です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DRIVER_VER</td>
                                <td colspan="1" rowspan="1">文字列値。ODBC ドライバーのバージョン番号です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DRIVER_ODBC_VER</td>
                                <td colspan="1" rowspan="1">文字列値。ドライバーがサポートしている ODBC API のバージョンです。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_ODBC_VER</td>
                                <td colspan="1" rowspan="1">文字列値。Windows ODBC ドライバー マネージャーがサポートしている ODBC のバージョンです。カスタマイズする必要はありません。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DBMS_NAME</td>
                                <td colspan="1" rowspan="1">文字列値。データベース ベンダーの名前です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_DBMS_VER</td>
                                <td colspan="1" rowspan="1">文字列値。データベース システムのバージョンです。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_SERVER_NAME</td>
                                <td colspan="1" rowspan="1">文字列値。データベース サーバーの名前付きネットワーク アドレスです。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">SQL_USER_NAME</td>
                                <td colspan="1" rowspan="1">文字列値。現在認証されているユーザーの名前です。</td>
                            </tr>
                        </tbody>
                    </table>

### 関連項目

[その他のデータベース (ODBC)](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases.htm) – ODBC コネクターを使用してデータに接続する方法を説明します。

[Tableau および ODBC](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_tableau.htm) – ODBC に関する背景情報を提供、Tableau による ODBC ドライバーの機能の判断方法を説明、およびよく寄せられる質問をリストします。

[接続のカスタマイズと微調整](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm) – 機能とパフォーマンスの改善のために接続情報を微調整する方法について説明します。

[Tableau 機能のカスタマイズの参考資料](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_capabilities.htm) – データ ソースによりサポートされている Tableau 機能定義に使用できるカスタマイズを一覧表示します。