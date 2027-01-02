---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db6de7aa3f588dfc5a97741b66fffea61a55457a2be169d0a1638c431e14ec20
title: ネットワークの前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/prereq-network.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10871c7c1f9e52aec9790774de38929c57e242080a005fb3f08515ede7ee1fb2
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# ネットワークの前提条件

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のパフォーマンスと安定性を保証するためには、Anypoint Platform PCE 環境のすべてのノードがこのトピックで説明するネットワーク要件を満足していることが必要です。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Anypoint Platform PCE をインストールする前に、インフラストラクチャチームは、以下の各セクションをレビューし、記述されているネットワークの要件を環境が満足していることを確認する必要があります。必要に応じて、MuleSoft の担当者に連絡してサポートを要求してください。</td></tr></tbody></table>

## [](#静的-ip-の確認)静的 IP の確認

クラスター内のすべてのノードには、再起動後も変わらない静的な非公開 IPv4 アドレスが割り当てられている必要があります。再起動によって IP アドレスが変わってしまうと、クラスター障害となることがあります。

## [](#vxlan-の確認)VXLAN の確認

Anypoint Platform PCE がサポートする Kubernetes のバージョンでは、オーバーレイ VXLAN と UDP トランスポートを使用してトラフィックをカプセル化します。クラスターコンポーネント間では直接通信が行われます。

以下の表にホスト間通信で使用するポートのリストを示します。この表の送信元と宛先については、次の説明を参照してください。

- Anypoint Platform PCE ノード: クラスターのメンバーであるノード。
- インストーラーノード: インストールが開始されたノード。
- ロードバランサー: クラスターの外部にある任意の送信元。
- localhost: 要求が開始されたホスト内でのみ使用されるポート。

これらのすべてのポートがすべてのノードで正しく設定されていることを確認してください。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. ポートの設定要件</caption>
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロトコル</th>
<th class="tableblock halign-left valign-top">ポート/範囲</th>
<th class="tableblock halign-left valign-top">目的</th>
<th class="tableblock halign-left valign-top">送信元</th>
<th class="tableblock halign-left valign-top">宛先</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP/UDP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">53</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">内部クラスター DNS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2379、2380、4001、7001</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">etcd 分散型データベース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4242</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes API サーバー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HAProxy による Kubernetes API Server の負荷分散</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">9100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Prometheus node-exporter</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10248、10250</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes Kubelet</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10249、10256</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes kube-プロキシ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10251-10252</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes コントローラーマネージャーおよびスケジューラー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10257-10259</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Kubernetes コントローラーマネージャーおよびスケジューラー (セキュア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Docker レジストリ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3009 ～ 3012</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3022</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3023 ～ 3025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7575</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7580</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーンの監視エンドポイント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6060</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターコントロールプレーンのプロファイリングエンドポイント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30000 ～ 32767</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">内部サービスのポート範囲</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">61009 ～ 61010</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーのポート範囲 (インストール中にのみ使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">61022 ～ 61024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーのポート範囲 (インストール中にのみ使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">61025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーのポート範囲 (インストール中にのみ使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">localhost</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UDP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8472</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オーバーレイ VXLAN ネットワーク</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">32009</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ops Center 管理 UI</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30080</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP 公開アクセス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS 公開アクセス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30889</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Websocket</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30883</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime 認証サービス (証明書更新用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロードバランサー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform PCE ノード</p></td>
</tr>
</tbody>
</table>

netcat などのユーティリティを使用してポート設定を確認します。  
Anypoint Platform PCE ノードは、HTTPS 経由でロードバランサーのプラットフォーム API アドレスにアクセスする必要があります。

## [](#必須ポートの有効化)必須ポートの有効化

- データベースクラスターと通信するには、すべてのノードで TCP ポート 53、3011、3012 を有効化する必要があります。
- GUI インストーラーを使用して Anypoint Platform PCE をインストールする場合は、ポート 61009 を有効化する必要があります。

## [](#nat-のトラフィック要件の確認)NAT のトラフィック要件の確認

Kubernetes オーバーレイネットワークは、一部の状況で NAT を使用します。NAT では、ノードの内部 IP とは異なる送信元や送信先との間でノードがパッケージを送受信できる必要があります。

このようなネットワークインタラクションを行うためには、ネットワークトラフィックを監視しているソフトウェアをすべて無効にする必要があります。

## [](#os-networkmanager-サービスの無効化)OS NetworkManager サービスの無効化

RHEL/CentOS 8.4 などの一部のオペレーティングシステムでは、NetworkManager に ​`nm-cloud-setup.service`​ と ​`nm-cloud-setup.timer`​ の 2 つの追加のサービスが含まれます。これらのサービスでは、Kubernetes Container Network Interface (CNI) プラグインの設定に干渉するルーティングテーブルが追加されます。これらのサービスが存在する場合は、インストールを続行する前にサービスを無効化し、ノードを再起動してください。

## [](#smtp-サーバー要件の確認)SMTP サーバー要件の確認

ネットワークには、プラットフォームによってトリガーされるメールアラートを管理するための SMTP サーバーが必要です。Anypoint Platform PCE は、この SMTP サーバーに接続する必要があります。

詳細は、​[「Anypoint Platform PCE での SMTP の設定」](https://docs.mulesoft.com/jp/private-cloud/3.2/access-management-SMTP)​の手順を参照してください。

## [](#外部-id-プロバイダー設定の確認とクライアントの管理)外部 ID プロバイダー設定の確認とクライアントの管理

ネットワークには、LDAP、OpenIDConnect、または SAML との互換性のある外部 ID プロバイダーが必要です。ユーザーの SSO (LDAP、OpenID Connect、SAML) または OpenID Connect としての外部クライアント管理を目的として外部 ID プロバイダーを設定するには、クラスターが外部 ID プロバイダーのエンドポイントにアクセスできる必要があります。

詳細は、​[「Anypoint Platform PCE での外部 ID プロバイダーの設定」](https://docs.mulesoft.com/jp/private-cloud/3.2/install-config-ldap-pce)​の手順を参照してください。

## [](#クロックの同期)クロックの同期

すべてのサーバーのクロックが同期されていることを確認してください。クロックが同期されていないと、プラットフォームの通信で問題が発生します。

## [](#関連情報)関連情報

- [環境要件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-platform)
- [ハードウェア前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)
- [ソフトウェアの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)
- [NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)
- [インストール前の検証](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-gravity-check)