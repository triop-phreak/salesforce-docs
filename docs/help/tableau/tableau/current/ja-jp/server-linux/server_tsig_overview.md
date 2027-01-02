---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b39537ef8ffa95528dd8f2b78e13281893c7df236dea49a6b5c24d91f2d1e37f
title: Tableau Server の独立したゲートウェイ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c60c7d7ad7a30a4136d0830a6b229875872b7bce37a9d308b711b80f916cde70
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の独立したゲートウェイ

このトピックでは、Tableau Server の独立したゲートウェイの概要について説明します。

独立したゲートウェイは、Apache httpd に基づくリバース プロキシ サーバーおよびロード バランサーです。これには、Tableau Server クラスタの内部にある Tableau Server ゲートウェイ プロセスと同じ Apache httpd バージョンを使用しますが、ネットワーク DMZ での展開に適しています。独立したゲートウェイは Tableau Server の一部であるため、TSM によって管理されます。そのため、個別に構成する必要はありません。

その構成には、外部からアクセス可能な Tableau Server コンポーネントのトポロジーに関する完全なナレッジが含まれており、クラスタのトポロジーが変更されると更新されます。独立したゲートウェイの単純なインストール プロセスの後、Tableau サービス マネージャー (TSM) の構成アイテムを使用して構成の選択が一元的に行われます。

この新しい機能を使用して、Tableau Server を次の 2 つの方法で構成できるようになりました。

- 自己完結型のインストールで Tableau Server をインストールします。リバース プロキシは、個別にインストールおよび管理する必要があります。
- Tableau Server をインストールして、独立したゲートウェイを Tableau Server (バージョン 2022.1 以降) によって管理されるリバース プロキシとしてインストールします。

## 独立したゲートウェイを使用する理由

独立したゲートウェイを使用すると、個別のリバース プロキシをインストールする場合と比べて、次の利点があります。

- **完全なサポート:** 独立したゲートウェイは Tableau Server インストールの一部であるため、Tableau によって完全にサポートされています。
- **Tableau Server 対応:** 別のリバース プロキシを使用する場合は、Tableau Server のトポロジが変更されたときに更新する必要があります。独立したゲートウェイは、外部から呼び出し可能な Tableau Server コンポーネントをすべて認識しているため、これらが変更されると更新されます。

## 独立したゲートウェイの管理

### ライセンス管理

独立したゲートウェイを使用するには、Tableau Server で Advanced Management 機能が有効になっている必要があります。独立したゲートウェイのノードで発行されるライセンスはありません。詳細については、「[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server-linux/ja-jp/itm_intro.htm)」を参照してください。Advanced Management キーがアクティブになっていない、またはライセンスの有効期限が切れている場合は、次のような動作になります。

- 独立したゲートウェイを使用して Tableau Server を構成しようとすると、失敗します。
- 既に独立したゲートウェイを使用していて、Advanced Management ライセンスの有効期限が切れている場合は、サーバーは再起動に失敗します。

### バックアップと復元

独立したゲートウェイを使用することによるバックアップまたは復元への影響はありません。Tableau Server のバックアップまたは復元には、独立したゲートウェイの情報や構成は含まれません。バックアップを使用して Tableau の新しいインストールを作成する場合は、新しい Tableau Server のインストールに対して、独立したゲートウェイを個別にインストール、構成、および有効にする必要があります。

### 高可用性に関する考慮事項

独立したゲートウェイの複数のインスタンスをインストールすると、リバース プロキシで堅牢な高可用性を実現できます。Tableau にアクセスするクライアント セッションが多数ある場合は、独立したゲートウェイのノード数を増やすこともできます。

すべてのノードが、同じオペレーティング システムを実行していなければなりません。詳細については、「[マルチノード サーバーのソフトウェア要件](https://help.tableau.com/current/server-linux/ja-jp/distrib_requ.htm#DistribPrereqOS)」を参照してください。

## トポロジ

Tableau Server を独立したゲートウェイを使用して構成する場合、個別のリバース プロキシを設定して構成する必要はありません。独立したゲートウェイは、外部サービスとして TSM ステータス ページに表示されます。

**注:** 複数の独立したゲートウェイのノードをインストールしている場合でも、CLI のステータス ページとステータス出力には、独立したゲートウェイの単一のインスタンスのみが表示されます。

## 次へ

[Tableau Server と独立したゲートウェイのインストール](https://help.tableau.com/current/server-linux/ja-jp/server_tsig_new_install.htm)

## このセクションの他の記事