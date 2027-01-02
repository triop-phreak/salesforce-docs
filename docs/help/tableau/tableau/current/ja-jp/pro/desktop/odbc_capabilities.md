---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c1d2917ed490debf2877c875ef49d01f96e14e0c44522793e4b42f967e21561
title: Tableau 機能のカスタマイズの参考資料
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/odbc_capabilities.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/odbc_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c474348dcf8ede9059d125f8211edf76bd45fcba15046d06ac127ac61387e314
description: Reference for ODBC capability customizations set in a TDC file.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau 機能のカスタマイズの参考資料

ODBC 接続でサポートされる Tableau 機能を定義するため、Tableau Datasource Customization (TDC) ファイルで次の機能のカスタマイズを設定できます。詳細については、[接続のカスタマイズと微調整](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm)を参照してください。

これらのカスタマイズ内容の多くは、Tableau が発行する SQL クエリ型に影響します。定義されていない設定の場合、[「Tableau による ODBC ドライバーの機能の決定方法」](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_tableau.htm#capabilities)で説明されているように、Tableau はさまざまな形式の SQL クエリを発行して経験的にどの形式がサポートされているかどうかを確認することで、各機能の適切な値を決定しようとします。

<table class="simple-table" style="width: 100%;">
                        <colgroup><col style="width: 50%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_CREATE_TEMP_TABLES</td>
                                <td colspan="1" rowspan="1">Tableau が特定の複雑なクエリや最適化されたクエリに必要な一時テーブルを作成することができる場合、「yes」に設定します。CAP_SELECT_INTO も参照してください。</td>
                            </tr>
                            <tr>
                                <td>CAP_CONNECT_STORED_PROCEDURE</td>
                                <td>ストアド プロシージャへの接続に対応することを許可する場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_FAST_METADATA</td>
                                <td>スキーマが小規模から中規模の場合は、「yes」に設定します。この機能は、Tableau が接続直後にすべてのオブジェクトを列挙するかどうかを制御します。値を「yes」に設定するとこの機能が有効になり、新規接続の作成時のパフォーマンスが改善されます。この機能を無効にすると、すべてのオブジェクトを取得する代わりに、特定のスキーマやテーブルを検索できます。空の文字列を使用すると、すべてのオブジェクトを検索できます。この機能は、9.0 以降で使用できます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ISOLATION_LEVEL_READ_COMMITTED</td>
                                <td colspan="1" rowspan="1">データ ソースで対応している場合、強制的にトランザクション分離レベルを "Read Committed" にするには、「yes」に設定します。4 つのトランザクション分離レベルのうち、1 つのみを「yes」に設定します。次も参照してください:CAP_SET_ISOLATION_LEVEL_VIA_SQL、CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ISOLATION_LEVEL_READ_UNCOMMITTED</td>
                                <td colspan="1" rowspan="1">データ ソースで対応している場合、強制的にトランザクション分離レベルを "Read Uncommitted" にするには、「yes」に設定します。4 つのトランザクション分離レベルのうち、1 つのみを「yes」に設定します。この機能はロック競合を減らすことにより速度を向上させる可能性がありますが、クエリ結果のデータが部分的または一貫性のない状態になる可能性があります。次も参照してください:CAP_SET_ISOLATION_LEVEL_VIA_SQL、CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ISOLATION_LEVEL_REPEATABLE_READS</td>
                                <td colspan="1" rowspan="1">データ ソースで対応している場合、強制的にトランザクション分離レベルを "Repeatable Reads" にするには、「yes」に設定します。4 つのトランザクション分離レベルのうち、1 つのみを「yes」に設定します。次も参照してください:CAP_SET_ISOLATION_LEVEL_VIA_SQL、CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ISOLATION_LEVEL_SERIALIZABLE</td>
                                <td colspan="1" rowspan="1">データ ソースで対応している場合、強制的にトランザクション分離レベルを "Serializable" にするには、「yes」に設定します。4 つのトランザクション分離レベルのうち、1 つのみを「yes」に設定します。これは非常に標準的な設定で、パフォーマンスは低下しますが、安定性は向上する可能性があります。次も参照してください:CAP_SET_ISOLATION_LEVEL_VIA_SQL、CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API</td>
                                <td colspan="1" rowspan="1">「yes」に設定すると、Tableau は ODBC API を使用してデータ ソースのトランザクション分離レベルを強制的に設定します。4 つの CAP_ISOLATION_LEVEL 機能のいずれかが「yes」に設定されている場合、CAP_SET_ISOLATION_LEVEL_VIA_ODBC_API は「yes」に設定されている必要があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SET_ISOLATION_LEVEL_VIA_SQL</td>
                                <td colspan="1" rowspan="1">Tableau で、SQL クエリを使用しているデータ ソースのトランザクション分離レベルを強制的に設定するには、「yes」に設定します。4 つの CAP_ISOLATION_LEVEL 機能のいずれかが「yes」に設定されている場合、CAP_SET_ISOLATION_LEVEL_VIA_SQL を「yes」に設定する必要があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_MULTIPLE_CONNECTIONS_FROM_SAME_IP</td>
                                <td colspan="1" rowspan="1">Tableau がデータベースへの 1 つを超えるアクティブな接続を作成するのを防ぐには、「no」に設定します。これは標準的な設定で、パフォーマンスは下がりますが、安定性は高まる可能性があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_DETECT_ALIAS_CASE_FOLDING</td>
                                <td colspan="1" rowspan="1">Tableau で、予想されるフィールド名ではなく、大文字または小文字のみを使用する結果セットのフィールド名を報告する ODBC データ ソースを検出し、それから復元するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_BOOL_AS_WCHAR_01LITERAL</td>
                                <td>ブール値データ型を値「0」または「1」を含む WCHAR として結び付けるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_BOOL_AS_WCHAR_TFLITERAL</td>
                                <td>ブール値データ型を値「ｔ」または「ｆ」を含む WCHAR として結び付けるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_FORCE_DATE_AS_CHAR</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、日付値を強制的に CHAR として結び付けるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_FORCE_DATETIME_AS_CHAR</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、日付時刻値を強制的に CHAR として結び付けるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_FORCE_MAX_STRING_BUFFERS</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、メタデータに記述されたサイズではなく、文字列用の最大サイズのバッファ (1MB) を強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_FORCE_MEDIUM_STRING_BUFFERS</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、メタデータに記述されたサイズではなく、文字列用の中間サイズのバッファ (1K) を強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_FORCE_SMALL_STRING_BUFFERS</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、メタデータに記述されたサイズではなく、文字列用の小さいバッファを強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_FORCE_SIGNED</td>
                                <td>整数を強制的に署名として結びつけるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_PRESERVE_BOM</td>
                                <td>文字列に存在する場合に BOM を保護するには、「yes」に設定します。Hive は、BOM を返し、それを含む文字列を異なるエンティティとして扱います。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_SKIP_LOCAL_DATATYPE_UNKNOWN</td>
                                <td>ネイティブ ODBC プロトコルで、予期されるメタデータ内のローカル データ型 DataType::Unknown を持つ列へのバインドが行われないようにするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_BIND_SPATIAL_AS_WKT</td>
                                <td>空間データを WKT (Well Known Text) として強制的にバインドするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_SUPPRESS_COERCE_TO_STRING</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、非文字列データを文字列として結びつける (つまり、ドライバー コンバージョンの要求) のを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_SUPPRESS_INT64</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、大きな数値データとして 64 ビットの整数を使用するのを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_SUPPRESS_PREFERRED_CHAR</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、ドライバーの既定と異なる文字種を優先するのを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_SUPPRESS_PREFERRED_TYPES</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、優先するワイヤ種類にしたがって任意のデータを結びつけるのを防ぐには、「yes」に設定します。この機能が設定されていると、Tableau はメタデータから、ODBC ドライバーにより説明されるデータ型に従ってのみ結びつけます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_BIND_SUPPRESS_WIDE_CHAR</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、文字列 WCHAR を結びつけるのを防ぐには、「yes」に設定します。または、1 バイトの CHAR 配列として結合し、含まれる任意の UTF-8 文字がローカルで処理されます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_CONNECTION_STATE_VERIFY_FAST</td>
                                <td>迅速な ODBC API 呼び出しで接続が切断されているかどうかを確認するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_CONNECTION_STATE_VERIFY_PROBE</td>
                                <td>強制的なプローブで接続が切断されているかどうかを確認するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_CONNECTION_STATE_VERIFY_PROBE_IF_STALE</td>
                                <td>強制的なプローブで接続が切断されているかどうかを確認するには、「yes」に設定します (「stale」(つまり、約 30 分間未使用) の場合のみ)。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_CONNECTION_STATE_VERIFY_PROBE_PREPARED_QUERY</td>
                                <td>準備されたクエリで接続が切断されているかどうかを確認するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_CURSOR_DYNAMIC</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、すべてのステートメントのカーソル型を強制的に Dynamic (スクロール可能、追加/削除/変更された行を検出) に設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_CURSOR_FORWARD_ONLY</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、すべてのステートメントのカーソル型を強制的に Forward-only (スクロール不可能) に設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_CURSOR_KEYSET_DRIVEN</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、すべてのステートメントのカーソル型を強制的に Keyset-driven (スクロール可能、行内の変更された値を検出) に設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_CURSOR_STATIC</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、すべてのステートメントのカーソル型を強制的に Static (スクロール可能、変更を検出しない) に設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_ERROR_IGNORE_FALSE_ALARM</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、SQLSTATE が「00000」(「エラーなし」の意味) である SQL_ERROR 条件を無視するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_ERROR_IGNORE_SQLNODATA_FOR_COMMAND_QUERIES</td>
                                <td>データが返されることが予期されない場合でも SQLExecDirect から SQL_NO_DATA が返されるときに無視するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_ALLOW_CHAR_UTF8</td>
                                <td>Unicode 文字列を UTF-8 として結び付けるためにシングルバイトの CHAR データ型を使用することを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BIND_FORCE_TARGET_METADATA</td>
                                <td>パラメーター化された挿入ステートメントの ODBC メタデータの代わりに、ターゲット テーブルからのすべてのメタデータに基づいてエクスポート用に結びつけるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BIND_PREFER_TARGET_METADATA</td>
                                <td>パラメーター化された挿入ステートメントの ODBC メタデータの代わりに、ターゲット テーブルからの特定の型のメタデータに基づいたエクスポート用に結びつけるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_RESIZABLE</td>
                                <td>パフォーマンスの向上のために、最初のバッチの後でエクスポート バッファの再割り当てを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_SIZE_FIXED</td>
                                <td>一度に挿入する合計行を計算する場合に、単一行の幅を無視するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_SIZE_LIMIT_512KB</td>
                                <td>エクスポート バッファを 512 KB に制限するには、「yes」に設定します。これは一般的な設定ではありません。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_SIZE_MASSIVE</td>
                                <td>強制的に大きいバッファを挿入に使用するには、「yes」に設定します。CAP_ODBC_EXPORT_BUFFERS_RESIZABLE が設定されていない、または無効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_SIZE_MEDIUM</td>
                                <td>強制的に中間サイズのバッファを挿入に使用するには、「yes」に設定します。CAP_ODBC_EXPORT_BUFFERS_RESIZABLE が設定されていない、または無効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_BUFFERS_SIZE_SMALL</td>
                                <td>強制的に小さいバッファを挿入に使用するには、「yes」に設定します。CAP_ODBC_EXPORT_BUFFERS_RESIZABLE が設定されていない、または無効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_CONTINUE_ON_ERROR</td>
                                <td>エラーがある場合でもデータの挿入を続行するには、「yes」に設定します。一部のデータ ソースは警告をエラーとして報告します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_DATA_BULK</td>
                                <td>ODBC 一括操作をデータの挿入に使用するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_DATA_BULK_VIA_INSERT</td>
                                <td>パラメーター化されたクエリ「INSERT INTO」に基づいて ODBC 一括操作を使用するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_DATA_BULK_VIA_ROWSET</td>
                                <td>ODBC 一括操作を行セット カーソルに基づいて使用するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_FORCE_INDICATE_NTS</td>
                                <td>NULL 終了文字列 (NTS) を識別するためにインジケーター バッファを強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_FORCE_SINGLE_ROW_BINDING</td>
                                <td>単一行を強制的に使用してデータを挿入するエクスポート バッファを結びつけるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_FORCE_SINGLE_ROW_BINDING_WITH_TIMESTAMPS</td>
                                <td>タイムスタンプ データを処理する際に、単一行を強制的に使用してエクスポート バッファを結びつけるには、「yes」に設定します。一部のバージョンの Teradata ではこれが必要です。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_FORCE_STRING_WIDTH_FROM_SOURCE</td>
                                <td>(Tableau メタデータの) ソース文字列の幅を強制的に使用して (挿入パラメーター メタデータの) 目的の文字列の幅をオーバーライドするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_FORCE_STRING_WIDTH_USING_OCTET_LENGTH</td>
                                <td>オクテット長からソース文字列の幅を強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_SUPPRESS_STRING_WIDTH_VALIDATION</td>
                                <td>ターゲット文字列の幅がソース文字列の幅に対応できるかどうかを検証することを省略するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BATCH_MASSIVE</td>
                                <td>INSERT ステートメントの大きなバッチ (~100,000) でコミットするには、「yes」に設定します。これは、単一行のエクスポートのバインドに役立つ場合があります。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BATCH_MEDIUM</td>
                                <td>INSERT ステートメンの中間サイズのバッチ (~50) でコミットするには、「yes」に設定します。1 つのステートメントが複数のレコードにバインドされている場合があります。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BATCH_SMALL</td>
                                <td>INSERT ステートメントの小さなバッチ (~5) でコミットするには、「yes」に設定します。1 つのステートメントが複数のレコードにバインドされている場合があります。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BYTES_MASSIVE</td>
                                <td>データの大きなバッチ (~100 MB) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BYTES_MEDIUM</td>
                                <td>データの中間サイズのバッチ (~10 MB) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_BYTES_SMALL</td>
                                <td>データの小さなバッチ (~1 MB) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_EACH_STATEMENT</td>
                                <td>各 INSERT ステートメントの実行後にコミットするには、「yes」に設定します。1 つのステートメントが複数のレコードにバインドされている場合があります。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_INTERVAL_LONG</td>
                                <td>経過時間の長い間隔 (~100 秒) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_INTERVAL_MEDIUM</td>
                                <td>経過時間の中くらい間隔 (~10 秒) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_INTERVAL_SHORT</td>
                                <td>経過時間の短い間隔 (~1 秒) でコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSACTIONS_COMMIT_ONCE_WHEN_COMPLETE</td>
                                <td>エクスポートの完了後に最後に一度だけコミットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_EXPORT_TRANSLATE_DATA_PARALLEL</td>
                                <td>並列ループを使用してエクスポートで Tableau DataValue をワイヤ バッファに変換するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_FETCH_ABORT_FORCE_CANCEL_STATEMENT</td>
                                <td>キャンセルの例外で SQLFetch を中断するときにステートメント ハンドルを取り消すには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_BUFFERS_RESIZABLE</td>
                                <td colspan="1" rowspan="1">パフォーマンスの向上またはデータ切り捨ての処理のために、取得後にバッファの再割り当てを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_BUFFERS_SIZE_FIXED</td>
                                <td colspan="1" rowspan="1">取得する合計行を計算する場合、単一行の幅を無視するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_BUFFERS_SIZE_MASSIVE</td>
                                <td colspan="1" rowspan="1">強制的に大きいバッファを使用するには、「yes」に設定します。CAP_ODBC_FETCH_BUFFERS_SIZE_FIXED が有効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_BUFFERS_SIZE_MEDIUM</td>
                                <td colspan="1" rowspan="1">強制的に中間サイズのバッファを使用するには、「yes」に設定します。CAP_ODBC_FETCH_BUFFERS_SIZE_FIXED が有効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_BUFFERS_SIZE_SMALL</td>
                                <td colspan="1" rowspan="1">強制的に小さいバッファを使用するには、「yes」に設定します。CAP_ODBC_FETCH_BUFFERS_SIZE_FIXED が有効の場合、固定の行カウントが使用されます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_CONTINUE_ON_ERROR</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、エラー (データ ソースによっては警告がエラーとして報告される) がある場合でも結果セットの取得を続行するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_IGNORE_FRACTIONAL_SECONDS</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、クエリ結果セット データを取得する場合に時間値の不完全な秒コンポーネントを無視するのを許可するには、「yes」に設定します。10 億分の 1 として表現する必要がある、不完全な秒に関する ODBC の仕様に従わないデータ ソースを操作する場合に、特に便利です。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FETCH_RESIZE_BUFFERS</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルが、データ切り捨てが行われた場合に自動でバッファ サイズを変更し、再度取得するのを許可するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_FORCE_SINGLE_ROW_BINDING</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、結果セット転送のために、より効率の良い一括フェッチではなく単一行を強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_IMPORT_ERASE_BUFFERS</td>
                                <td colspan="1" rowspan="1">それぞれのブロックの取得前にデータ バッファのコンテンツをリセットするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_IMPORT_TRANSLATE_DATA_PARALLEL</td>
                                <td>データのローカルでの並列デコードを無効にするには、「no」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_FORCE_LENGTH_AS_PRECISION</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、列「長さ」を数値の有効桁数として強制的に使用するには、「yes」に設定します。これは一般的な設定ではありません。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_FORCE_NUM_PREC_RADIX_10</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、数値の有効桁数が 10 進法の桁で報告されていると強制的に仮定するには、「yes」に設定します。これは一般的な設定ではありません。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_METADATA_FORCE_UNKNOWN_AS_STRING</td>
                                <td>ネイティブ ODBC プロトコルで、関連付けられた列を無視する代わりに、未知のデータ型を文字列として扱うには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_FORCE_UTF8_IDENTIFIERS</td>
                                <td colspan="1" rowspan="1">プロトコルで、ドライバーと通信する場合に識別子を強制的に UTF-8 として処理するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_METADATA_SKIP_DESC_TYPE_NAME</td>
                                <td>SQLColAttribute API を含む SQL_DESC_TYPE_NAME 属性のチェックを削除するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_STRING_LENGTH_UNKNOWN</td>
                                <td colspan="1" rowspan="1">Tableau で、既知ではないか正しく報告されていない可能性があるドライバーが報告した文字列長に基づいたメモリーの割り当てを防ぐには、「yes」に設定します。代わりに、Tableau は固定サイズの文字列長を使用し、固定サイズのバッファーに対しては大きい文字列データを処理するために必要に応じて再割り当てを実行します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_STRING_TRUST_OCTET_LENGTH</td>
                                <td colspan="1" rowspan="1">文字数からオクテット長を計算するのではなく、文字列についてドライバーが報告したオクテット長を使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_SUPPRESS_EXECUTED_QUERY</td>
                                <td colspan="1" rowspan="1">Tableau で、メタデータを読み取る方法としてクエリを実行するのを防ぐには、「yes」に設定します。一般的に、Tableau では、そのようなメタデータ クエリの行制限句が含まれますが (たとえば、「LIMIT」または「WHERE 1=0」)、クエリ オプティマイザーの乏しいデータベース システムに対する Custom SQL 接続で使用する場合は、役立たない可能性があります。この機能のため、Tableau が接続メタデータを正しく決定することができない可能性があることに注意してください。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_SUPPRESS_PREPARED_QUERY</td>
                                <td colspan="1" rowspan="1">Tableau で、メタデータを読み取る方法として準備されたクエリを実行するのを防ぐには、「yes」に設定します。通常、準備されたクエリが、正確にメタデータを読み取る最速の方法です。ただし、データベース システムによっては、クエリを実際に実行せずに、準備したクエリのメタデータを報告する機能がない場合があります。特定のメタデータ (たとえば、Custom SQL を使用する接続) は、この機能および CAP_ODBC_METADATA_SUPPRESS_EXECUTED_QUERY がいずれも設定されている場合、取得することができません。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_METADATA_SUPPRESS_READ_IDENTITY_COLUMNS</td>
                                <td>アイデンティティ列のメタデータの読み取りを防止するには、「no」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_SUPPRESS_SELECT_STAR</td>
                                <td colspan="1" rowspan="1">「select *」クエリを使用してメタデータを読み取るのを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_SUPPRESS_SQLCOLUMNS_API</td>
                                <td colspan="1" rowspan="1">Tableau で、ODBC データ ソースのメタデータ読み取りに、古くて正確さの低い API を使用するのを防ぐには、「yes」に設定します。この機能を設定すると、Tableau が完全な「select *」クエリを発行してメタデータを読み取るのを許可することができます。これには多くの負荷がかかりますが、極度に制限されたか不安定なデータ ソースの接続を有効にできる可能性があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_METADATA_SUPPRESS_SQLFOREIGNKEYS_API</td>
                                <td colspan="1" rowspan="1">Tableau で、外部キー制限を説明するメタデータの読み取りの試行を防ぐには、「yes」に設定します。ODBC API は簡単ですが、ドライバーによっては動作が不安定になるか、不正確な結果が生成される場合があります。この機能を設定すると、Tableau で、複数表の結合を行う効率性の低いクエリを強制的に作成することができます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_METADATA_SUPPRESS_SQLPRIMARYKEYS_API</td>
                                <td>SQLPrimaryKeys API または同等のクエリを使用して、主キーのメタデータを読み取るのを防止するには、「Yes」と設定します。この機能は、Tableau 9.1 以降で使用できます</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_METADATA_SUPPRESS_SQLSTATISTICS_API</td>
                                <td>独自の制約の読み込みと、SQLStatistics API やそれと同等のクエリを使用した表のカーディナリティの推定を防ぐには、「yes」に設定します。この機能は、Tableau 9.0 以降で使用できます。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_QUERY_USE_PREPARE_PARAMETER_MARKER</td>
                                <td>リテラル値の代わりに、あらかじめパラメーター マーカーが指定されているステートメントを使用できるようにします。浮動小数点、整数、および文字列値にのみ適用されます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_REBIND_SKIP_UNBIND</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、強制的に列を直接再バインドし、バインド解除をスキップするには、「yes」に設定します。これにより、バッファ サイズを変更して切り捨てられたデータを再取得する場合に ODBC API 呼び出しが減少します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPORTS_LONG_DATA_BULK</td>
                                <td>ドライバーが一度に複数の長いデータ行を取得できる場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPORTS_LONG_DATA_ORDERED</td>
                                <td>長いデータ列を長いデータでない列の後に配置することがドライバーで要求されている場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_INFO_SCHEMA_STORED_PROCS</td>
                                <td>ストアド プロシージャを列挙するときに INFORMATION.SCHEMA スキーマがクエリされるのを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_INFO_SCHEMA_TABLES</td>
                                <td>EnumerateTables で "information_schema" スキーマのテーブルが返されないようにするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_PG_TEMP_SCHEMA_TABLES</td>
                                <td>EnumerateTables で "pg_temp" スキーマのテーブルが返されないようにするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_PREPARED_QUERY_FOR_ALL_COMMAND_QUERIES</td>
                                <td>すべてのコマンドを直接 (つまり、準備したステートメントなしで) 実行するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_PREPARED_QUERY_FOR_DDL_COMMAND_QUERIES</td>
                                <td>DDL コマンド (CREATE TABLE など) を直接 (つまり、準備したステートメントなしで) 実行するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_PREPARED_QUERY_FOR_DML_COMMAND_QUERIES</td>
                                <td>DML コマンド (INSERT INTO など) を直接 (つまり、準備したステートメントなしで) 実行するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_PREPARED_QUERY_FOR_NON_COMMAND_QUERIES</td>
                                <td>コマンドでないすべてのクエリを直接 (準備したステートメントなしで) 実行するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_SUPPRESS_SYS_SCHEMA_STORED_PROCS</td>
                                <td>ストアド プロシージャを列挙するときに、「SYS」スキーマをスキーマの除外に明示的に追加するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_TRANSACTIONS_COMMIT_INVALIDATES_PREPARED_QUERY</td>
                                <td>トランザクションがすべての準備されたステートメントを無効化し、開かれたカーソルをすべて閉じるように指定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_TRANSACTIONS_SUPPRESS_AUTO_COMMIT</td>
                                <td>ネイティブ ODBC プロトコルが既定の自動コミット トランザクション動作を ODBC で使用するのを防ぐには、「yes」に設定します。この機能は、CAP_ODBC_TRANSACTIONS_SUPPRESS_EXPLICIT_COMMIT と一緒に使用することはできません。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_TRANSACTIONS_SUPPRESS_EXPLICIT_COMMIT</td>
                                <td>ネイティブ ODBC プロトコルが明示的にトランザクションを管理しないようにするには、「yes」に設定します。この機能は、CAP_ODBC_TRANSACTIONS_SUPPRESS_AUTO_COMMIT と一緒に使用することはできません。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_TRIM_CHAR_LEAVE_PADDING</td>
                                <td colspan="1" rowspan="1">「yes」に設定すると、文字またはテキストデータ型の末尾に空白を残します。大半のデータ ソースでは、この空白は自動的に削除されますが、動作はドライバーによって異なります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_TRIM_VARCHAR_PADDING</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、VARCHAR 列からドライバーが誤って追加した末尾の空白を強制的に切り捨てるには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_UNBIND_AUTO</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、自動的に列の結び付けおよび割り当て解除を強制的に行うには、「yes」に設定します。これにより、ODBC API 呼び出しが減少する可能性があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_UNBIND_BATCH</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、1 回のバッチ操作で列の結びつけおよび割り当ての解除を強制的に行うには、「yes」に設定します。これにより、ODBC API 呼び出しが減少する可能性があります。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_ODBC_UNBIND_EACH</td>
                                <td colspan="1" rowspan="1">Tableau ネイティブ ODBC プロトコルで、個別の列の結びつけおよび割り当ての解除を強制的に実行するには、「yes」に設定します。これにより、安定性が向上する場合があります。</td>
                            </tr>
                            <tr>
                                <td>CAP_ODBC_UNBIND_PARAMETERS_BATCH</td>
                                <td>単一のバッチ操作ですべてのパラメーターの結びつきを解除するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_ORACLE_SHOW_ALL_SYNONYM_OWNERS</td>
                                <td>Oracle の all_synonyms ビューのすべての所有者をリストするには、「yes」に設定します。この機能は、9.0 以降で使用できます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_BOOLEXPR_TO_INTEXPR</td>
                                <td colspan="1" rowspan="1">Tableau で、任意のブール式を整数値にし、結果セットに含める必要がある場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_FROM_REQUIRES_ALIAS</td>
                                <td colspan="1" rowspan="1">FROM 句で、特定のテーブルに別名を提供する必要がある場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_GROUP_ALLOW_DUPLICATES</td>
                                <td colspan="1" rowspan="1">SQL クエリで GROUP BY 句に重複する式を含めることができない場合は、「no」に設定します (一般的ではありません)。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_GROUP_BY_ALIAS</td>
                                <td colspan="1" rowspan="1">集計のある SQL クエリで、SELECT 一覧の対応する別名よりグループ化列を参照することができる場合は、「yes」に設定します。例:GROUP BY "none_ShipCountry_nk"。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_GROUP_BY_DEGREE</td>
                                <td colspan="1" rowspan="1">集計のある SQL クエリで、各列の位置よりグループ化列を参照することができる場合は、「yes」に設定します。例:GROUP BY 2, 5。CAP_QUERY_SORT_BY_DEGREE も参照してください。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_HAVING_REQUIRES_GROUP_BY</td>
                                <td colspan="1" rowspan="1">Tableau で、HAVING 句はあるもののグループ化列のない任意のクエリで人工グループ化フィールドを使用する必要がある場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_HAVING_UNSUPPORTED</td>
                                <td colspan="1" rowspan="1">HAVING の SQL 構文に対応していない場合、「yes」に設定します。Tableau では、サブクエリを使用してこれを回避することができる場合があります。CAP_QUERY_SUBQUERIES も参照してください。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_INCLUDE_GROUP_BY_COLUMNS_IN_SELECT</td>
                                <td colspan="1" rowspan="1">すべての GROUP BY 式が SELECT 式一覧にも表示されるよう要求するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_JOIN_ACROSS_SCHEMAS</td>
                                <td colspan="1" rowspan="1">SQL クエリが、異なるスキーマに位置するテーブルの結合を表すことができる場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_ASSUME_CONSTRAINED</td>
                                <td>データベース テーブルに FK-PK 関係がない場合でも内部結合をカリングするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_PUSH_DOWN_CONDITION_EXPRESSIONS</td>
                                <td>結合を書き換えて ON 句の条件を単純化してシンプルな識別子の比較にするには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_JOIN_REQUIRES_SCOPE</td>
                                <td colspan="1" rowspan="1">正しい評価順にするために、SQL クエリがかっこ内のそれぞれの結合句を詳細に調べる必要がある場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_REQUIRES_SUBQUERY</td>
                                <td>サブクエリで構成される 2 つを超えるテーブルを含む結合式を強制するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_NULL_REQUIRES_CAST</td>
                                <td colspan="1" rowspan="1">データ ソースですべての NULL リテラルが 1 つの明示的なデータ型であることが要求される場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_SELECT_ALIASES_SORTED</td>
                                <td colspan="1" rowspan="1">Tableau で、SELECT 式 (別名ごとに並べ替え) に対して決定的な命令を出し、Tableau 視覚化でクエリ結果と各フィールドを正しく一致させる必要がある場合、「yes」に設定します。これは、クエリ結果を含むメタデータが返されるときに SELECT 式の別名を保存しないデータ ソースの場合にのみ要求されます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_SORT_BY_DEGREE</td>
                                <td colspan="1" rowspan="1">SQL クエリが、各列の順序位置に基づいて並べ替え列を参照することができる場合は、「yes」に設定します。例:ORDER BY 2, 5。CAP_QUERY_GROUP_BY_DEGREE も参照してください。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_SUBQUERIES</td>
                                <td colspan="1" rowspan="1">データ ソースがサブクエリに対応している場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_SUBQUERIES_WITH_TOP</td>
                                <td colspan="1" rowspan="1">データ ソースがサブクエリ内の TOP や LIMIT 行制限句に対応している場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_SUBQUERY_DATASOURCE_CONTEXT</td>
                                <td>サブクエリでフィルターされたクエリ コンテキストを使用してデータ ソース フィルターを実装するには、「yes」に設定します。この機能は、Tableau 8.0 から Tableau 9.3 でのみ使用できます。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_SUBQUERY_QUERY_CONTEXT</td>
                                <td colspan="1" rowspan="1">Tableau で、一時テーブルとローカルでキャッシュした結果ではなく、コンテキスト フィルターのサブクエリを強制的に使用するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_TOP_0_METADATA</td>
                                <td colspan="1" rowspan="1">データ ソースがメタデータを取得するための "TOP 0" 要求を処理できる場合は、'yes' に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_TOP_N</td>
                                <td colspan="1" rowspan="1">データ ソースが任意の形式の行制限句に対応している場合、「yes」に設定します。対応している正確な形式は、次のとおりです。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_TOPSTYLE_LIMIT</td>
                                <td colspan="1" rowspan="1">データ ソースが行制限句として LIMIT を使用する場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_TOPSTYLE_ROWNUM</td>
                                <td colspan="1" rowspan="1">データ ソースが行制限句として、ROWNUM に関して Oracle スタイルのフィルターに対応している場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_TOPSTYLE_TOP</td>
                                <td colspan="1" rowspan="1">データ ソースが行制限句として TOP を使用する場合、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_USE_QUERY_FUSION</td>
                                <td>Tableau が複数の個々のクエリを 1 つのクエリにまとめるのを回避するには、「no」に設定します。パフォーマンスを調整する必要がある場合、またはデータベースが大量のクエリを処理できない場合は、この機能をオフにします。この機能は既定では有効で、Tableau 9.0 以降の Tableau データ抽出を除くすべてのデータ ソースで使用できます。Tableau 9.0.6 から、Tableau データ抽出でこの機能に対応しています。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_QUERY_WHERE_FALSE_METADATA</td>
                                <td colspan="1" rowspan="1">データ ソースがメタデータを取得するための "WHERE &lt;false&gt;" 句を処理できる場合は、'yes' に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SELECT_INTO</td>
                                <td colspan="1" rowspan="1">Tableau が別のクエリの結果セットのフライに関するテーブルを作成することができる場合、「yes」に設定します。CAP_CREATE_TEMP_TABLES も参照してください。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SELECT_TOP_INTO</td>
                                <td colspan="1" rowspan="1">Tableau がクエリの結果セットから表を作成するときに TOP または LIMIT 行制限句を使用できる場合は、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_PREFER_TEMP_TABLE</td>
                                <td>一時テーブルを使用して、ストアド プロシージャ結果セットに対するリモート クエリに対応するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_REPAIR_TEMP_TABLE_STRINGS</td>
                                <td>メタデータで幅が示されない場合や正数以外の幅が示される場合に実際の文字列の幅を計算するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_TEMP_TABLE_FROM_BUFFER</td>
                                <td>一時テーブルにバッファされた結果セットをそのまま設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_TEMP_TABLE_FROM_NEW_PROTOCOL</td>
                                <td>この操作で作成された別のプロトコルから一時テーブルにデータを設定するには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SUPPRESS_DISCOVERY_QUERIES</td>
                                <td colspan="1" rowspan="1">Tableau で、対応しているさまざまな句の SQL 構文を検出するのを防ぐには、「yes」に設定します。</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_SUPPRESS_DISPLAY_LIMITATIONS</td>
                                <td colspan="1" rowspan="1">このデータ ソースの制限に関するすべての警告を非表示にするには、「yes」に設定します。</td>
                            </tr>
                        </tbody>
                    </table>

### 関連項目

[その他のデータベース (ODBC)](https://help.tableau.com/current/pro/desktop/ja-jp/examples_otherdatabases.htm) – ODBC コネクターを使用してデータに接続する方法を説明します。

[Tableau および ODBC](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_tableau.htm) – ODBC に関する背景情報を提供、Tableau による ODBC ドライバーの機能の判断方法を説明、およびよく寄せられる質問をリストします。

[接続のカスタマイズと微調整](https://help.tableau.com/current/pro/desktop/ja-jp/connect_customize.htm) – 機能とパフォーマンスの改善のために接続情報を微調整する方法について説明します。

[ODBC/SQL カスタマイズの参考資料](https://help.tableau.com/current/pro/desktop/ja-jp/odbc_sql.htm) – ODBC ドライバー レポートがサポートしている ODBC および SQL 標準の部分を表すカスタマイズをリスト表示します。