---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 329de23d06cca4400b7e4553912ad816bcdba9e349bc367778e82fa93ebdc2c6
title: デプロイメントエラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/troubleshoot-deploy-errors.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-deploy-errors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 309a91ac24e666192205571f19d9d5a49a949184a2677a06a0f0a601e5b5cf01
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# デプロイメントエラー

![logo cloud IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-cloud-ide.png "Cloud IDE") Cloud IDE

![logo desktop IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-desktop-ide.png "Desktop IDE") Desktop IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder では、CloudHub に Mule アプリケーションをデプロイするときにデプロイ先のルート組織またはビジネスグループに十分な vCore 割り当てがない場合、エラー​`「Failed to deploy to CloudHub: 400 (CloudHub へのデプロイに失敗しました: 400)」`​が発生します。

この問題に対処するには、​**Sandbox**​ 環境でルート組織またはビジネスグループへの vCore 割り当てを増やします。

- リソースを再割り当てするには、​[「既存のビジネスグループ間のリソースの再配信」](https://docs.mulesoft.com/jp/access-management/business-groups#redistribute-resources)​を参照してください。
- 環境を管理するには、[環境](https://docs.mulesoft.com/jp/access-management/environments)を参照してください。追加のサポートが必要な場合は、Anypoint Platform の組織のシステム管理者にお問い合わせください。