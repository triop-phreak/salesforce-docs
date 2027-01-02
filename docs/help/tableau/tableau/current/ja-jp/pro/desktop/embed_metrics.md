---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f55892456e610003d94f859fcaaffbe52803ad61c4cd5be551d14312d73d39fc
title: Web ページへのメトリクスの埋め込み (廃止)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_metrics.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a9e4c37bef39dc3f79938bf8c0a26c92acd293224cd75bc96206a1f66b8e44e
description: Embed legacy metrics into webpages. This retired feature was replaced by Tableau Pulse.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Web ページへのメトリクスの埋め込み (廃止)

**従来のメトリクス機能の廃止**

Tableau の従来のメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。2023 年 10 月に、Tableau は Tableau Cloud および Tableau Server バージョン 2023.3 に従来のメトリクスを埋め込む機能を廃止しました。Tableau Pulse では、メトリクスを追跡し、データについて質問するためのエクスペリエンスが向上しました。新しいエクスペリエンスの詳細については、[「Tableau Pulse を使用したメトリクスの作成」](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm)を参照し、廃止される機能のについては、[「メトリクスの作成とトラブルシューティング (廃止)」](https://help.tableau.com/current/online/ja-jp/metrics_create.htm)を参照してください。

メトリクスを埋め込んで、ビューアーに最も関連性の高いコンテキストで、他の Web コンテンツと一緒にメトリクスを表示することができます。Tableau Server または Tableau Cloud でデータに直接接続しているため、埋め込みメトリクスを読み込むと、利用可能な最新のデータを取得できます。

メトリクスを Web ページに埋め込むには、Tableau Server または Tableau Cloud で提供されている HTML 埋め込みコードをコピーするか、以下に示す JavaScript の例を使用します。メトリクスが同じ Tableau サイトからのものである限り、1 つのページに複数のメトリクスを埋め込むことができます。

埋め込みメトリクスは、Tableau Cloud および Tableau Server でサポートされているものと同じ Web ブラウザーで機能します。サポートされているブラウザーのリストについては、[技術仕様](https://www.tableau.com/ja-jp/products/techspecs)を参照してください。埋め込みは Safari でサポートされていますが、埋め込みコンテンツを表示するには、ビューアーは \[サイト越えトラッキングを防ぐ\] をオフにする必要があります。

埋め込みメトリクスの埋め込みコードとパラメーターは、埋め込みビューに使用されるものとは異なります。埋め込みビューの詳細については、[Web ページへのビューの埋め込み](https://help.tableau.com/current/pro/desktop/ja-jp/embed.htm)を参照してください。

**注:** Tableau 管理者は、埋め込みが許可されるサイトを制限したり、埋め込みを完全に無効にしたりできます。埋め込みメトリクスが読み込まれない場合は、管理者に問い合わせて、メトリクスが埋め込まれているサイトが埋め込み許可リストに含まれていることを確認してください。詳細については、「[埋め込みに関する Tableau サイトの設定](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_site.html)」を参照してください。

## 埋め込みコードをコピーする

メトリクスを埋め込む最も速い方法は、Tableau が提供する埋め込みコードをコピーすることです。

1. Tableau Cloud または Tableau Server で、埋め込むメトリクスの詳細ページに移動します。
2. \[メトリクスの共有\] ボタンをクリックします。
3. \[埋め込みコードのコピー\] をクリックします。  
    ![共有ダイアログの \[埋め込みコードのコピー\] ボタン](Img/share_embed_code_metrics.png)
4. メトリクスを埋め込む Web ページに埋め込みコードを貼り付けます。

## 独自の埋め込みコードを書く

Tableau Server または Tableau Cloud から埋め込みコードをコピーすると、オプションのパラメーターなしで、HTML 埋め込みコードがコピーされます。埋め込みメトリクスをより細かく制御したい場合は、HTML をカスタマイズするか、JavaScript の例を使用して独自のスクリプトを作成できます。

### HTML の例

```
<tableau-metric
	src='https://mycompany/#/metrics/1'
	link-target='https://example.com'>
</tableau-metric>
<script type='module' src='https://mycompany/javascripts/api/tableau.metric.1.latest.min.js'></script>
```

### JavaScript の例

```
<div id='metricDiv'/>
<script type='module'>
	import { TableauMetric } from 'https://mycompany/javascripts/api/tableau.metric.1.latest.min.js';
				
	let metric = new TableauMetric();

	metric.src = 'https://mycompany/#/metrics/1';
	metric.linkTarget = 'https://example.com';document.getElementById('metricDiv').appendChild(metric);
</script>
```

## 埋め込みコードのパラメーター

埋め込みコードのパラメーターを使用して、HTML と JavaScript の両方の埋め込みオプションをカスタマイズできます。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>パラメーター</th>
                            <th>値</th>
                            <th>説明</th>
                            <th>例</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>src<br>(必須)</td>
                            <td>文字列</td>
                            <td>Tableau Server または Tableau Cloud でのメトリクスの URL。</td>
                            <td><code>https://mycompany/#/metrics/1</code>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>link-target (HTML)</p>
                                <p>linkTarget (JavaScript)<br></p>
                                <p>(オプション)</p>
                            </td>
                            <td>文字列</td>
                            <td>メトリクスをクリックした場合にビューアーが誘導される URL。ターゲットが指定されていない場合、埋め込みメトリクスはソース URL にリンクされます。</td>
                            <td><code>http://example.com</code>
                            </td>
                        </tr>
                    </tbody>
                </table>

## 埋め込みメトリクスの認証

埋め込みメトリクスは、Tableau Server および Tableau Cloud で使用されるものと同じライセンスおよびパーミッションの制限に従います。埋め込みメトリクスを表示するには、ビューアーは、メトリクスが埋め込まれている Tableau サイトのアカウントにサインインする必要があります。埋め込みビューとは異なり、埋め込みメトリクスでは、ゲスト アカウントを使用して、サインインしていないビューアーにメトリクスを表示することはできません。

別のタブで Tableau Server または Tableau Cloud にサインインしていないビューアーは、埋め込みメトリクス自体からサインインするように求められます。埋め込みメトリクスから正常にサインインするには、サードパーティの Cookie を許可するようにビューアーのブラウザーを構成する必要があります。

埋め込みメトリクスは、信頼できる認証以外に、Tableau Server および Tableau Cloud のすべての認証方法をサポートします。Tableau Server から埋め込まれたメトリクスの場合、サーバーは通信を保護するために HTTPS を使用する必要があります。

埋め込みメトリクスのシングル サインオン エクスペリエンスを有効にするには、Tableau 管理者は、Tableau Server と外部認証サーバー (Tableau Server のみ) の間または Tableau 接続アプリと Web ページの間で信頼関係を構成する必要があります。詳細については、[Tableau Serverヘルプの「EAS を登録して埋め込みコンテンツの SSO を有効にする」](https://help.tableau.com/current/server-linux/ja-jp/connected_apps_eas.htm)または Tableau Cloud ヘルプの[「Tableau 接続アプリを構成して埋め込みコンテンツの SSO を有効にする」](https://help.tableau.com/current/online/ja-jp/connected_apps.htm)を参照してください。

## メトリクス URL の構成方法

メトリクスを埋め込むには、メトリクス URL と、メトリクスのレンダリングに使用される JavaScript の URL を指定します。メトリクス URL は、Tableau Cloud、単一サイトの Tableau Server 環境、マルチサイトの Tableau Server 環境でそれぞれわずかに異なるパターンに従って構成されます。URL のフォーマット方法がわからない場合は、埋め込みコードをコピーしてください。これには、メトリクス URL と JavaScript URL の両方が含まれています。

メトリクスは、Tableau Server または Tableau Cloud でホストされる必要があります。ローカル ファイルからメトリクスを埋め込むことはできません。

### メトリクス URL の構成

- Tableau Cloud サイト: `https://<pod>.online.tableau.com/#/site/<sitename>/metrics/<metric>`
- Tableau Server 単一サイト (またはデフォルト サイト): `https://<servername>/#/metrics/<metric>`
- Tableau Server マルチサイト: `https://<servername>/#/site/<sitename>/metrics/<metric>`

### JavaScript URL の構成

メトリクス URLは、埋め込み元のサイトに基づいて変更されますが、メトリクスをレンダリングする JavaScript の URL は、サイトが含まれていないため変更されません。

- Tableau Cloud サイト: `https://<pod>.online.tableau.com/javascripts/api/tableau.metric.1.latest.min.js`
- Tableau Server: `https://<servername>/javascripts/api/tableau.metric.1.latest.min.js`