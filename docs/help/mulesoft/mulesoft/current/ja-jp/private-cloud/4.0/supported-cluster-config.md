---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ef7b212df37b1055295cbf1a11ae6e4f4a2feaeb7da26c7684ae2b832db106a
title: Anypoint Platform PCE がサポートする設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/supported-cluster-config.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/supported-cluster-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 597e8f81ffa16e362b081765e6410209f5e47c12f956ecd19eb74d5d5a82e59b
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Anypoint Platform PCE がサポートする設定

プラットフォームのパフォーマンス、安定性、高可用性を保証するため、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) は、Kubernetes (K8s) ノードで 4 ノードと 7 ノードの 2 つのネットワーク設定をサポートします。

## [](#anypoint-platform-pce-4-0-のアーキテクチャ)Anypoint Platform PCE 4.0 のアーキテクチャ

下図は、Anypoint Platform PCE のコンテキストにおける MuleSoft のプレーン (コントロールプレーンおよびランタイムプレーン) と、一般的なトラフィックフローを示しています。

![](/mulesoft/current/ja-jp/private-cloud/4.0/_images/pce4-diagram-architecture.png)

コントロールプレーン:

- 一部の Anypoint サービスは Kubernetes にデプロイされています (お客様の選択 - Anypoint Platform PCE v4.0 は RKE2、EKS-A、OpenShift をサポートします)。
- これにより、MuleSoft コントロールプレーンが構成されます。MuleSoft コントロールプレーンは、MuleSoft 統合アプリケーションおよび API のライフサイクル管理のための Web ベースの管理ツールです。
- Anypoint Platform PCE v4.0 以降、専用の Kubernetes コントロールプレーンを使用して、クラスター管理コンポーネントを顧客のワークロードから分離します。

ランタイムプレーン:

- MuleSoft はさまざまなランタイムプレーンを提供します。
- Anypoint Platform PCE のコンテキストでは、ハイブリッドランタイムプレーンを使用して MuleSoft コントロールプレーン経由でランタイムをデプロイおよび管理します。

以下の推奨事項と制限は次のいずれかのリソースに基づきます。 \* 8 コアおよび 32GB RAM の K8s ワーカーノード 4 台と専用の K8s コントロールプレーンノード 3 台で構成される小規模環境 (4 ノード)、または \* 8 コアおよび 32GB RAM の K8s ワーカーノード 7 台と専用の K8s コントロールプレーンノード 3 台で構成される大規模環境 (7 ノード)

## [](#mule-runtime-engine-および-mule-アプリケーション)Mule Runtime Engine および Mule アプリケーション

Anypoint Platform PCE でサポートされる Mule インスタンスと Mule アプリケーションの推奨数と最大数を次の表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">小規模クラスター (4 ノード) 構成</th>
<th class="tableblock halign-left valign-top">大規模クラスター (7 ノード) 構成</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての環境での Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループごとの Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターごとの最大 Mule インスタンス数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの管理対象の Mule アプリケーション数 (推奨)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200 未満</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">約 200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの管理対象の Mule アプリケーション数 (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Engine ごとの Mule アプリケーション数 (推奨)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25 未満</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25 未満</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Engine ごとの Mule アプリケーション数 (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">150</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーション数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションレプリカの数。アプリケーションはサーバーグループまたはクラスター内の複数の Mule インスタンスで実行できます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">24000</p></td>
</tr>
</tbody>
</table>

## [](#api-および-api-manager)API および API Manager

次の表は、Anypoint Platform PCE がサポートする API ごとの最大インスタンス数、クライアントアプリケーションの数、適用されたポリシー、および作成されたコントラクトを示しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">小規模クラスター (4 ノード) 構成</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">大規模クラスター (7 ノード) 構成</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API グループごとの最大インスタンス数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーション数 (ユーザーごと)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーション数 (ルート組織ごと)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルート組織ごとの最大 API インスタンスマネージャー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用済みのポリシー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">18000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">36000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">作成済みのコントラクト数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">24000</p></td>
</tr>
</tbody>
</table>

## [](#アクセス管理)アクセス管理

次の表は、Anypoint Platform PCE がサポートする最大のビジネスグループ数とアクセス管理のユーザー数を示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">小規模クラスター (4 ノード) 構成</th>
<th class="tableblock halign-left valign-top">大規模クラスター (7 ノード) 構成</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされるビジネスグループの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">75</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

[ID 管理とサポートされるプロバイダー](https://docs.mulesoft.com/jp/access-management/external-identity)​についての詳細は、アクセス管理のドキュメントを参照してください。

## [](#exchange)Exchange

次の表は、Anypoint Platform PCE がサポートする交換アセットの最大数およびファイルサイズ情報を示しています。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">小規模クラスター (4 ノード) 構成</th>
<th class="tableblock halign-left valign-top">大規模クラスター (7 ノード) 構成</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大 Exchange アセット数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60,000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60,000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UI を介してアセットをパブリッシュする場合の最大ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大非圧縮ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven を介してアセットをパブリッシュする場合の最大ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一アセットの連動関係の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大アイコンサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルごとのリソース (添付ファイル) の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルへの添付ファイルの最大リソースサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAML またはアセットポータルのインデックス可能な最大アセットコンテンツ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織ごとのカテゴリの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織ごとのカスタム設定の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポータル内のページの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページ名の最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">128 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">128 文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レビュータイトルの最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レビューテキストの最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2048 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2048 文字</p></td>
</tr>
</tbody>
</table>

## [](#api-designer-および-api-モッキングサービス)API Designer および API モッキングサービス

4 ノード設定と 7 ノード設定の両方に次が適用されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロジェクトの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バージョン管理システムにより制限される</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">同時ユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービスインスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API バージョンごとに 1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービスユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Anypoint Platform PCE の概要](https://docs.mulesoft.com/jp/private-cloud/4.0/)