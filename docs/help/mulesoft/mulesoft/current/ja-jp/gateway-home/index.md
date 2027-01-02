---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db6c082df3849c68da2566d7a06faf271206e2ee748d5abaed4167520ad32cf8
title: Anypoint Platform ゲートウェイの概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway-home/index.md
canonical_url: https://docs.mulesoft.com/jp/gateway-home/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45d1919b332d6864fb9f99686f1672da9424eab3fd32ed7a0fdb53323877830e
description: MuleSoft Documentation Site
products:
  - ゲートウェイ
latest: true
---
# Anypoint Platform ゲートウェイの概要

API ゲートウェイは、クライアントアプリケーションと一連のマイクロサービスまたはバックエンド API 間の仲介役です。要求のルーティング、レート制限、キャッシュ、認証、承認、セキュリティ、監視、ログ記録を行います。

ゲートウェイを使用すると、バックエンド API とサービスの上に専用のオーケストレーションレイヤーを追加できるため、実装からオーケストレーションを切り離すことができます。

Anypoint Platform には、API を管理して保護するための 2 つのゲートウェイ商品があります。

- [Anypoint Flex Gateway](#anypoint_flex_gateway)
- [Anypoint Mule ゲートウェイ](#anypoint_mule_gateway)

## [](#anypoint_flex_gateway)Anypoint Flex Gateway

Anypoint Flex Gateway は、実行されている場所を問わずに API を管理して保護するように設計された、Envoy ベースの超高速かつ軽量の API ゲートウェイです。 DevOps や CI/CD のワークフローとシームレスに統合できる Anypoint Flex Gateway は、要求量の多いアプリケーションやマイクロサービスで求められるパフォーマンスを保証しつつ、あらゆる環境でエンタープライズセキュリティと容易な管理を実現します。

詳細は、[Omni Gateway Overview](https://docs.mulesoft.com/gateway/latest/)を参照してください。

## [](#anypoint_mule_gateway)Anypoint Mule ゲートウェイ

Mule Runtime Engine には、埋め込み Mule ゲートウェイが含まれています。API Manager のガバナンス機能を使用して、調整、セキュリティ、キャッシュ、ログなどの機能を API に適用できます。

Mule ゲートウェイを使用すると、たとえば次の操作を実行できます。

- 基本認証ポリシーを Mule アプリケーション上に適用する。
- 受信/送信メッセージを強化する。
- コードを記述することなく、他の複雑な機能を API に追加する。

詳細は、[Mule ゲートウェイの概要](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-capabilities-mule4)を参照してください。

## [](#flex-gateway-と-mule-ゲートウェイ)Flex Gateway と Mule ゲートウェイ

Flex Gateway は、実行されている場所を問わずに Mule および非 Mule の API を管理および保護できます。

これに対して、Mule ゲートウェイは 1 つの Mule API を保護します。主な利点は、Mule アプリケーション開発者が基本的なエンドポイントの保護を簡単に提供できることです。Anypoint Runtime Manager で Mule を CloudHub プロキシアプリケーションとして設定して、複数のバックエンドを保護できます。

Mule ゲートウェイでのカスタムポリシーの構築は、Mule DSL を使用して Java でアプリケーションを構築するのと似ています。Flex Gateway でのカスタムポリシーの構築は、Envoy が提供する Rust WASM SDK に基づいています。基礎となるアーキテクチャが根本的に異なるため、Mule ゲートウェイのポリシーを Flex Gateway で再利用することはできません。また、その逆も同様です。

MuleSoft では、高可用性および高パフォーマンスの Mule および非 Mule アプリケーションには Flex Gateway を選択することをお勧めします。

基盤となるインフラストラクチャの管理とメンテナンスを必要としない Mule アプリケーションを保護するには、CloudHub に Mule ゲートウェイを選択します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">Flex Gateway</th>
<th class="tableblock halign-left valign-top">Mule ゲートウェイ</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Summary (概要)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行されている場所を問わずに Mule および非 Mule のすべての API を保護する、Envoy ベースの API ゲートウェイ</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule に組み込まれ、Mule API のみを保護する Java ベースの API ゲートウェイ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>技術スタック</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Envoy に基づいて構築された根幹的なエンジン</p>
</li>
<li>
<p>ログ記録に Fluent Bit を利用</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule に組み込まれた Java Spring アプリケーション</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>ユースケース</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>高パフォーマンスと高可用性</p>
</li>
<li>
<p>場所を問わずに API を保護する。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Mule API の基本エンドポイントを保護するか、Mule インスタンスの組み込みライブラリとして専用プロキシを有効にする。</p>
</li>
<li>
<p>CloudHub の Mule プロキシアプリケーションとしても使用可能</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>主要な機能</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>フットプリントが小さい</p>
</li>
<li>
<p>複数のデプロイメントパターンとモード (ネイティブ Kubernetes Ingress コントローラーとしてなど)</p>
</li>
<li>
<p>接続モードとローカルモードを使用可能</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Mule インテグレーションアプリケーションと同じテクノロジー</p>
</li>
<li>
<p>Mule アプリケーションの API 自動検出</p>
</li>
<li>
<p>接続モードのみ</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>カスタムポリシー開発</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Rust WASM SDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java および Mule DSL</p>
</div></div></td>
</tr>
</tbody>
</table>