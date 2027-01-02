---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df141b657ae4ecfc1011b6832a8117bf4eaf06a0297cd552d51abc6be84c6e48
title: CloudHub 2.0 の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/index.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a23a796bf3b2424136112e65b9c9d9b59d615fbbd659fd067c969ebccba7e57b
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# CloudHub 2.0 の概要

CloudHub 2.0 は、完全に管理されコンテナ化されたサービスとしてのインテグレーションプラットフォーム (iPaaS) であり、API とインテグレーションを軽量コンテナとしてクラウドにデプロイできます。

## [](#cloudhub-2-0-でデプロイする理由は)CloudHub 2.0 でデプロイする理由は?

CloudHub 2.0:

- 世界の 12 リージョンにわたるデプロイメントを提供。
- 拡張性の高いトランザクション量をサポートするために、インフラストラクチャと組み込みサービスを動的に拡大または縮小。
- セキュリティポリシーが組み込まれ、暗号化されたシークレット、ファイアウォールコントロール、制限されたシェルアクセスでサービスと機密データを保護。
- Anypoint Platform 内で保管時および送信時に証明書、パスワード、その他の機密設定データを暗号化。
- 各 Mule インスタンスとサービスを個別のコンテナとして実行することにより、標準化された分離境界を提供。

CloudHub 2.0 の価格情報については、アカウントエグゼクティブまたはアカウント開発担当者にお問い合わせください。

## [](#cloudhub2-hyperforce)コントロールプレーンごとの CloudHub 2.0 機能

すべての CloudHub 2.0 機能は、すべてのコントロールプレーンでサポートされますが、いくつかの例外があり、デプロイメントリージョンによって異なります。

- デフォルトのエグレストラフィックルート (0.0.0.0) を削除すると、CloudHub 2.0 で Anypoint Monitoring が失敗する可能性があります。
- エンドポイント URL 形式で ​`cloudhub.io`​ の前にリージョンサフィックスが必要な場合と、そうでない場合があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col>
<col style="width: 15%;">
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub 2.0 機能</th>
<th class="tableblock halign-left valign-top">US クラウド</th>
<th class="tableblock halign-left valign-top">EU クラウド</th>
<th class="tableblock halign-left valign-top">カナダクラウド</th>
<th class="tableblock halign-left valign-top">日本クラウド</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルトルートの削除</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用可能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用不可</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用不可</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エンドポイント URL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リージョンサフィックスなし: <code><a href="https://*.10u6w7.usa-e1.cloudhub.io" class="bare">https://*.10u6w7.usa-e1.cloudhub.io</a></code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リージョンサフィックスが必要: <code><a href="https://*.10u6w7.usa-e1.eu1.cloudhub.io" class="bare">https://*.10u6w7.usa-e1.eu1.cloudhub.io</a></code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リージョンサフィックスが必要: <code><a href="https://*.10u6w7.ca-c1.cloudhub.io" class="bare">https://*.10u6w7.ca-c1.cloudhub.io</a></code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リージョンサフィックスが必要: <code><a href="https://*.10u6w7.jp-e1.cloudhub.io" class="bare">https://*.10u6w7.jp-e1.cloudhub.io</a></code></p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [CloudHub 2.0 の機能](https://docs.mulesoft.com/jp/cloudhub-2/ch2-features)
- [非公開スペースの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure)
- [非公開ネットワークリージョン](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#private-network-region)