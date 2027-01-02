---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 45d689634da637d287a753d316bd9c93e4644be61b618c6c0d4cef8f8f7597bc
title: CloudHub の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/index.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b12eb4dd90a9890ec5a0f0bfef5fca9d7773fa728603a1cabbd47d73f0f2cf4
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# CloudHub の概要

[CloudHub](http://www.mulesoft.com/cloudhub/ipaas-cloud-based-integration-demand)​ は、サービスとしてのインテグレーションプラットフォーム (iPaaS) であり、高度なクロスクラウドインテグレーションアプリケーションをクラウドにデプロイしたり、既存のデータソース上に新しい API を作成したり、オンプレミスアプリケーションをクラウドサービスと統合したりできます。

## [](#cloudhub-のアプリケーションの作成)CloudHub のアプリケーションの作成

![アプリケーション](/mulesoft/current/ja-jp/cloudhub/_images/logo-app.png)

- [「CloudHub へのデプロイ」](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)​を参照してください。
- HTTPS をサポートするようにこのアプリケーションを設定する方法については、​[「HTTPS サービスの構築」](https://docs.mulesoft.com/mule-runtime/latest/build-an-https-service)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">その他のアプリケーションの例については、​<a href="https://docs.mulesoft.com/jp/exchange/" class="xref page">「Anypoint Exchange」</a>​を参照してください。</td></tr></tbody></table>

同じ Mule アプリケーションを CloudHub または​[オンプレミスサーバー](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​にデプロイできます。環境間では機能の動作が若干異なるため、デプロイメント戦略を立てるときにはこの点を考慮する必要があります。​[「デプロイメントオプション」](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)​を参照してください。

## [](#cloudhub-へのアプリケーションのデプロイ)CloudHub へのアプリケーションのデプロイ

![デプロイ](/mulesoft/current/ja-jp/cloudhub/_images/logo-deploy.png)

アプリケーションを CloudHub にデプロイする方法について説明します。

- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [Anypoint Platform コマンドラインインターフェース (CLI)](https://docs.mulesoft.com/jp/anypoint-cli/latest/)

### [](#高い拡張性)高い拡張性

CloudHub は拡張性の高いクラウドで、オンデマンドでスケールできます。小さく始めて、拡張が必要なときにアプリケーションの変更やダウンタイムなしでスケールアップできます。CloudHub は、インテグレーションアプリケーションを構築したり、REST API や Web サービスをパブリッシュしたりできる拡張性の高いアーキテクチャを提供します。

### [](#anypoint-studio-とのインテグレーション)Anypoint Studio とのインテグレーション

[Anypoint Studio (Studio)](https://docs.mulesoft.com/studio/)​ を使用すれば、数回クリックするだけで、インテグレーションアプリケーションを構築して CloudHub にデプロイできます。 プラットフォームを介してデプロイされた他のアプリケーションと同様に、Anypoint Platform に [サインイン](http://anypoint.mulesoft.com)​して Runtime Manager に移動することでアクセスできます。 [「Studio からのアプリケーションのデプロイ」](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub#from-anypoint-platform)​を参照してください。

### [](#クラウドアプリケーションとエンタープライズアプリケーションのインテグレーション)クラウドアプリケーションとエンタープライズアプリケーションのインテグレーション

CloudHub ​[Anypoint Virtual Private Cloud (Anypoint VPC)](https://docs.mulesoft.com/jp/cloudhub/virtual-private-cloud)​ では、IPsec VPN トンネル、Anypoint VPC ピアリング、トランジットゲートウェイ、または AWS Direct Connect を介してオンプレミスアプリケーションへのセキュアなパイプを作成できます。

### [](#cloudhub-api)CloudHub API

タスクを自動化したり、CloudHub に自動的にデプロイしたりするには、 [CloudHub API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api)​ を使用します。これにより、アプリケーションの管理、監視、スケーリングなどのタスクを実行できます。

## [](#アプリケーションの管理)アプリケーションの管理

![管理](/mulesoft/current/ja-jp/cloudhub/_images/logo-manage.png)

現在 CloudHub で実行されているアプリケーションを管理する方法について説明します。

- [「デプロイ済みアプリケーションの管理」](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)​では、すべてのアプリケーション (CloudHub にデプロイされているアプリケーションとオンプレミスサーバーにデプロイされているアプリケーション) に関する情報を提供します。
- [「CloudHub でのアプリケーションの管理」](https://docs.mulesoft.com/jp/cloudhub/managing-applications-on-cloudhub)​では、CloudHub のアプリケーションに固有の設定に関する情報を提供します。

### [](#runtime-manager-でのアプリケーションの管理)Runtime Manager でのアプリケーションの管理

アプリケーションのあらゆる側面をすべて 1 か所で​[管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)​および​[監視](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​できる直感的なクラウドコンソールの ​[Runtime Manager](https://docs.mulesoft.com/jp/runtime-manager/)​ を介して CloudHub のアプリケーションを維持管理します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">US プラットフォームの <a href="https://status.mulesoft.com/"><code>status.mulesoft.com</code></a>​ では、Runtime Manager コンソール、プラットフォームサービス、CloudHub ワーカークラウドのライブ状況と詳細なサービス履歴を表示できます。 EU プラットフォームの場合は <a href="https://eu1-status.mulesoft.com/"><code>eu1-status.mulesoft.com</code></a>​ を参照してください。</td></tr></tbody></table>

## [](#アプリケーションの監視)アプリケーションの監視

![監視](/mulesoft/current/ja-jp/cloudhub/_images/logo-monitor.png)

Runtime Manager では、さまざまなツールを介して問題の選別、ログの表示、アラートのセットアップ、ダッシュボードの表示などを行うことができます。Runtime Manager で実行中のアプリケーションを監視するさまざまな方法の概要については、​[「アプリケーションの監視」](https://docs.mulesoft.com/jp/runtime-manager/monitoring)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Unresolved include directive in modules/ROOT/pages/index.adoc - include::partial$heap-dump-note.adoc[]</td></tr></tbody></table>

## [](#制限事項)制限事項

CloudHub にデプロイする場合は、次の制限事項に留意してください。

- CloudHub は、1 時間に送信されるメールが 20 通を超えると、アウトバウンド SMTP トラフィックをブロックします。

## [](#関連情報)関連情報

- [CloudHub へのデプロイ](https://docs.mulesoft.com/jp/cloudhub/deploying-to-cloudhub)
- [デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [CloudHub のアプリケーションの開発](https://docs.mulesoft.com/jp/cloudhub/developing-applications-for-cloudhub)
- [CloudHub FAQ](https://docs.mulesoft.com/jp/cloudhub/cloudhub-faq)
- [CloudHub アーキテクチャ](https://docs.mulesoft.com/jp/cloudhub/cloudhub-architecture)
- [高可用性](https://docs.mulesoft.com/jp/cloudhub/cloudhub-fabric)
- [CloudHub ネットワークガイド](https://docs.mulesoft.com/jp/cloudhub/cloudhub-networking-guide)
- [デプロイされたアプリケーションの管理](https://docs.mulesoft.com/jp/runtime-manager/managing-deployed-applications)
- [CloudHub でのアプリケーションの管理](https://docs.mulesoft.com/jp/cloudhub/managing-applications-on-cloudhub)
- [侵入テストポリシー](https://docs.mulesoft.com/jp/cloudhub/penetration-testing-policies)
- [「Cloud Security and Compliance Whitepaper (クラウドセキュリティおよびコンプライアンス)」ホワイトペーパー](https://www.mulesoft.com/lp/whitepaper/saas/cloud-security)
- [CloudHub の概要](http://www.mulesoft.com/cloudhub/ipaas-cloud-based-integration-demand)