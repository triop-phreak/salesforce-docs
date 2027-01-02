---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f396283a42c220440dc700566d848a27270c5e4623b087de1ae98c0413adbd47
title: Runtime Fabric でのログの表示と設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/runtime-fabric-logs.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 060cd1fb0456955b755798d09541b8b0a3de64012b96ea9dd75a2f85f21e49dd
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Runtime Fabric でのログの表示と設定

Runtime Fabric では、次に関するログファイルが生成されます。

- デプロイされた Mule アプリケーション
- デプロイされた API プロキシ
- Runtime Fabric サービス
- Kubernetes サービス

## [](#ログレベル)ログレベル

Runtime Fabric では、ログファイルに書き込まれるメッセージの重要度レベルを指定できます。

Runtime Fabric では、カスタムログカテゴリがサポートされていません。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. Runtime Fabric ログレベル</caption>
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">コマンド</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての優先度</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのメッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ERROR</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>例外が発生した場合のエラーメッセージのみをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:ERROR</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FATAL</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションが失敗した場合に致命的なメッセージのみをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:FATAL</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>INFO</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有益情報のメッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:INFO</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SYSTEM</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションとワーカーのスタートアップに関するメッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:SYSTEM</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONSOLE</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オブジェクトストアの設定など、コンソールイベントに関するメッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:CONSOLE</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WARN</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>警告メッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:WARN</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DEBUG</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デバッグメッセージをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:DEBUG</p>
</div></div></td>
</tr>
</tbody>
</table>

ログレベルは、デプロイ中に Mule アプリケーションまたは API プロキシごとに指定します。

## [](#アプリケーションのログレベルを変更する)アプリケーションのログレベルを変更する

アプリケーションのログレベルを変更するには、Anypoint Runtime Manager を使用して ​`logging.level.<PACKAGE>=LEVEL`​ プロパティを設定します。

1. Runtime Manager で、アプリケーションの ​**\[Settings (設定)\]**​ ページに移動します。
2. **\[Properties (プロパティ)\]**​ タブをクリックします。
3. **\[Table view (テーブルビュー)\]**​ を選択します。
4. **\[New Key (新しいキー)\]**​ 項目で、​`logging.level.<PACKAGE>`​ プロパティを追加します。
5. **\[New Value (新しい値)\]**​ 項目で、目的のログレベルを追加します。
    
    たとえば、キー ​`logging.level.org.mule.service.http.impl.service.HttpMessageLogger`​ と ​`DEBUG`​ の値を追加した場合、​`DEBUG`​ レベルのログ情報が ​`HttpMessageLogger`​ から生成されます。

## [](#アプリケーションからのログの表示)アプリケーションからのログの表示

オペレーションセンターには、VM/ベアメタルの Runtime Fabric で実行されているアプリケーションとサービスから生成されたログのストリームが表示されます。これは、ログ転送を設定していない場合に便利です。

1. オペレーションセンターから ​**\[Logging (ログ)\]**​ に移動します。
2. **\[Kubernetes\]**​ を選択します。
3. **\[Pods (ポッド)\]**​ タブを選択します。
4. 検索入力領域の横にあるドロップダウンリストで、アプリケーションがデプロイされている環境の ID を選択します。
5. 対象のアプリケーションの名前で始まるポッド名を見つけます。
6. そのポッド名を選択して、​**\[Logs (ログ)\]**​ を選択します。

対象のアプリケーションに検索条件が適用された ​**\[Logs (ログ)\]**​ タブが表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">最新のログを表示するには、​<strong>[Refresh (更新)]</strong>​ を選択します。</td></tr></tbody></table>

### [](#絞り込み)絞り込み

ログ内をドリルダウンするための 2 つの絞り込みレベルがあります。

- `_Containers_`​ 検索条件では、コンテナ名で絞り込みます。
- `_Pods_`​ 検索条件では、ポッド名で絞り込みます。
    
    これは、アプリケーション名の後にワイルドカード (​`%`​) を続けて指定する場合に役立ちます。

