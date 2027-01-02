---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4313c5b7166fb0a062c1a720b3db6b8911533989995dec1e0a3da4750a1594c9
title: Design Center について
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/index.md
canonical_url: https://docs.mulesoft.com/jp/design-center/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd94fe901a6747cffff255624c2c08556865e73df0d40440baba2f1a810f5678
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Design Center について

Anypoint Design Center は、次のツールで構成される開発環境です。

- [API Designer](https://docs.mulesoft.com/jp/design-center/design-create-publish-api-specs)
    
    API Designer では、API 仕様を複数のモデリング言語で作成したり、RAML API フラグメントを作成したりすることができます。仕様またはフラグメントを作成したら、Anypoint Exchange にパブリッシュして、MuleSoft 組織の全員が使用できるようにします。
- [Flow Designer](https://docs.mulesoft.com/jp/design-center/about-designing-a-mule-application)
    
    Flow Designer で、システムをワークフローに統合するための Mule アプリケーションを作成します。

## [](#design-center-を使用する場合の前提条件)Design Center を使用する場合の前提条件

Design Center にアクセスしてその機能を使用し、アプリケーションを実行およびデプロイして、デザインを Exchange にパブリッシュするためには、次の要件を満たしている必要があります。

- 「Design Center Developer (Design Center 開発者)」権限が割り当てられているか、または組織のオーナーであること。
- 設計環境において CloudHub Admin (CloudHub 管理者) ロールが割り当てられていること。
- Exchange Contributor (Exchange コントリビューター) ロールが割り当てられていること。
- 0.2 仮想コアのキャパシティが利用可能な CloudHub デザイン環境を 1 つ以上持つ Anypoint 組織に属していること。

Design Center から本番環境にデプロイするには、本番環境専用の CloudHub Developer (CloudHub 開発者) ロールがユーザーアカウントに割り当てられていることも必要です。

## [](#design-center-の使用を開始する場所)Design Center の使用を開始する場所

Design Center の使用を開始するには、Anypoint Platform にサインインしてから \[Design Center\] をクリックします。プロジェクトのリストが表示されます。API Designer および Flow Designer でプロジェクトを作成する手順については、これらのツールのドキュメントを参照してください。

## [](#関連情報)関連情報

- [ロール](https://docs.mulesoft.com/jp/access-management/roles)
- [CloudHub 環境](https://docs.mulesoft.com/jp/access-management/environments)