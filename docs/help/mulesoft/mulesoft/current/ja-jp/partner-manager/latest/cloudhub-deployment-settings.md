---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f1a7464b7145cea76e11eb76731e3b31ef81f5e016932ff35148423fa81f9896
title: CloudHub 1.0 デプロイメント設定の定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/cloudhub-deployment-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84e5b6595f18a554b48004023b939bf276d551d212c533f2341a9c4c6239ea2a
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# CloudHub 1.0 デプロイメント設定の定義

Anypoint Partner Manager を CloudHub 1.0 にデプロイするための設定を定義するには、Partner Manager をデプロイするビジネスユニットと環境にアクセスしてから、次の手順を実行します。

1. アクセス管理の ​**\[Configure a Partner Manager environment (Partner Manager 環境を設定)\]**​ ウィンドウで、次の一般設定を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment Target Type (デプロイメントの対象種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager デプロイメントの対象種別。​<strong>[CloudHub 1.0]</strong>​ を選択します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイムバージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager アプリケーションを実行する Mule Runtime Engine のバージョン。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Min Mule Version override (最小 Mule バージョン上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイムアプリケーションのデプロイに必要な Mule Runtime の最小バージョン。</p>
<p class="tableblock">最小 Mule バージョンを設定すると、Partner Manager でデプロイされた Mule Runtime アプリケーションに​<a href="https://docs.mulesoft.com/mule-runtime/latest/feature-flagging#configure-feature-flags-for-a-mule-application" class="xref page">機能フラグ</a>​のメカニズムを適用できます。</p>
<p class="tableblock">&lt;DOCTYPE&gt; タグを使用して cXML メッセージを処理する場合、​<code>minMuleVersion</code>​ を 4.5.0 以上に設定する必要があります。以前のバージョンから移行している場合は、​<code>minMuleVersion</code>​ を変更する前に既存のワークフローでエンドツーエンドの回帰テストを実行する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<code>[None (なし)]</code>​ を選択した場合、Partner Manager では、デフォルトで ​<code>4.3.0</code>​ が最小 Mule バージョンとして使用されます。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub Region (CloudHub リージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager ランタイムアプリケーションをデプロイする CloudHub のリージョン。アクティブなメッセージフローが既存のリージョンにデプロイされている場合、リージョンを変更できません。この場合にリージョンを変更するには、メッセージフローをデプロイ解除する必要があります。リージョンの変更後にメッセージフローを再デプロイできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループの Runtime Manager 設定から取得される</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Region (Anypoint MQ リージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">この値は指定された CloudHub リージョンに基づいて自動的に割り当てられ、変更はできません。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Automatically restart app when not responding (応答しない場合にアプリケーションを自動的に再起動)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">監視システムで問題が検出されたときにアプリケーションを自動的に再起動するように CloudHub に指示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択</p></td>
</tr>
</tbody>
</table>
2. **\[Applications (アプリケーション)\]**​ を選択し、次のアプリケーション設定を入力します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Each B2B endpoint (各 B2B エンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">各 Partner Manager エンドポイントの予約済みの CPU スペース、CPU スペースの上限、メモリ容量。Partner Manager は、エンドポイントプロトコルと方向 (受信または送信) の組み合わせごとに、汎用の Mule アプリケーションをランタイムにデプロイします。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>0.1 vCore</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B API Replication Service (B2B API 複製サービス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B API 複製サービスの予約済みの CPU スペース、CPU スペースの上限、メモリ容量。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2 vCore</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B Document Processing Service (B2B ドキュメント処理サービス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2B ドキュメント処理サービスの予約済みの CPU スペース、CPU スペースの上限、メモリ容量。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.2 vCore</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploy HTTP/AS2 apps to private port (非公開ポートに HTTP/AS2 アプリケーションをデプロイ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規作成された AS2、HTTP、HTTPS エンドポイントを自動的に非公開ポートにデプロイするように CloudHub に指示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択</p></td>
</tr>
</tbody>
</table>
    
    サイズ変更に関するサポートが必要な場合は、MuleSoft アカウントチームまでお問い合わせください。
3. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

[Partner Manager ランタイムアプリケーションのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager)