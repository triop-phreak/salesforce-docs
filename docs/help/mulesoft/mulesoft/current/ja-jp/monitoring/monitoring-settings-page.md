---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7958029deb72f8b4c8111d25df9fa4c3a657416928d01d9263ff4bec63f7c218
title: CloudHub およびハイブリッド設定の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/monitoring-settings-page.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/monitoring-settings-page
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cdf3ca4bff5952c214ce9a92dbc0966a3fb66c739131f9c728b9077fa1534f08
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# CloudHub およびハイブリッド設定の管理

Anypoint Monitoring の ​**\[Settings (設定)\]**​ ページでは次のことができます。

- Anypoint Monitoring をオンプレミスサーバーにインストールしてそのサーバー上で実行されている Mule アプリケーションを監視する手順を見つける。
- Mule で実行されているアプリケーションの監視を有効化 (または無効化) する。

## [](#settings-設定-ページにアクセスする)\[Settings (設定)\] ページにアクセスする

**\[Settings (設定)\]**​ ページにアクセスするには、「Anypoint Monitoring User (Anypoint Monitoring ユーザー)」権限と Runtime Manager の「Read Applications (アプリケーションの参照)」権限が必要です。​[「Granting Permissions and Roles to Users」](https://docs.mulesoft.com/jp/access-management/users#granting-permissions-and-roles-to-users)​ (ユーザーへの権限とロールの付与) を参照してください。

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
3. \[Anypoint Monitoring\] ナビゲーションメニューで、​**\[Settings (設定)\]**​ をクリックします。
4. ローカルサーバーにデプロイされたアプリケーションを監視するには、​**\[Hybrid (ハイブリッド)\]**​ を選択し、手順に従って Anypoint Monitoring エージェントを ​`am.zip`​ にあるエージェントの最新バージョンのインストーラーからインストールします。
5. CloudHub にデプロイされているアプリケーションの監視を有効化 (または無効化) するには、​**\[CloudHub\]**​ を選択します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Monitoring はすべての CloudHub 2.0 アプリケーションでデフォルトで有効になります。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Anypoint Monitoring のオンプレミスインストール](https://docs.mulesoft.com/jp/monitoring/am-installing)
- [Mule アプリケーションの Anypoint Monitoring の設定](https://docs.mulesoft.com/jp/monitoring/configure-monitoring-cloudhub)