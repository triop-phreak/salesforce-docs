---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36df94f39f162ae452f10b04b55ca10e9e5afd0f9562235bb482c868eb8fcaf6
title: ログデータの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/viewing-log-data.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/viewing-log-data
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b03ae7339415b9794e244a43441f79a2d9ed0cc994c0e189c835f108d4d11700
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# ログデータの表示

CloudHub により、各ワーカーのデプロイメントのメッセージとイベントおよび Mule Runtime Engine ログを含むログデータへのアクセスが可能になります。

ログと診断は、現在 CloudHub ワーカーにデプロイされたアプリケーションのみで使用可能です。 ローカルサーバーにデプロイされたアプリケーションの場合、外部の分析ソフトウェアにデータを送信できます。 [「外部分析ツールへのデータのエクスポート」](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)​を参照してください。

以下の手段により、さらに詳細な検索やログ管理を行うことができます。

- Anypoint Monitoring を使用する。
    
    [「Anypoint Monitoring の概要」](https://docs.mulesoft.com/jp/monitoring/)​を参照してください。
- Log4j 設定を使用して CloudHub アプリケーションをログシステムに統合する。
    
    [「Log4j を使用したログシステムとのインテグレーション」](https://docs.mulesoft.com/jp/cloudhub/custom-log-appender)​を参照してください。

## [](#ログの表示)ログの表示

CloudHub にデプロイされたアプリケーションのログを表示する手順は、次のとおりです。

1. Anypoint Platform で、​**\[Runtime Manager\]**​ を選択します。
2. Runtime Manager ナビゲーションメニューで ​**\[Applications (アプリケーション)\]**​ をクリックし、アプリケーション名をクリックします。
3. ナビゲーションメニューで ​**\[Logs (ログ)\]**​ をクリックします。
4. **\[Deployments (デプロイメント)\]**​ セクションで、日付、デプロイメント、システムログ、ワーカーで出力を絞り込みます。
    
    検索条件の適用を解除するには、日付のチェックボックスをオフにします。
    
    ![「Deployments (デプロイメント)」 セクションのデプロイメントでログ出力を絞り込みます。](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-logs-deploy.png)
    
    Figure 1. 矢印は、​**\[Deployments (デプロイメント)\]**​ セクションのデプロイメントでログ出力を絞り込むためのチェックボックスを示しています。

## [](#ログのダウンロード)ログのダウンロード

CloudHub デプロイメントの各ワーカーについて、そのワーカーのアクティビティに固有のログをダウンロードできます。

1. **\[Deployments (デプロイメント)\]**​ セクションで、ログをダウンロードする日付とワーカーを選択します。
2. ワーカーのダウンロードアイコンをクリックして、​**\[Logs (ログ)\]**​ を選択します。
    
    ![「Deployments (デプロイメント)」 セクションのワーカー別にログ出力をダウンロードします。](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-logs-download.png)
    
    Figure 2. 矢印は、​**\[Deployments (デプロイメント)\]**​ セクションのデプロイメント別にログ出力をダウンロードするためのアイコンを示しています。

CloudHub では、ログ出力を ​`_deploymentID_​._instanceID_​-​_workerNumber_​.log`​ の形式でテキストファイルにダウンロードします。 ログファイルを表示するには、テキストエディターを使用します。

CloudHub のアプリケーションログを、監査、分析、または同様の目的で定期的にアーカイブまたはダウンロードする必要がある場合は、カスタムログアペンダーを使用してログを抽出します。 [「Log4j を使用したログシステムとのインテグレーション」](https://docs.mulesoft.com/jp/cloudhub/custom-log-appender)​を参照してください。

## [](#診断のダウンロード)診断のダウンロード

診断には、各デプロイメントの各 CloudHub ワーカーの Java スレッドダンプが表示されます。これらはサーバーの現在の状態を示し、デバッグとサポートに役立ちます。

3.8.0 より前の Mule バージョン (バージョン 3.7.4 を除く) で実行されるアプリケーションでは、診断は利用できません。

診断をダウンロードする手順は次のとおりです。

1. **\[Deployments (デプロイメント)\]**​ セクションで、診断をダウンロードする日付とワーカーを選択します。
2. ワーカーのダウンロードアイコンをクリックして、​**\[Diagnostics (診断)\]**​ を選択します。
    
    ![「Deployments (デプロイメント)」 セクションのワーカー別に診断をダウンロードします。](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-logs-diag-download.png)
    
    Figure 3. 矢印は、​**\[Deployments (デプロイメント)\]**​ セクションのワーカー別に診断をダウンロードするためのアイコンを示しています。

CloudHub では、診断出力を ​`_appName_​-instance-​_instanceID_​-​_workerNumber_​-diag.txt`​ の形式でテキストファイルにダウンロードします。 診断ファイルを表示するには、テキストエディターを使用します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-tip" title="Tip"></i>
</td>
<td class="content">
<div class="paragraph">
<p>次の URL を使用して診断ファイルを直接ダウンロードすることもできます。</p>
</div>
<div class="paragraph">
<p><code>api/v2/applications/​<em>appName</em>​/instances/​<em>instanceId</em>​/diagnostics</code></p>
</div>
</td>
</tr>
</tbody></table>

## [](#mule-ログをダウンロードする)Mule ログをダウンロードする

Mule ログには、CloudHub 用の Mule Runtime Engine のログが表示されます。 Mule ログにはアプリケーションとライフサイクルイベントに関する情報が含まれます。 たとえば、Mule サービスまたはアプリケーションの開始、デプロイ、停止、またはアンデプロイ時にログにエントリが記録されます。

1. **\[Deployments (デプロイメント)\]**​ セクションで、Mule ログをダウンロードする日付とワーカーを選択します。
2. ワーカーのダウンロードアイコンをクリックして、​**\[Mule Logs (Mule ログ)\]**​ を選択します。
    
    ![「Deployments (デプロイメント)」 セクションで Mule ログ出力をダウンロードします。](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-logs-mule-download.png)
    
    Figure 4. 矢印は、​**\[Deployments (デプロイメント)\]**​ セクションのデプロイメント別に Mule ログ出力をダウンロードするためのアイコンを示しています。

CloudHub では、Mule ログ出力を ​`_appName_​-instance-​_instanceID_​-​_workerNumber_​-mule_ee.log`​ の形式でテキストファイルにダウンロードします。 ログファイルを表示するには、テキストエディターを使用します。

Mule ログについての詳細は、​[「Runtime Log (ランタイムログ)」](https://docs.mulesoft.com/mule-runtime/latest/logging-in-mule#runtime-log)​を参照してください。

## [](#デプロイメント履歴の永続性)デプロイメント履歴の永続性

CloudHub は、非アクティブなデプロイメント履歴をデプロイメントの最終更新時間に基づいて最大 30 日間保存します。

## [](#ログの永続性)ログの永続性

CloudHub では、ログは、ワーカーごとにアプリケーションあたり最大 100 MB または最長 30 日間のいずれかの制限に達するまで保存されます。

## [](#ログのタイムゾーン)ログのタイムゾーン

CloudHub では、ログデータは協定世界時 (UTC) で保存されますが、コンソールにはコンピューターのローカルタイムゾーンを使用してログが表示されます。

## [](#検索ログ)検索ログ

特定の値を含むログを検索したり、日付や優先度でログを検索したりできます。

ログを検索する手順は次のとおりです。

1. 検索ボックスに値を入力するか、または ​**\[Advanced (詳細)\]**​ をクリックして、時刻、日付、日付範囲、およびメッセージ優先度を指定してログを検索します。
2. **\[Apply (適用)\]**​ をクリックします。
    
    ![「Logs (ログ)」 ページで 「Advanced (詳細)」 検索と 「Priority (優先度)」 を表示します。](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-logs-search-adv.png)
    
    Figure 5. このスクリーンショットは ​**\[Logs (ログ)\]**​ ページの (​**1**​) ​**\[Advanced (詳細)\]**​ 検索と (​**2**​) ​**\[Priority (優先度)\]**​ を示しています。

クエリを使用して検索できます。詳細は、​[「ログ検索構文」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-log-search-syntax)​を参照してください。

### [](#日時による検索)日時による検索

**\[Date & Time (日時)\]**​ 検索条件では、日付範囲を指定してログを検索できます。可能な値:

- **Last hour (過去 1 時間)**
- **Last 24 hours (過去 24 時間)**
- **Last week (先週)**
- **Last month (先月)**

### [](#メッセージの優先度による検索)メッセージの優先度による検索

**\[Priority (優先度)\]**​ 検索条件では、ログの特定のイベントを表示できます。表の​**コマンド**​列に示すように、検索ボックスに​`priority<type>`​を入力してさまざまな優先度を指定することもできます。

可能な値:

<table class="tableblock frame-all grid-all stretch">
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
<p><code>ERROR</code></p>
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
<p><code>FATAL</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションが失敗した場合の致命的なメッセージのみをリストします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>priority:FATAL</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>INFO</code></p>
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
<p><code>SYSTEM</code></p>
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
<p><code>CONSOLE</code></p>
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
<p><code>WARN</code></p>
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
<p><code>DEBUG</code></p>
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

## [](#関連情報)関連情報

- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [外部分析ツールへのデータのエクスポート](https://docs.mulesoft.com/jp/runtime-manager/sending-data-from-arm-to-external-analytics-software)
- [Log4j を使用したログシステムとのインテグレーション](https://docs.mulesoft.com/jp/cloudhub/custom-log-appender)
- [アプリケーションとサーバーの監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)
- [ログの設定](https://docs.mulesoft.com/mule-runtime/latest/logging-in-mule)
- [ログ検索構文](https://docs.mulesoft.com/jp/cloudhub/cloudhub-log-search-syntax)