---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5104026c100c600fd1ba9e0dbf3a877420274bc4bea5b42c3dfff2974e590ef4
title: デプロイメントとサーバーの拡張
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/runtime-dep-serv-limits.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/runtime-dep-serv-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c42f44d0abb3838cd07b643c8e9f467ac287d480fd103c0aba817713cf82d1e
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# デプロイメントとサーバーの拡張

プラットフォームの安定性とパフォーマンスを確保するために、Anypoint Platform にはハイブリッドデプロイメントシナリオでのデプロイメント数、対象数、サーバー数に、次の推奨される制限とハード制限があります。これらの制限は、ビジネスグループ内の環境に固有です。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><em>対象</em>​は、Mule アプリケーションの宛先 (サーバーグループ、クラスター、オンプレミス Mule インスタンスなど) です。 たとえば、8 個のサーバー (Mule インスタンス) で構成されるサーバーグループで 1 つの対象が構成されます。</td></tr></tbody></table>

これらの制限を超えて追加のデプロイメントまたはサーバーを作成するには、別のアカウント、環境、またはビジネスグループを使用できます。同じ環境内でこれらの制限を超えるには、カスタマーサクセス担当者にお問い合わせください。

ハイブリッドデプロイメントシナリオでのデプロイメント数のテスト済みの推奨される制限は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">テスト済み/推奨される制限</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの最大デプロイメント数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッド対象ごとの最大デプロイメント数 (Runtime Fabric 以外)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションごとの最大プロパティ数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">300</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub とスタンドアロンの最大デプロイメントサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 と Runtime Fabric の最大デプロイメントサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">350 MB</p></td>
</tr>
</tbody>
</table>

ハイブリッドデプロイメントシナリオでのサーバー数のハード制限は次のとおりです。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">ハード制限</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大サーバー数 (Runtime Fabric 以外)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループごとの最大サーバー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターごとの最大サーバー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

任意の数のクラスターまたはサーバーグループで組み合わせることができるサーバーの最大数は 500 です。サーバーグループとクラスターの組み合わせの最大数も 500 です。

## [](#関連情報)関連情報

- [サーバー、サーバーグループ、クラスター](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)