## [](#外部サービスへのログの転送)外部サービスへのログの転送

VM/ベアメタルの Runtime Fabric は、次の場所へのログ転送をサポートします。

- Anypoint Monitoring
- ログ転送出力プラグインを使用するサードパーティのログソリューション。
    
    - Azure Log Analytics
    - Elasticsearch
    - Graylog Extended Log Format (GELF)
    - Splunk
    - CloudWatch
    - Syslog
    - Datadog
- `rsyslog`​ クライアントサービスを使用する外部サービス。

### [](#外部ログ転送に関する制限事項)外部ログ転送に関する制限事項

- [Log4j アペンダー](https://docs.mulesoft.com/jp/runtime-fabric/1.13/use-log4j-appender)​と外部ログ転送を同時に使用すると、ログコレクションが重複する可能性もあります。どちらか一方を使用してください。
- 一度に 1 つの外部ログ転送設定のみがサポートされます。ただし、Anypoint Platform ログ転送と外部ログ転送サービスは同時に有効化できます。
- 現在、外部ログ転送では、Runtime Fabric クラスター用に設定されたプロキシはサポートされていません。外部ログ転送サービスのアウトバウンド IP アドレスとポートを許可するファイアウォールルールを明示的に設定する必要があります。
- 現在、外部ログ転送では、複数行のログエントリが結合されません。
- Runtime Fabric では、一方向の TLS (クライアントからサーバー) 検証のみがサポートされています。
- 外部ログ転送は Syslog プロトコル RFC5424 に準拠するため、ホスト名、アプリケーション名、プロセス ID が自動的にログエントリにマッピングされません。これらの項目は、​[ログを他の外部サービスに転送](#forward-logs-to-other-external-services)​するときにマッピングされます。

### [](#ログ転送の有効化)ログ転送の有効化

1. 適用可能なサードパーティログソリューションをインストールおよび設定します。必要なリソースを割り当てていることを確認します。詳細は、サードパーティログソリューションのドキュメントを参照してください。
2. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
3. サイドバーナビゲーションで ​**\[Runtime Fabric\]**​ を選択します。
4. インストール中に使用された名前に基づいて、適用可能な Runtime Fabric を選択します。
5. **\[Logs (ログ)\]**​ タブを選択します。
6. Titanium サブスクリプションがあり、ログを Anypoint Monitoring に転送する場合、​**\[Forward application logs to Anypoint Monitoring (Requires Titanium) (Anypoint Monitoring にアプリケーションログを転送 (Titanium が必要))\]**​ チェックボックスを選択します。
7. ログ転送出力プラグインを使用してログを転送するには、​**\[Forward application logs to an external service (外部サービスにアプリケーションログを転送)\]**​ チェックボックスを選択します。
    
    1. **\[Connects to (接続先)\]**​ ドロップダウンリストで、適用可能なサードパーティログ転送ソリューションを選択します。
    2. 次のセクションに示すように、サードパーティログソリューションの設定情報を入力します。
        
        - [Azure Log Analytics 設定パラメーター](#azure-log-analytics-設定パラメーター)
        - [Elasticsearch 設定パラメーター](#elasticsearch-設定パラメーター)
        - [GELF 設定パラメーター](#gelf-設定パラメーター)
        - [Splunk 設定パラメーター](#splunk-設定パラメーター)
        - [Syslog 設定パラメーター](#Syslog)
        - [Datadog 設定パラメーター](#Datadog)
8. ログレベルを選択します。
    
    - **INFO (情報)**​: 有益情報のメッセージ
    - **DEBUG (デバッグ)**​: デバッグメッセージ
    - **WARNING (重要)**​: 警告メッセージ
    - **ERROR (エラー)**​: 例外が発生した場合などのエラーメッセージ
    - **FATAL (致命的)**​: アプリケーションが失敗した場合の致命的なメッセージ
9. 必要に応じて、ログレベルを選択し、​`package.name`​ を入力して Enter キーを押すことで、特定の Java パッケージクラスのログレベルを設定します。
10. **\[Apply changes (変更を適用)\]**​ を選択します。
11. 正常にログ転送されたことを確認するには、外部ログ転送サービスを使用してログを手動で確認します。

#### [](#azure-log-analytics-設定パラメーター)Azure Log Analytics 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 2. Azure Log Analytics 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Customer ID (顧客 ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>顧客 ID またはワークスペース ID の文字列を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Shared Key (共有キー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プライマリとセカンダリの接続元クライアント認証キーを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log Type (ログ種別)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>イベント種別名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>runtime_fabric</code></p>
</div></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name        azure
    Customer_ID id
    Shared_Key  key
```

#### [](#elasticsearch-設定パラメーター)Elasticsearch 設定パラメーター

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Runtime Fabric 1.10.26 以降では外部ログ転送に Fluent Bit 1.8.3 を使用します。ログを Elasticsearch に転送する場合、設定パラメーター ​<code>Generate_ID</code>​ を ​<code>On</code>​ に設定する必要があります。デフォルトでは、Fluent Bit ではこのパラメーターが ​<code>Off</code>​ に設定されます。</p>
</div>
</td>
</tr>
</tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 3. Elasticsearch 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象の Elasticsearch インスタンスの IP アドレスまたはホスト名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>127.0.0.1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象の Elasticsearch インスタンスの TCP ポートを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>9200</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Index (インデックス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インデックス名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>runtime_fabric</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Path (パス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Elasticsearch は HTTP クエリパス ​<code>/_bulk</code>​ で新しいデータを受け入れます。ただし、Elasticsearch をサブパスのリバースプロキシの背後で提供することもできます。このオプションでは、出力プラグイン側のこのパスを定義します。これにより、パスプレフィックスがインデックス付け HTTP POST URI に追加されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空の文字列</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Buffer Size (バッファサイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Elasticsearch HTTP サービスからの応答を読み取るために使用するバッファサイズを指定します。このオプションは、デバッグ目的で完全な応答の読み取りが必要な場合に役立ちます。応答のサイズは、挿入されたレコード数に応じて増大します。無制限のメモリ量を指定するには、この値を ​<code>False</code>​ に設定します。それ以外の場合は、ユニットサイズ仕様に従って値を設定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 KB</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP User (HTTP ユーザー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Elastic X-Pack アクセス用の省略可能なユーザー名ログイン情報を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP Passwd (HTTP パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>[HTTP User (HTTP ユーザー)]</code>​ で定義したユーザーのパスワードを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type (型)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>種別名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>runtime_fabric</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logstash Format (Logstash 形式)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logstash 形式互換を有効にします。このオプションはブール値 (​<code>True</code>​、​<code>False</code>​、​<code>On</code>​、または ​<code>Off</code>​) を使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logstash Prefix (Logstash プレフィックス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Logstash Format</code>​ が有効になっている場合、​<code>Index</code>​ 名はプレフィックスと日付で構成されます。たとえば、​<code>Logstash Prefix</code>​ が ​<code>mydata</code>​ に設定されている場合、インデックスは ​<code>mydata-YYYY.MM.DD</code>​ になります。追加される最後の文字列は、データが生成された日付に属します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>logstash</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logstash DateFormat (Logstash 日付形式)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Index</code>​ 名の 2 番目の部分の生成で使用される時間形式 (​<code>strftime</code>​ に基づく) を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>%Y.%m.%d</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time Key (時間キー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Logstash Format</code>​ が有効になっている場合、各レコードに新しいタイムスタンプ項目が割り当てられます。この項目の名前は ​<code>Time Key</code>​ プロパティで定義されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>@timestamp</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Time Key Format (時間キー形式)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Logstash Format</code>​ が有効になっている場合、このプロパティでタイムスタンプの形式を定義します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>%Y-%m-%dT%H:%M:%S</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Include Tag Key (タグキーを含む)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効になっている場合、レコードにタグ名が追加されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Tag Key (タグキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Include Tag Key</code>​ が有効になっている場合、このプロパティでタグのキー名を定義します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Generate ID (ID を生成)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効になっている場合、送信レコードの ​<code>_id</code>​ 値が生成されます。これにより、ES を再試行するときに重複レコードが回避されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Replace Dots (ドットを置換)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効になっている場合、項目名のドット (「.」) をアンダースコア (「_」) に置き換えます。アンダースコアは Elasticsearch 2.0 ～ 2.3 では必須です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Trace Output (出力をトレース)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効になっている場合、Elasticsearch API コールを stdout に出力します (診断用)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Trace Error (エラーをトレース)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>有効になっている場合、Elasticsearch でエラーが返されたときに Elasticsearch API コールを stdout に出力します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Current Time Index (現在時刻のインデックス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージレコードの情報ではなく現在時刻をインデックスの生成で使用することを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Logstash Prefix Key (Logstash プレフィックスキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この文字列を使用してキーにプレフィックスを付けます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS サポートを有効または無効にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CA Path Certificate File (CA パス証明書ファイル)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップロードする CA 証明書ファイルを指定します。このオプションは、TLS が有効になっている場合のみ使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name  es
    Host  192.168.2.3
    Port  9200
    Index my_index
    Type  my_type
```

#### [](#gelf-設定パラメーター)GELF 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 4. GELF 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Match (一致)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>このプラグインで出力するログタグに一致するパターンを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象の Graylog サーバーの IP アドレスまたはホスト名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>127.0.0.1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Graylog GELF 入力がリスンするポートを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>12201</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mode (モード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用するプロトコルを指定します (​<code>tls</code>​、​<code>tcp</code>​、または ​<code>udp</code>​)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>udp</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gelf Short_Message Key (Gelf Short_Message キー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>短い説明メッセージを指定します (これを GELF で設定する必要があります)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>log</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gelf Timestamp Key (Gelf タイムスタンプキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログのタイムスタンプを指定します (これを GELF で設定する必要があります)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>timestamp (タイムスタンプ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gelf Host Key (Gelf ホストキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージを送信するホスト、送信元、またはアプリケーションの名前として使用する値のキーを指定します。(これを GELF で設定する必要があります)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>host (ホスト)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gelf Full Message Key (Gelf 完全メッセージキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>バックトレースを含むことができる長いメッセージとして使用するキーを指定します。(これは GELF では省略可能です)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>full_message</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Gelf Level Key (Gelf レベルキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログレベルとして使用するキーを指定します。この値は標準の syslog レベル (0 ～ 7) である必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>level (レベル)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Packet Size (パケットサイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランスポートプロトコルが ​<code>udp</code>​ に設定されている場合、送信するパケットのサイズを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1420</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Compress (圧縮)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランスポートプロトコルが ​<code>udp</code>​ に設定されている場合、UDP パケットの圧縮を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS サポートを有効または無効にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CA Path Certificate File (CA パス証明書ファイル)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップロードする CA 証明書ファイルを指定します。このオプションは、TLS が有効になっている場合のみ使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name                    gelf
    Match                   kube.*
    Host                    <your-graylog-server>
    Port                    12201
    Mode                    tcp
    Gelf_Short_Message_Key  log
```

#### [](#splunk-設定パラメーター)Splunk 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 5. Splunk 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象の Splunk サービスの IP アドレスまたはホスト名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>127.0.0.1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象の Splunk サービスの TCP ポートを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8088</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Splunk Token (Splunk トークン)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP イベントコレクターインターフェースの認証トークンを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP User (HTTP ユーザー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP イベントコレクターの基本認証用の省略可能なユーザー名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTP Passwd (HTTP パスワード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>[HTTP User (HTTP ユーザー)]</code>​ で定義したユーザーのパスワードを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS サポートを有効または無効にします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CA Path Certificate File (CA パス証明書ファイル)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アップロードする CA 証明書ファイルを指定します。このオプションは、TLS が有効になっている場合のみ使用できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name         splunk
    Host         127.0.0.1
    Port         8088
    Splunk_Token xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxx
    Tls          On
```

#### [](#cloudwatch-設定パラメーター)CloudWatch 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 6. CloudWatch 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Region (リージョン)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS リージョンを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Aws Access Key Id (AWS アクセスキー ID)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IAM ユーザーのアクセスキー ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Aws Secret Access Key (AWS シークレットアクセスキー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IAM ユーザーの AWS シークレットアクセスキーを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log Group Name (ロググループ名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログレコードを送信する CloudWatch ロググループの名前を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>runtime_fabric_cloudwatch</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log Stream Name (ログストリーム名)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログレコードを送信する CloudWatch ログストリームの名前を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log Stream Prefix (ログストリームプレフィックス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログストリーム名のプレフィックスを指定します。プレフィックスにタグが付加されて、完全なログストリーム名が作成されます。​<code>Log Stream Name</code>​ オプションとの互換性はありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Role Arn (ロール ARN)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>想定する IAM ロールの ARN を指定します (クロスアカウントアクセス用)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Auto Create Group (グループの自動作成)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロググループを自動的に作成します。有効な値は「On (オン)」または「Off (オフ)」です (大文字と小文字が区別されます)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
</tbody>
</table>

注意: `Log Stream Name`​ または ​`Log Stream Prefix`​ のどちらかを指定する必要がありますが、両方は指定できません。

出力プラグインの設定の例:

```none
[OUTPUT]
    Name                   cloudwatch_logs
    region                 us-east-1
    aws_access_key_id      <your_AWS_access_key_ID>
    aws_secret_access_key  <your_AWS_secret_access_key>
    log_group_name         runtime_fabric_cloudwatch
    log_stream_prefix      my_stream
    auto_create_group      On
```

#### [](#Syslog)Syslog 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 7. Syslog 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモート Syslog サーバーのホスト名または IP アドレス</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Port (ポート)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモート Syslog サーバーの TCP または UDP ポート</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>514</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mode (モード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トランスポート種別のモード</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>udp</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Syslog format (Syslog 形式)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Syslog プロトコル形式</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rfc5424</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Syslog Maxsize (Syslog 最大サイズ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージあたりの最大バイト数を設定する整数値</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rfc3164 の場合は 1024、rfc5424 の場合は 2048</p>
</div></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name           syslog
    Host           127.0.0.1
    Port           514
    Mode           udp
    Syslog_Format  rfc5424
    Syslog_Maxsize 2048
```

#### [](#Datadog)Datadog 設定パラメーター

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 8. Datadog 設定パラメーター</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リモート Datadog サーバーのホスト名。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Api Key (API キー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datadog API キー。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Compress (圧縮)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ペイロードを GZIP 形式で圧縮します。Datadog では、これを ​<code>gzip</code>​ に設定することが推奨されています。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>gzip</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datadog Service (Datadog サービス)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログを生成するサービスの名前。(例: <code>runtime_fabric</code>​)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datadog Source (Datadog ソース)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスの種別。例: <code>postgres</code>​ や ​<code>nginx</code>​。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datadog Tags (Datadog タグ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Datadog のログに割り当てられたタグ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TLS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンドツーエンドでセキュアな通信プロトコルサポート。DataDog では CA 証明書ファイルはサポートされていません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Off (オフ)</p>
</div></div></td>
</tr>
</tbody>
</table>

出力プラグインの設定の例:

```none
[OUTPUT]
    Name        datadog
    Host        http-intake.logs.datadoghq.com
    apikey      <your-datadog-api-key>
    TLS         on
    compress    gzip
    dd_service  <your-app-service>
    dd_source   <your-app-source>
    dd_tags     team:logs,foo:bar
```

#### [](#ログ転送の設定)ログ転送の設定

次の設定オプションがあります。

- Mule Applications (Mule アプリケーション): Mule アプリケーションからログを転送します。
- Internal load balancer and components (内部ロードバランサーおよびコンポーネント): Runtime Fabric コンポーネントと内部ロードバランサーからログを転送します。
- Runtime Fabric appliance (Runtime Fabric アプライアンス): 監視およびアプライアンスサービスからログを転送します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="ulist">
<ul>
<li>
<p>すべてのオプションはデフォルトで有効化されています。</p>
</li>
<li>
<p>Mule アプリケーションのログ転送を無効化することはできません。ログ転送は、デプロイメント中にアプリケーションごとに無効化できます。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

### [](#kubernetes-メタデータ)Kubernetes メタデータ

ログを外部サービスに転送する場合、一部のプロバイダーでは追加のメタデータを使用できることがあります。検索を実行する場合、ユーザーは次のメタデータの表示ラベルを活用することで、検索結果を絞り込み、重要なコンテナからのログのみに集中できます。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 9. Kubernetes メタデータ</caption>
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">キー</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">サンプル値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>container_name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンテナの名前を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーション</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>container_image</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンテナ画像の完全名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>000.dkr.ecr.us-east-1.amazonaws.com/mulesoft/poseidon-runtime-4.3.0:v1.0.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>container_hash</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コンテナ画像の名前を指定し、不変の識別子 (SHA256 値) を含めます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>000.dkr.ecr.us-east-1.amazonaws.com/mulesoft/poseidon-runtime-4.3.0@sha256:866daf14a55da1db21c562ddc09487bbb8ffae1dd4cc80b4dc5c64e0ac9c124b</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>docker_id</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Docker 内のコンテナの ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>a54a0bf80400b6cd44cae53b9705f5b6330ce4e8efb85c92b3f9c1709829c6fa</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>host (ホスト)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドが実行されているノードの IP を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10.0.178.87</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>namespace_name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドの Kubernetes 名前空間を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rtf</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>pod_id</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドの ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>118cff63-a5ac-11ea-8414-0e281fcb2861</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>pod_name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドの名前を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>testapp-5789f9774-6lxv7</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドがサポートしているアプリケーションの表示ラベルを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>testapp</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_environment</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされている環境の Anypoint 環境 ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>24166311-4e5e-4091-b417-42307747267e</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_organization</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションがデプロイされている組織の Anypoint 組織 ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>24166311-4e5e-4091-b417-42307747267e</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_rtf_mulesoft_com_id</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform のアプリケーションデプロイメントの ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>194a32bf-bf7e-4c91-aa4e-44132e5aa76d</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_rtf_mulesoft_com_version</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform のアプリケーションデプロイメントの仕様バージョン ID を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>194a32bf-bf7e-4c91-aa4e-44132e5aa76d</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>labels_type</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドが実行されているデプロイメントの種別を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleApplication</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#テストメッセージの送信)テストメッセージの送信

テストメッセージを送信して、VM/ベアメタルの Runtime Fabric と外部ログ転送ソリューション間の接続を検証できます。

1. Runtime Manager のサイドバーナビゲーションで ​**\[Runtime Fabric\]**​ を選択します。
2. インストール中に使用された名前に基づいて、適用可能な Runtime Fabric を選択します。
3. **\[Log Forwarding (ログ転送)\]**​ タブを選択します。
4. **\[Forward application logs to an external service (外部サービスにアプリケーションログを転送)\]**​ を選択します。
5. サービスを選択し、ログ転送ソリューションで必要とされる項目を設定します。
6. 変更を保存して、設定を Runtime Fabric クラスターに適用します。
7. ログ転送ソリューションの設定とログ転送ソリューションへのアクセスをテストする手順は、次のとおりです。
    
    1. 選択したサービスのテストメッセージをトリガーします。
    2. ログ転送ソリューションに転送されたテキストを確認します。

## [](#アプリケーションごとの-anypoint-monitoring-または外部ログ転送の無効化)アプリケーションごとの Anypoint Monitoring または外部ログ転送の無効化

1. \[Runtime Manager\] に移動し、​**\[Applications (アプリケーション)\]**​ を選択します。
2. ログ転送の無効化の対象であるアプリケーションを選択します。
3. **\[Logs (ログ)\]**​ タブを選択します。
4. 該当するログ転送オプションを選択解除します。
    
    - **Forward logs to Anypoint Monitoring (Anypoint Monitoring にログを転送)**
    - **Forward logs to <third-party service> (<サードパーティサービス> にログを転送)**
5. **\[Deploy (デプロイ)\]**​ を選択してアプリケーションを再デプロイします。

## [](#他の外部サービスへのログの転送)他の外部サービスへのログの転送

VM/ベアメタルの Anypoint Runtime Fabric では、ログ転送出力プラグインを使用して、サポートされるサードパーティソリューション以外の外部のログソリューションにアプリケーションとクラスターのログを転送することもできます。Runtime Fabric に組み込まれたログ転送機能 (​`rsyslog`​ クライアントサービス) を使用すると、ログデータを TCP または UDP 経由で ​`rsyslog`​ サーバーに送信し、その場所で一元的にログの参照、保持、アラートの受信ができます。Logstash などのログソリューションでは、​`rsyslog`​ クライアントからログデータを受信するためのメソッドが提供されます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>複数行のログを有効にするには、ログエントリを左角括弧 ​<code>[</code>​ で開始する必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

1. ターミナルを使用して、コントローラー VM へのシェル/SSH 接続を開きます。
2. `log-forwarder.yaml`​ という名前のファイルを作成します。
3. 以下の表に基づいてカスタマイズした後、このファイルに次のコンテンツを追加します。
    
    kind: logforwarder
    version: v2
    metadata:
       name: log-forwarder
    spec:
       address: 192.168.100.1:514
       protocol: udp
    
    環境に応じて次の値を使用します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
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
<p><code>name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログ転送ルールの名前を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>address</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログデータを転送するエンドポイントとポートを指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>protocol</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>データの送信先のプロトコルを指定します。サポートされるプロトコルは TCP または UDP です。</p>
</div></div></td>
</tr>
</tbody>
</table>
4. コントローラー VM で次のコマンドを実行し、以前に作成したファイルを参照します。

gravity resource create log-forwarder.yaml

ログが外部のログソリューションに転送されます。

## [](#ログ転送の問題のトラブルシューティング)ログ転送の問題のトラブルシューティング

ログ転送の問題が発生した場合、次の手順を実行します。

- ログ転送設定でホストとポートの正しい情報が指定されていることを確認します。
- サーバー側の設定 (ネットワークなど) が正しいこと、およびサーバーにアクセスできることを確認します。
- ログ転送状況を確認します。
    
    1. \[Runtime Manager\] に移動し、​**\[Runtime Fabric\]**​ を選択します。
    2. Runtime Fabric の名前を選択して、管理ページを開きます。
    3. **\[Health Details (健全性の詳細)\]**​ タブを選択します。
    4. 必要に応じて、次の情報を確認します。
        
        - **\[Forwarding Logs To External Provider (外部プロバイダーにログを転送)\]**​ の状況が ​`Healthy`​ である。
        - **\[Forwarding Logs to Anypoint Monitoring (Anypoint Monitoring にログを転送)\]**​ の状況が ​`Healthy`​ である。
- RTF クラスター内で次のコマンドを実行します。
    
    - `kubectl -nrtf get pods -lapp=external-log-forwarder`​: すべての外部ログ転送ポッドのリストを確認します。これらのポッドの状態が ​`Running`​ であることを確認します。
    - `kubectl -nrtf logs -l app=external-log-forwarder`​: 外部ログ転送ポッドのログを参照します。

## [](#関連情報)関連情報

- [Anypoint Runtime Fabric でのアラートの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)
- [Runtime Fabric に Mule アプリケーションをデプロイする](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-to-runtime-fabric)