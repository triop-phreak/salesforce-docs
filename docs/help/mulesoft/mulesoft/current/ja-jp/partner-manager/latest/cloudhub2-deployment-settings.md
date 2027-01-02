---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b3c9e64cbc36b345066c12528dcc0bb3646d465e44c26f12cda2143cc6a2ddc7
title: CloudHub 2.0 デプロイメント設定の定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/cloudhub2-deployment-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4279b78ac2cb35f3b436add1c74d413bc0f9aa3407b5221351afc605d69fc6d4
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# CloudHub 2.0 デプロイメント設定の定義

Anypoint Partner Manager を CloudHub 2.0 にデプロイするための設定を定義するには、Partner Manager をデプロイするビジネスユニットと環境にアクセスしてから、次の手順を実行します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager デプロイメントの対象種別。​<strong>[CloudHub 2.0]</strong>​ を選択します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Version (ランタイムバージョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager アプリケーションを実行する Mule Runtime Engine のバージョン。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 LTS (Java 8 を使用)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Min Mule Version override (最小 Mule バージョン上書き)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ランタイムアプリケーションのデプロイに必要な Mule Runtime の最小バージョン。</p>
<p class="tableblock">最小 Mule バージョンを設定すると、Partner Manager でデプロイされた Mule Runtime アプリケーションに​<a href="https://docs.mulesoft.com/mule-runtime/latest/feature-flagging#configure-feature-flags-for-a-mule-application" class="xref page">機能フラグ</a>​のメカニズムを適用できます。</p>
<p class="tableblock">&lt;DOCTYPE&gt; タグを使用して cXML メッセージを処理する場合、​<code>minMuleVersion</code>​ を 4.5.0 以上に設定する必要があります。以前のバージョンから移行している場合は、​<code>minMuleVersion</code>​ を変更する前に既存のワークフローでエンドツーエンドの回帰テストを実行する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>なし (4.3.0 を使用)</p>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイメント対象</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager ランタイムアプリケーションをデプロイする共有スペースまたは非公開スペース。すべてのアクティブなメッセージフローが既存の対象にデプロイされなくなったら、デプロイメント対象を変更できます。これらのインスタンスのリージョンを変更するには、メッセージフローをアンデプロイし、リージョンを変更してから、メッセージフローを再デプロイします。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 Partner Manager エンドポイントアプリケーションの予約済みの CPU スペース、CPU スペースの上限、メモリ容量。Partner Manager は、エンドポイントプロトコルと方向 (受信または送信) の組み合わせごとに、汎用の Mule アプリケーションをランタイムにデプロイします。</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
Partner Manager は、各 AS2 および HTTPS インバウンドエンドポイント設定を個別の Mule アプリケーションとしてデプロイします。同じエンドポイント設定を複数のパートナーおよびメッセージ種別で再利用できます。
</td>
</tr>
</tbody></table>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.1 vCore</p></td>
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
</tbody>
</table>
    
    サイズ変更に関するサポートが必要な場合は、MuleSoft アカウントチームまでお問い合わせください。
3. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

[Partner Manager ランタイムアプリケーションのデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager)