---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 68fc916ba68fb35785466b7ace4ee9eac91b2b785291a35fbca464201a4a9260
title: API Manager の制限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/limits.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3edb4f2e5396e6276d87f8c42006aeb16bf4219aa8a652f94f7c067cff9852b9
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API Manager の制限

## [](#api-グループの制限)API グループの制限

API Manager では、各ビジネスグループで許可される機能の数が制限されています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限</th>
<th class="tableblock halign-right valign-top">値</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループあたりの API グループ数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1200</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループあたりの API グループバージョン数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>1200</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループあたりの API グループインスタンス数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>2000</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#アップストリームサービスの制限)アップストリームサービスの制限

API Manager では、1 つのコンシューマーエンドポイントを介して公開できるアップストリームサービスの数が制限されています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">制限</th>
<th class="tableblock halign-right valign-top">値</th>
<th class="tableblock halign-left valign-top">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ごとのアップストリーム</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>50</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API あたりのルート数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>50</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルートあたりのアップストリーム数</p>
</div></div></td>
<td class="tableblock halign-right valign-top"><div class="content"><div class="paragraph">
<p>10</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

## [](#api-アラートの制限)API アラートの制限

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">機能</th>
<th class="tableblock halign-left valign-top">Gold</th>
<th class="tableblock halign-left valign-top">Platinum</th>
<th class="tableblock halign-left valign-top">Titanium</th>
<th class="tableblock halign-left valign-top">Integration Starter</th>
<th class="tableblock halign-left valign-top">Intergration Advanced</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ログ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence" class="xref page">Runtime Manager</a>​ のドキュメントに記載</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence" class="xref page">Runtime Manager</a>​ のドキュメントに記載</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">購入したストレージサイズの 10% に当たる追加のストレージを検索可能なログのインデックスに利用できます。サブスクリプションごとに領域を占めます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence" class="xref page">Runtime Manager</a>​ のドキュメントに記載</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログは、価格設定パッケージで利用できる全領域を占めることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>検索可能なログ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">購入したストレージサイズの 10% に当たる追加のストレージを検索可能なログのインデックスに利用できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">購入したストレージサイズの 10% に当たる追加のストレージを検索可能なログのインデックスに利用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>アプリケーションメトリクスの保持</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>拡張 API メトリクスの保持</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日。​<strong>[Client Applications (クライアントアプリケーション)]</strong>​ タブのデータの制限は 1 時間です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日。​<strong>[Client Applications (クライアントアプリケーション)]</strong>​ タブのデータの制限は 1 時間です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日。​<strong>[Client Applications (クライアントアプリケーション)]</strong>​ タブのデータは 1 時間に制限されます。
カスタムダッシュボードの高度なモードの ​<code>api_path_metric</code>​ テーブルと ​<code>api_client_ip_metric</code>​ テーブルのデータは 1 時間に制限されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日。​<strong>[Client Applications (クライアントアプリケーション)]</strong>​ タブのデータの制限は 1 時間です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 日。​<strong>[Client Applications (クライアントアプリケーション)]</strong>​ タブのデータは 1 時間に制限されます。
カスタムダッシュボードの高度なモードの ​<code>api_path_metric</code>​ テーブルと ​<code>api_client_ip_metric</code>​ テーブルのデータは 1 時間に制限されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>カスタムメトリクスの保持</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">本番環境では 365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">本番環境では 365 日</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>サーバーおよび Mule アプリケーションの基本アラート</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織の本番 vCore の数 x 50 + 100 個。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーまたはアプリケーションあたり 6 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーまたはアプリケーションあたり 10 アラート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>API の基本アラート</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API インスタンスあたり 6 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API インスタンスあたり 6 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API インスタンスあたり 10 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API インスタンスあたり 6 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API インスタンスあたり 10 アラート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>詳細アラート</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">親組織あたり 20 アラート</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションまたは API インスタンスあたり 10 アラート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>テレメトリーエクスポーター接続</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織あたり 10 接続</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">利用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織あたり 10 接続</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>ログの切り捨て</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行あたり最大 8 KB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行あたり最大 8 KB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行あたり最大 8 KB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行あたり最大 8 KB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行あたり最大 8 KB</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">最小画面解像度 1024x768 ピクセルを使用します。</td></tr></tbody></table>