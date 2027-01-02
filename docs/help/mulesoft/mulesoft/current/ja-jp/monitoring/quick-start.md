---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 373b0264cfcf434008421f43bdd983ed27f73f31cc61f84f7a04b94aaaa9f69e
title: はじめに
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/quick-start.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/quick-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c2ef0ef0c4d37c7c81b080851b00f6ec7348a702495829268da6ad6317ba75c
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# はじめに

Anypoint Monitoring は、CloudHub またはオンプレミスサーバーで実行されている Mule アプリケーションに関するデータを提供します。Anypoint Platform の Management Center の一部であり、使用するには​[必須権限](#required_permission)​が必要です。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">機能監視については、​<a href="https://docs.mulesoft.com/jp/api-functional-monitoring/" class="xref page">API 機能監視</a>​を参照してください。</td></tr></tbody></table>

## [](#mule-runtime-engine-のサポート対象バージョン)Mule Runtime Engine のサポート対象バージョン

サポート対象の Mule Runtime バージョンで Mule アプリケーションを実行します。サポート対象のバージョンについては、[Mule Runtime Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-esb)を参照してください。

## [](#using_monitoring)Anypoint Monitoring の使用

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
    
    \[Anypoint Monitoring\] が表示されないか、使用できない場合、権限の問題である可能性があります。​[必須権限](#required_permission)​を参照してください。
3. \[Anypoint Monitoring\] から、監視ツールを見つけて使用できます。
    
    - [ログの使用](https://docs.mulesoft.com/jp/monitoring/logs)
    - [アラート](https://docs.mulesoft.com/jp/monitoring/alerts)

## [](#設定)設定

カスタムダッシュボードとアラートを使用するには設定が必要です。案内については、以下を参照してください。

- [カスタムダッシュボードの設定](https://docs.mulesoft.com/jp/monitoring/dashboard-custom-config)
- [アラートの設定](https://docs.mulesoft.com/jp/monitoring/alerts)

## [](#required_permission)必須権限

Anypoint Monitoring を使用するには、次の権限が必要です。

- Anypoint Monitoring ユーザー

通常、システム管理者が \[Access Management (アクセス管理)\] で権限を設定します。​[「Granting Permissions and Roles to Users」](https://docs.mulesoft.com/jp/access-management/users#granting-permissions-and-roles-to-users)​ (ユーザーへの権限とロールの付与) を参照してください。

## [](#runtime_versions)CloudHub での Anypoint Monitoring の有効化

Anypoint Monitoring が Mule アプリケーションの監視を開始できるようにするには、適切なバージョンの Mule runtime engine にデプロイする必要があります。 ​[「Mule アプリケーションの Anypoint Monitoring の設定 (CloudHub)」](https://docs.mulesoft.com/jp/monitoring/configure-monitoring-cloudhub)​を参照してください。

## [](#オンプレミスでの-anypoint-monitoring-の有効化)オンプレミスでの Anypoint Monitoring の有効化

オンプレミスサーバーに ​[Anypoint Monitoring をインストール](https://docs.mulesoft.com/jp/monitoring/am-installing)​し、そのサーバー上で実行されていて、Runtime Manager で管理されているアプリケーション (ハイブリッドアプリケーション) を監視できます。

## [](#access-key-metrics)Anypoint Monitoring エージェントを介した重要なメトリクスへのアクセス

[API Manager の重要なメトリクス](https://docs.mulesoft.com/jp/api-manager/latest/analytics-chart)​へのアクセスには、Anypoint Monitoring エージェントを使用します。一部の Mule アプリケーションデプロイメントモデルでは、デフォルトでエージェントを使用できます。その他のモデルでは、Anypoint Monitoring を有効にするか、エージェントをインストールする必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Mule アプリケーションデプロイメントモデル</th>
<th class="tableblock halign-left valign-top">アクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションの Anypoint Monitoring を有効にします。<a href="https://docs.mulesoft.com/jp/monitoring/configure-monitoring-cloudhub" class="xref page">CloudHub デプロイメントの監視のセットアップ</a>を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションは必要ありません。重要なメトリクスと Anypoint Monitoring はデフォルトで使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションは必要ありません。重要なメトリクスと Anypoint Monitoring はデフォルトで使用できます。​<a href="https://docs.mulesoft.com/jp/monitoring/monitor-applications-on-rtf" class="xref page">Runtime Fabric デプロイメントの監視のセットアップ</a> and <a href="https://docs.mulesoft.com/jp/monitoring/monitor-applications-on-rtf#supported-versions-of-mule-runtime-engine" class="xref page">Supported Versions of Mule Runtime Engine</a>​も参照してください。</p>
<p class="tableblock"><a id="hybrid"></a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハイブリッドデプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring エージェントをインストールします。​<a href="https://docs.mulesoft.com/jp/monitoring/am-installing" class="xref page">ハイブリッドデプロイメントの Monitoring のセットアップ</a>. If you proxy your monitoring data as it leaves the data center, you must configure the Anypoint Monitoring agent to communicate through the proxy. See <a href="https://docs.mulesoft.com/jp/monitoring/am-installing#proxy-settings" class="xref page">Proxy Settings</a>​を参照してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オンプレミスのスタンドアロンデプロイメント</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スタンドアロンデプロイメントは Anypoint Platform で管理されないため、重要なメトリクスはサポートされません。重要なメトリクスが必要な場合は、スタンドアロンデプロイメントをハイブリッドデプロイメントに変換 (<a href="https://docs.mulesoft.com/jp/runtime-manager/servers-create" class="xref page">Runtime Manager へのサーバーの追加</a>を参照) し、Anypoint Monitoring エージェントをインストール (​<a href="#hybrid">「ハイブリッドデプロイメント」</a>​を参照) する必要があります。</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [Anypoint Monitoring 設定](https://docs.mulesoft.com/jp/monitoring/monitoring-settings-page)
- [Mule アプリケーションの Anypoint Monitoring の設定](https://docs.mulesoft.com/jp/monitoring/configure-monitoring-cloudhub)
- [Anypoint Monitoring のオンプレミスインストール](https://docs.mulesoft.com/jp/monitoring/am-installing)
- [Create a Monitor (監視の作成)](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)