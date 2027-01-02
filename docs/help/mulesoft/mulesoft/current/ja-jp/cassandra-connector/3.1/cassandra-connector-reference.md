---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9fa73c80c36bbaea34ff00dcbffca9935dddf2b2a2a63b21218997b8f6723b97
title: Cassandra Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cassandra-connector/3.1/cassandra-connector-reference.md
canonical_url: https://docs.mulesoft.com/jp/cassandra-connector/3.1/cassandra-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c6a5fea18801583543f743c248d93fc58ecb5193abfab82f2088be37c09671d
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "3.1"
latest: false
---
# Cassandra Connector リファレンス

Cassandra Connector v3.1

Cassandra 用 Anypoint Connector (Cassandra Connector) は、Apache Cassandra 3.1 用 DataStax Java ドライバーを実装します。

リリースノート: [Cassandra Connector リリースノート](https://docs.mulesoft.com/jp/release-notes/connector/cassandra-connector-release-notes-mule-4)

## [](#設定)設定

* * *

### [](#config)設定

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Connection (接続)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connection (接続)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この設定に指定できる接続種別。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expiration Policy (有効期限ポリシー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ExpirationPolicy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">動的設定インスタンスがアイドル状態を続けられる最小時間を設定します。この時間が経過すると、Runtime で期限切れに相当するとみなされます。これは、インスタンスが有効期限の対象となった瞬間にプラットフォームでそのインスタンスが期限切れになるということではありません。インスタンスは必要に応じてランタイムによりパージされます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#接続種別)接続種別

### [](#config_connection)Connection (接続)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Host (ホスト)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ホスト名または IP アドレス。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Port (ポート)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポート (デフォルトは 9042)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9042</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace (キースペース)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cassandra キースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster Name (クラスター名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cassandra クラスター名。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster Nodes (クラスターノード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cassandra クラスターノードがサポートされます。このアドレスは、カンマで区切られた IP またはホストアドレスとポート番号です。形式: <code>host1:port1, host2:port2</code>​、例: <code>127.0.0.1:9160, 127.0.0.2:9160</code>​。ポートが指定されていない場合、デフォルトの 9042 が使用されます。このパラメーターを指定した場合、一般設定のホストとポートは無視されます。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Username (ユーザー名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Password (パスワード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">認証に使用するパスワード。パスワードが null または空白のみの場合、コネクタは認証を使用せず、ユーザー名も空になっている必要があります。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol Version (プロトコルバージョン)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>V1</p>
</li>
<li>
<p>V2</p>
</li>
<li>
<p>V3</p>
</li>
<li>
<p>V4</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドライバーでサポートされるネイティブプロトコルのバージョン。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Max Schema Agreement Wait Seconds (スキーマ一致の最大待機時間)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DDL クエリから戻るまでスキーマ一致を待機する最大時間。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Compression (圧縮)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>None (なし)</p>
</li>
<li>
<p>SNAPPY</p>
</li>
<li>
<p>LZ4</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トランスポートで使用する圧縮。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターに対して SSL の使用を有効にします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">false</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection (再接続)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Reconnection (再接続)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイメントが失敗します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#関連操作)関連操作

- addNewColumn
- changeColumnType
- createKeyspace
- createTable
- deleteColumnsValue
- deleteRows
- dropColumn
- dropKeyspace
- dropTable
- executeCQLQuery
- getTableNamesFromKeyspace
- 挿入
- renameColumn
- 選択
- 更新

## [](#操作)操作

## [](#addNewColumn)Add New Column

`<cassandra-db:add-new-column>`

新しい列を追加します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作で使用するテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alter Column Input (Alter Column の入力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AlterColumnInput</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新しい列の名前とその DataType を定義する POJO。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合)次の設定の場合

- config

### [](#スロー)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#changeColumnType)Change Column Type

`<cassandra-db:change-column-type>`

列の型を変更します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作で使用するテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Alter Column Input (Alter Column の入力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AlterColumnInput</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更する列の名前と新しい DataType を定義する POJO。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-2)次の設定の場合

- config

### [](#スロー-2)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#createKeyspace)Create Keyspace

`<cassandra-db:create-keyspace>`

新しいキースペースを作成します。

### [](#パラメーター-5)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Input (入力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CreateKeyspaceInput</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">キースペース名と複製の詳細を含む、操作の入力。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-3)次の設定の場合

- config

### [](#スロー-3)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#createTable)Create Table

`<cassandra-db:create-table>`

特定のキースペース内にテーブル (列ファミリー) を作成します。キースペースが指定されていない場合、ログインで使用されるキースペースが使用されます。

### [](#パラメーター-6)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Table Input (Create Table の入力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CreateTableInput</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テーブル名、キースペース名、および列のリストを記述します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-4)次の設定の場合

- config

### [](#スロー-4)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#deleteColumnsValue)Delete Columns Value

`<cassandra-db:delete-columns-value>`

where 句で指定されたオブジェクトから値を削除します。

### [](#パラメーター-7)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Entities (エンティティ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Array of String (文字列の配列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Operation input (操作の入力): 削除する列。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where Clause (Where 句)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-5)次の設定の場合

- config

### [](#スロー-5)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#deleteRows)Delete Rows

`<cassandra-db:delete-rows>`

レコード全体を削除します。

### [](#パラメーター-8)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Where Clause (Where 句)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の入力: 削除操作の where 句。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-6)次の設定の場合

- config

### [](#スロー-6)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#dropColumn)Drop Column

`<cassandra-db:drop-column>`

列を削除します。

### [](#パラメーター-9)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作で使用するテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Column Name (列名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除する列の名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-7)次の設定の場合

- config

### [](#スロー-7)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#dropKeyspace)Drop Keyspace

`<cassandra-db:drop-keyspace>`

キースペース全体を削除します。

### [](#パラメーター-10)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除するキースペースの名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-8)次の設定の場合

- config

### [](#スロー-8)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#dropTable)Drop Table

`<cassandra-db:drop-table>`

指定されたキースペースからテーブル全体を削除します。または、操作パラメーターとして何も指定されていない場合は、ログインで使用されるキースペースからテーブル全体を削除します。

### [](#パラメーター-11)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table Name (テーブル名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除するテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 削除するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-9)次の設定の場合

- config

### [](#スロー-9)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#executeCQLQuery)Execute CQL Query

`<cassandra-db:execute-cql-query>`

指定された未加工の入力クエリを実行します。

### [](#パラメーター-12)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Cql Input (CQL の入力)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CQLQueryInput</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行するパラメーター化されたクエリをパラメーターと共に記述します。</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力)出力

 
| 型 | Array of Object (オブジェクトの配列)。 |
| --- | --- |

### [](#次の設定の場合-10)次の設定の場合

- config

### [](#スロー-10)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#getTableNamesFromKeyspace)Get Table Names From Keyspace

`<cassandra-db:get-table-names-from-keyspace>`

指定されたキースペースからすべてのテーブル名を返します。

### [](#パラメーター-13)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作で使用するキースペースの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力-2)出力

 
| 型 | Array of String (文字列の配列) |
| --- | --- |

### [](#次の設定の場合-11)次の設定の場合

- config

### [](#スロー-11)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#insert)Insert

`<cassandra-db:insert>`

エンティティの挿入操作を実行します。

### [](#パラメーター-14)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンティティの挿入先のテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Entity To Insert (挿入するエンティティ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">挿入するエンティティ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-12)次の設定の場合

- config

### [](#スロー-12)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#renameColumn)Rename Column

`<cassandra-db:rename-column>`

列の名前を変更します。

### [](#パラメーター-15)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">操作で使用するテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 使用するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Old Column Name (古い列名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">変更する列の名前。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">New Column Name (新しい列名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">列の名前の新しい値。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-13)次の設定の場合

- config

### [](#スロー-13)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#select)Select

`<cassandra-db:select>`

select クエリを実行します。

### [](#パラメーター-16)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Query (クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">実行するクエリ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーター</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クエリパラメーター。</p></td>
<td class="tableblock halign-left valign-top"></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">操作の出力に対して評価する式。式の結果は対象変数に保存されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#出力-3)出力

 
| 型 | Array of Object (オブジェクトの配列)。 |
| --- | --- |

### [](#次の設定の場合-14)次の設定の場合

- config

### [](#スロー-14)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#update)Update

`<cassandra-db:update>`

エンティティの更新操作を実行します。

### [](#パラメーター-17)パラメーター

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Table (テーブル)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するエンティティを含むテーブルの名前。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">x</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(省略可能) 削除するテーブルを含むキースペース。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Entity To Update (更新するエンティティ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object (オブジェクト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">更新するエンティティ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#[payload]</code></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">接続エラーが発生した場合の再試行戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#次の設定の場合-15)次の設定の場合

- config

### [](#スロー-15)スロー

- CASSANDRA-DB:ALREADY\_EXISTS
- CASSANDRA-DB:AUTHENTICATION
- CASSANDRA-DB:BOOTSTRAPPING
- CASSANDRA-DB:BUSY\_CONNECTION
- CASSANDRA-DB:BUSY\_POOL
- CASSANDRA-DB:CassandraException
- CASSANDRA-DB:CassandraExecution
- CASSANDRA-DB:CODEC\_NOT\_FOUND
- CASSANDRA-DB:CONNECTION
- CASSANDRA-DB:CONNECTIVITY
- CASSANDRA-DB:DRIVER\_INTERNAL\_ERROR
- CASSANDRA-DB:FRAME\_TOO\_LONG
- CASSANDRA-DB:FUNCTION\_EXECUTION
- CASSANDRA-DB:INVALID\_CONFIGURATION\_IN\_QUERY
- CASSANDRA-DB:INVALID\_QUERY
- CASSANDRA-DB:INVALID\_TYPE
- CASSANDRA-DB:NO\_HOST\_AVAILABLE
- CASSANDRA-DB:OPERATION\_FAILED
- CASSANDRA-DB:OPERATION\_NOT\_APPLIED
- CASSANDRA-DB:OPERATION\_TIMED\_OUT
- CASSANDRA-DB:OVERLOADED
- CASSANDRA-DB:PAGING\_STATE
- CASSANDRA-DB:PROTOCOL\_ERROR
- CASSANDRA-DB:QUERY\_CONSISTENCY
- CASSANDRA-DB:QUERY\_ERROR
- CASSANDRA-DB:QUERY\_EXECUTION
- CASSANDRA-DB:QUERY\_VALIDATION
- CASSANDRA-DB:READ\_FAILURE
- CASSANDRA-DB:READ\_TIMEOUT
- CASSANDRA-DB:RETRY\_EXHAUSTED
- CASSANDRA-DB:SERVER\_ERROR
- CASSANDRA-DB:SYNTAX\_ERROR
- CASSANDRA-DB:TRACE\_RETRIEVAL
- CASSANDRA-DB:TRANSPORT
- CASSANDRA-DB:TRUNCATE
- CASSANDRA-DB:UNAUTHORIZED
- CASSANDRA-DB:UNAVAILABLE
- CASSANDRA-DB:UNKNOWN
- CASSANDRA-DB:UNPREPARED
- CASSANDRA-DB:UNRESOLVED\_USER\_TYPE
- CASSANDRA-DB:UNSUPPORTED\_FEATURE
- CASSANDRA-DB:UNSUPPORTED\_PROTOCOL\_VERSION
- CASSANDRA-DB:WRITE\_FAILURE
- CASSANDRA-DB:WRITE\_TIMEOUT

## [](#型)型

### [](#Reconnection)Reconnection (再接続)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fails Deployment (デプロイメントに失敗)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションがデプロイされると、すべてのコネクタで接続テストが実行されます。true に設定されている場合、関連する再接続戦略をすべて実行した後にテストに合格しないと、デプロイメントが失敗します。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Reconnection Strategy (再接続戦略)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>reconnect (再接続)</p>
</li>
<li>
<p>reconnect-forever (繰り返し再接続)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用する再接続戦略。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#reconnect)Reconnect (再接続)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Frequency (頻度)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再接続する頻度 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Count (数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再接続の試行回数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#reconnect-forever)Reconnect Forever (繰り返し再接続)

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 25%;">
<col style="width: 30%;">
<col style="width: 15%;">
<col style="width: 10%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Frequency (頻度)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>再接続する頻度 (ミリ秒)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>blocking (ブロック)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>false の場合、再接続戦略が個別の非ブロックスレッドで実行されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#ExpirationPolicy)Expiration Policy (有効期限ポリシー)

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
<p>DAYS</p>
</li>
<li>
<p>HOURS</p>
</li>
<li>
<p>MICROSECONDS</p>
</li>
<li>
<p>MILLISECONDS</p>
</li>
<li>
<p>MINUTES</p>
</li>
<li>
<p>NANOSECONDS</p>
</li>
<li>
<p>SECONDS</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>maxIdleTime</code>​ 属性の時間単位。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#AlterColumnInput)Alter Column Input (Alter Column の入力)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Column (列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASCII</p>
</li>
<li>
<p>BIGINT</p>
</li>
<li>
<p>BLOB</p>
</li>
<li>
<p>BOOLEAN</p>
</li>
<li>
<p>COUNTER</p>
</li>
<li>
<p>DATE</p>
</li>
<li>
<p>DECIMAL</p>
</li>
<li>
<p>DOUBLE</p>
</li>
<li>
<p>FLOAT</p>
</li>
<li>
<p>INET</p>
</li>
<li>
<p>INT</p>
</li>
<li>
<p>SMALLINT</p>
</li>
<li>
<p>TEXT</p>
</li>
<li>
<p>TIME</p>
</li>
<li>
<p>TIMESTAMP</p>
</li>
<li>
<p>TIMEUUID</p>
</li>
<li>
<p>TINYINT</p>
</li>
<li>
<p>UUID</p>
</li>
<li>
<p>VARCHAR</p>
</li>
<li>
<p>VARINT</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#CreateKeyspaceInput)Create Keyspace Input (Create Keyspace の入力)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">First Data Center (最初のデータセンター)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataCenter</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Next Data Center (次のデータセンター)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataCenter</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Replication Factor (複製係数)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">複製戦略クラス</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>SimpleStrategy</p>
</li>
<li>
<p>NetworkTopologyStrategy</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#DataCenter)Data Center (データセンター)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Value (値)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Number (数値)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#CreateTableInput)Create Table Input (Create Table の入力)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Columns (列)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ColumnInput の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keyspace Name (キースペース名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Table Name (テーブル名)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#ColumnInput)Column Input (列の入力)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Primary Key (主キー)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Boolean (ブール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Type (型)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Enumeration (列挙)。次のいずれかになります。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>ASCII</p>
</li>
<li>
<p>BIGINT</p>
</li>
<li>
<p>BLOB</p>
</li>
<li>
<p>BOOLEAN</p>
</li>
<li>
<p>COUNTER</p>
</li>
<li>
<p>DATE</p>
</li>
<li>
<p>DECIMAL</p>
</li>
<li>
<p>DOUBLE</p>
</li>
<li>
<p>FLOAT</p>
</li>
<li>
<p>INET</p>
</li>
<li>
<p>INT</p>
</li>
<li>
<p>SMALLINT</p>
</li>
<li>
<p>TEXT</p>
</li>
<li>
<p>TIME</p>
</li>
<li>
<p>TIMESTAMP</p>
</li>
<li>
<p>TIMEUUID</p>
</li>
<li>
<p>TINYINT</p>
</li>
<li>
<p>UUID</p>
</li>
<li>
<p>VARCHAR</p>
</li>
<li>
<p>VARINT</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

### [](#CQLQueryInput)CQL Query Input (CQL クエリの入力)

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Cql Query (CQL クエリ)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>String (文字列)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">パラメーター</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Any の配列</p>
</div></div></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)