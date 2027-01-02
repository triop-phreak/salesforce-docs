---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae5db078bda008c4f08ee0d5259ce066c5dd645accafdc708fc0701eb77ec652
title: 権限の割り当て
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-assign-permissions.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-assign-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: decd704e43b510a223edd205f63f3e5ef5d799797a1456a23d3554b915c341ec
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 権限の割り当て

非公開スペースをセットアップする前に、ユーザーアカウントまたは所属するチームに必要な権限が割り当てられていることを確認します。 権限を割り当てるには、アクセス管理へのアクセス権と「Organization Administrator (組織のシステム管理者)」権限が必要です。

- 非公開スペースをセットアップおよび管理するには、「CloudHub Network Administrator (CloudHub ネットワーク管理者)」権限が必要です。
- 組織内の各ユーザーとして非公開スペースを表示するには、次の権限のいずれか 1 つ以上が必要です。
    
    - 非公開スペースとその詳細を表示できる「Cloudhub Network Viewer (CloudHub ネットワーク閲覧者)」。
    - 非公開スペースを管理して更新できる組織のシステム管理者。
    - 非公開スペースを管理して更新できる「Cloudhub Network Administrator (CloudHub ネットワーク管理者)」。
        
        上記のいずれかの権限が 1 つ以上ない場合、​**\[Private Spaces (非公開スペース)\]**​ タブの選択時に詳細を確認できません。代わりに、​**\[Not Authorized (未承認)\]**​ メッセージが表示されます。
- Exchange からアプリケーションをデプロイするには、アセットを所有するビジネス組織に「Exchange Contributor (Exchange コントリビューター)」権限と「Exchange Viewers (Exchange 閲覧者)」権限を割り当てる必要があります。
- Runtime Manager でアプリケーションをデプロイするには、「Create Applications (アプリケーションの作成)」権限が必要です。
- Runtime Manager の ​**\[Applications (アプリケーション)\]**​ ページですべてのアプリケーションを表示するには、「Read Applications (アプリケーションの読み取り)」および「CloudHub Network Viewer (CloudHub ネットワーク閲覧者)」権限が必要です。
- Runtime Fabric および CloudHub 2.0 にデプロイされたアプリケーションを表示するには、次の 2 つの権限も必要です。
    
    - Read Applications for the Environment (環境のアプリケーションの読み取り)
    - Read Runtime Fabrics for the Business Group (ビジネスグループの Runtime Fabric の読み取り)
- **「Create Applications (アプリケーションの作成)」**​ロールをユーザーに割り当てると、アプリケーションのデプロイに必要な​**「Read Applications (アプリケーションの読み取り)」**​ロールも付与されます。
- CloudHub 2.0 および Runtime Fabric にデプロイされたアプリケーションでスケジュールを表示するには、アセットを所有するビジネス組織に「Exchange Viewer (Exchange 閲覧者)」権限を割り当てる必要があります。

組織の権限構造に応じて、​[チーム](https://docs.mulesoft.com/jp/access-management/teams)​機能、​[ロール](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​機能 (非推奨) を使用するか、​[個々のユーザー権限](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​を割り当てることで、これらの権限を割り当てることができます。

「Organization Administrator (組織のシステム管理者)」権限を持つユーザーは、Anypoint Platform 全体ですべての非公開スペースと追加の権限を表示および管理することもできます。ただし、CloudHub 2.0 固有の権限の代わりとしてこの権限を割り当てないでください。詳細は、​[「一般的な権限」](https://docs.mulesoft.com/jp/access-management/permissions-by-product)​を参照してください。

## [](#関連情報)関連情報

- [アクセス管理について](https://docs.mulesoft.com/jp/access-management/)