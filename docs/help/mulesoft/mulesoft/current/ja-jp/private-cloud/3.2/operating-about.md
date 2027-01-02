---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b42bd5167920ff2ce4f7b1ffb14c194598ae3b35e80ba9ea711d723d8e7a5a20
title: Anypoint Platform PCE の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/operating-about.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/operating-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef992dce90ac72351dbe235c5cba076b18c60d09ce0f318395087ab1475cb2f7
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE の管理

インストールが完了したら、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のインスタンスを使用できます。外部 ID サービスで登録されたユーザーは Anypoint Platform ​[組織](https://docs.mulesoft.com/jp/access-management/organization)​に対するアクセス権を持ちます。管理者として、これらのユーザーに​[ロール](https://docs.mulesoft.com/jp/access-management/roles)​を追加できます。

また、​[サーバーを登録](https://docs.mulesoft.com/jp/runtime-manager/managing-servers)​し、​[それらに対してデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)​などを行うこともできます。

[Anypoint Studio](https://docs.mulesoft.com/studio/)​ IDE を使用して Mule アプリケーションを作成する組織の Mule アプリケーション開発者は、Mule アプリケーションが (デフォルトのクラウド Anypoint Platform ではなく) ローカルでインストールされた Anypoint Platform に対するインターフェースになるようにエディターをセットアップする必要があります。

以下のトピックでは、Anypoint Platform PCE をインストールして設定した後の管理方法について説明します。

- クラスターのセキュリティグループでポート 61009 を閉じます。AWS を使用している場合は、AWS マネジメントコンソールを使用してこれを行うことができます。
- [Anypoint Platform PCE でのバックアップおよび復元の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/backup-and-disaster-recovery)
- [オペレーションセンター](https://docs.mulesoft.com/jp/private-cloud/3.2/managing-via-the-ops-center)
- [Ops Center を使用した製品ライセンスの追加](https://docs.mulesoft.com/jp/private-cloud/3.2/ops-center-update-lic)
- [CPU およびメモリ使用量のアラートのセットアップ](https://docs.mulesoft.com/jp/private-cloud/3.2/config-alerts)
- [API プラットフォームプロキシのアドレスの許可](https://docs.mulesoft.com/jp/private-cloud/3.2/config-add-proxy-allowlist)
- [Maven クライアントを使用した Exchange へのカスタムポリシーのアップロードおよびアセットのパブリッシュ](https://docs.mulesoft.com/jp/private-cloud/3.2/custom-policies)
- [Anypoint Platform PCE の Anypoint Studio の設定](https://docs.mulesoft.com/jp/private-cloud/3.2/config-studio)
- [Update Nodes](https://docs.mulesoft.com/jp/private-cloud/3.2/restarting-a-node)
- [ELK を使用したビジネスおよび API データの分析](https://docs.mulesoft.com/jp/private-cloud/3.2/ext-analytics-elk)
- [Mule Runtime Engine の登録に関するトラブルシューティング](https://docs.mulesoft.com/jp/private-cloud/3.2/register-server)