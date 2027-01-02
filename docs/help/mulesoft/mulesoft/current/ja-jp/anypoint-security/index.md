---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8107e7e1bfd3132e60b9818e1eac44f38d2dde499afd34abb8698ff8e34bb445
title: Anypoint Security の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/index.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da4fbafe1c7fee384c99a3a53ad09a86699cfe005ccbc2141ad3f8b6e86d680d
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# Anypoint Security の概要

Anypoint Security は、多層的アプローチでアプリケーションネットワークを保護します。これらのレイヤーは連携し、API へのアクセスを制御したり、ポリシーを適用したり、すべてのインバウンドトラフィックまたはアウトバウンドトラフィックをプロキシしたりして、アプリケーションネットワークとネットワークの個々のノードの両方を保護します。これにより、外部の脅威や攻撃が軽減されます。 Anypoint Security には、ネットワーク実装に高い負荷をかけずに攻撃を検出してトラフィックを検証する専用のエンドポイントも用意されています。

![Anypoint Security 図: ポリシーと TLS 検証を使用して要求エンドポイントによって保護された Runtime Fabric 内の Mule アプリケーション。](/mulesoft/current/ja-jp/anypoint-security/_images/index-1c19d.png)

## [](#ポリシー)ポリシー

Anypoint Security の特徴として、Runtime Fabric にデプロイされているすべてのノードにポリシーを適用する、パフォーマンス、信頼性、拡張性の高いサービスが挙げられます。その後、これらのポリシーは、すべてのトラフィックが通過するデフォルトのファイアウォール/ルーター機能として動作します。

## [](#シークレットマネージャー)シークレットマネージャー

Anypoint Security には、デプロイメントで使用される TLS 証明書とキーストアを保存するセキュアコンテナが用意されています。

シークレットマネージャーを使用すれば、Runtime Fabric へのインバウンドトラフィックを暗号化する TLS コンテキストをセットアップするために必要なシークレットを保存できます。

## [](#トークナイゼーションサービス)トークナイゼーションサービス

Anypoint Security のトークナイゼーションサービスでは、クレジットカード番号などの重要な値をトークンに置き換えて機密データの不必要な漏洩を保護します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Security を使用するには、個別のライセンスが必要です。詳細は、MuleSoft アカウント担当者にお問い合わせください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [シークレットマネージャー](https://docs.mulesoft.com/jp/anypoint-security/index-secrets-manager)
- [ポリシー](https://docs.mulesoft.com/jp/anypoint-security/index-policies)
- [トークナイゼーションサービス](https://docs.mulesoft.com/jp/anypoint-security/tokenization)