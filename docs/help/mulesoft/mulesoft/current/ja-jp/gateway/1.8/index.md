---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: efd413b5317d0694bef477b56ed4b9215053e20d472be183ceba0ab410e55952
title: Flex Gateway の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/index.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f05f6e543f3c9c6434f8c31aa487769444ccf660fbd700f5245c461195d931cb
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# Flex Gateway の概要

Anypoint Flex Gateway は、実行されている場所を問わずに API を管理して保護するように設計された、Envoy ベースの超高速かつ軽量の API ゲートウェイです。DevOps や CI/CD のワークフローとシームレスに統合できる Flex Gateway は、要求量の多いアプリケーションやマイクロサービスで求められるパフォーマンスを保証しつつ、あらゆる環境でエンタープライズセキュリティと容易な管理を実現します。

次の動画では、Flex Gateway の概要を紹介しています。

![](https://play.vidyard.com/3LncCho6hfvbLMKbg1AM28.jpg)

## [](#flex-gateway-アーキテクチャ)Flex Gateway アーキテクチャ

Flex Gateway は、連動して機能する次の 2 つのコンポーネントで構成されます。

- [コントロールプレーン](#control_plane)
- [ランタイム](#runtime)

次の図は、これらのコンポーネント間のリレーションを示しています。

![Flex Gateway の概念図,](/mulesoft/current/ja-jp/gateway/1.8/_images/gateway-concepts-control-plane-diagram.png)

### [](#control_plane)コントロールプレーン

コントロールプレーンは、管理とオブザーバビリティを一元化する MuleSoft でホストされたプラットフォームであり、次の操作を実行できます。

- API をビルドする。
- ポリシーを追加する。
- API をランタイムにデプロイする。
- Anypoint API Manager で API を監視する。
- Anypoint Runtime Manager でランタイムを設定する。

### [](#runtime)ランタイム

ゲートウェイランタイムは、顧客がホストする分散型エンティティで、クラウドデータセンターにインストールされるか、テスト目的でローカルのラップトップにインストールされます。ランタイムはコントロールプレーンからコマンドを受け取り、バックエンド API を転送して保護します。セキュリティを念頭に置いて構築された Flex Gateway は、mTLS と HTTPs を介してランタイムとコントロールプレーン間の通信を保護します。

Fluent Bit の実装により、ローカルファイル、または New Relic、Sumo Logic、Splunk などのアグリゲーターへのログ出力が可能になります。

## [](#レプリカ)レプリカ

ランタイム単位は​`レプリカ`​と呼ばれます。高可用性のために 1 つのランタイムで 600 バックエンド API をサポートできますが、Flex Gateway をクラスターとしてデプロイして複数のレプリカを並列で実行することをお勧めします。クラスターを使用すると、ゲートウェイのパフォーマンスと堅牢性が向上するため、拡張が必要な高パフォーマンスアプリケーションにお勧めします。

1 つの Flex Gateway で複数のバックエンド API をサポートできます。より多くのバックエンド API をサポートするには、複数のレプリカまたは追加の Flex Gateway をデプロイすることができます。レプリカの CPU とメモリを増加すると、スループットとパフォーマンスが向上します。

省略可能な外部 REDIS ストレージを設定して、分散レート制限や分散キャッシュなどの機能を使用できます。ゲートウェイのレプリカは、REDIS ストレージをスクラッチパッドとして使用して複数のレプリカ間でレート制限を調整するため、顧客の SLA が遵守されます。

## [](#api-インスタンス)API インスタンス

Flex Gateway は、HTTP および REST API インスタンスをサポートしています。

Flex Gateway では SOAP API がネイティブではサポートされず、XML のスキーマ検証が一切提供されません。ただし、HTTP API インスタンスをパブリッシュして HTTP プロトコルを使用する API を保護することはできます。

SOAP API をパブリッシュするには、[SOAP API のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.8/flex-troubleshoot-soap-apis)を参照してください。

## [](#接続モードとローカルモード)接続モードとローカルモード

Flex Gateway は次の 2 つの方法でデプロイできます。

- [接続モード](#connected_mode)
- [ローカルモード](#local_mode)

### [](#connected_mode)接続モード

接続モードでは、ゲートウェイは MuleSoft コントロールプレーンに完全に接続されます。この接続により、一元管理、オブザーバビリティ、セキュリティが可能になります。Anypoint API Manager を使用すると、完全な API ライフサイクル管理とポリシー設定が可能になります。Anypoint Runtime Manager を使用すると、ゲートウェイをデプロイして設定できます。

UI ベースの環境でポリシーをデプロイし、ゲートウェイを管理および監視するには、接続モードを選択します。

### [](#local_mode)ローカルモード

コントロールプレーンからほとんど接続されていないスタンドアロンゲートウェイを設定して管理することもできます。この環境では、ローカルモードを選択します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ローカルモードでデプロイされた Flex Gateway は、登録および使用量メトリクスの記録のためにのみコントロールプレーンに接続します。</td></tr></tbody></table>

ローカルモードでは、ローカルに保存された宣言型設定ファイルを使用して、すべての設定およびポリシーアプリケーションを管理します。

ローカルモードを使用して、アプリケーションデプロイメント用の CI/CD パイプラインを構築します。

### [](#相違点の概要)相違点の概要

次の表に、接続モードとローカルモードの相違点の概要を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">接続モード</th>
<th class="tableblock halign-left valign-top">ローカルモード</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>ユースケース</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>管理、オブザーバビリティ、セキュリティを一元化する。Flex Gateway はコントロールプレーンに接続します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ほとんど接続されていない方法で、コントロールプレーンとは独立して運用する。ローカルに保存された宣言型設定ファイルを使用して管理します。CI/CD パイプラインを構築します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>ポリシーの適用</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager 経由</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルの宣言型設定ファイル経由</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>エアギャップされるか?</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ。 Flex Gateway はコントロールプレーンに接続されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ。 Flex Gateway はローカルで管理されますが、登録および使用量メトリクスのためにのみコントロールプレーンに接続されます。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#インストールオプション)インストールオプション

Flex Gateway はさまざまな方法でインストールできます。

- Salesforce から Heroku にデプロイされた Docker コンテナ内のスタンドアロンランタイム
    
    詳細は、 [「Mastering API Integration: Salesforce, Heroku, and MuleSoft Anypoint Flex Gateway (API インテグレーションの習得: Salesforce、Heroku、MuleSoft Anypoint Flex Gateway)」](https://blog.heroku.com/mastering-api-integration-salesforce-heroku-mulesoft-anypoint-flex-gateway)​を参照してください。
- Docker コンテナ内のスタンドアロンランタイム
- Docker コンテナ内のバックエンドアプリケーションへのサイドカー (これにより単一バックエンドアプリケーションを保護)
- 高可用性、高パフォーマンスのユースケース向けの Kubernetes ​`デプロイメント`
- 高可用性、高パフォーマンスのユースケース向けの IBM Power の OpenShift ​`デプロイメント`
- 次のようなさまざまな Linux 環境上のスタンドアロンの単一ランタイムまたはレプリカ。
    
    - Amazon Linux 2023
    - CentOS 8
    - Debian (Bullseye, Bookworm)
    - Red Hat Enterprise Linux (9)
    - IBM Power (ppc64le) の Red Hat Enterprise Linux (9)
    - SUSE Linux Enterprise (SLES 15 SP3)
    - IBM Power (ppc64le) の SUSE Linux Enterprise (SLES 15 SP3)
    - Ubuntu (Focal, Jammy)

少数の API を保護し、トランザクション数が少なく、高可用性や堅牢性への影響が最小限に抑えられる場合は、スタンドアロンゲートウェイを使用します。それ以外の場合は、Kubernetes の Ingress コントローラーを使用します。

## [](#バージョン廃止日)バージョン廃止日

Flex Gateway バージョン廃止日についての詳細は、 [「MuleSoft Product Feature Retirements (MuleSoft 製品機能の要件)」](https://help.mulesoft.com/s/article/MuleSoft-Product-Feature-Retirements)​を参照してください。

## [](#共有責任)共有責任

Flex Gateway が正常に動作するための責任は、お客様と MuleSoft との間で共有されます。

### [](#mulesoft-の責任)MuleSoft の責任

MuleSoft は以下の責任を負います。

- Flex Gateway (エージェント、Envoy パッケージ、Fluent Bit パッケージを含む) の提供とサポート
- Kubernetes クラスターへの Flex Gateway のインストールに必要なベース Helm チャートの提供とサポート。
- オンライン Docker イメージレジストリの提供とサポート
- Linux のインストールに必要なオンラインパッケージリポジトリの提供とサポート

### [](#お客様の責任)お客様の責任

動作環境を問わず、お客様は以下の責任を負います。

- Anypoint コントロールプレーンとの接続の維持
- 通常の Flex Gateway 動作に干渉するサードパーティソフトウェア (ウイルス対策ソフトウェア、DPI、アプリケーションセキュリティシステムなど) を実行しないこと。

Kubernetes での動作時には、お客様は以下の責任を負います。

- 特定のニーズへのベース Helm チャートの適合
- Kubernetes ​`デプロイメント`​の管理。例:
    
    - 内部負荷分散
    - `イングレス`​リソースに対するカスタマイズ
    - ログ転送
    - 監視
    - ネットワークポート、NAT ゲートウェイ、プロキシ
    - コンテナランタイムとネットワーク
    - Kubernetes 環境のプロビジョニングと管理。以下が必要です。
        
        - お客様の IT チームによるインフラストラクチャのプロビジョニングと管理
        - お客様のネットワークチームによる許可ポートとプロキシの設定
        - お客様のセキュリティチームによるコンプライアンスの検証とセキュリティ証明書の取得

毎月の Flex Gateway の使用状況についての詳細は、​[「使用状況レポートの表示」](https://docs.mulesoft.com/jp/general/usage-reports)​を参照してください。

## [](#次のステップ)次のステップ

- [Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-getting-started)