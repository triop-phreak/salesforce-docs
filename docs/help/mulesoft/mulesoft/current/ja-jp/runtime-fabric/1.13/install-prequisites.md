---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 377d63a6e02faacbcc12939b5ee053b8b914e16e41786c4d1838da426efe358c
title: Anypoint Runtime Fabric ワークフロー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-prequisites.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prequisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7d95c60f4fc42f8ef740de30154e84abb944dd944caa8369b8cd8deca20082c
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Anypoint Runtime Fabric ワークフロー

このトピックでは、Anypoint Runtime Fabric をインストール、設定、使用するためのワークフローの概要について説明します。Anypoint Runtime Fabric を初めて使用する場合は、このトピックを参照してください。

Runtime Fabric を設定するには、次の手順に従います。

1. インフラストラクチャをプロビジョニングし、設定する
2. Runtime Fabric をインストールし、アクティブ化する
3. [ログ転送を設定する](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
4. [アラートを設定する](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)
5. [環境に Runtime Fabric を関連付ける](https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments)
6. [インバウンドトラフィックを有効にする](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
7. [永続性ゲートウェイを設定する](https://docs.mulesoft.com/jp/runtime-fabric/1.13/persistence-gateway#Configure-Persistence-Gateway)

## [](#システムおよびネットワーク要件の確認)システムおよびネットワーク要件の確認

Anypoint Runtime Fabric を使用する前に、環境のリソース要件について、意思決定を行う必要があります。また、環境内でさまざまなポートをどのように設定する必要があるかについても理解する必要があります。 サポートされる設定、必要なリソース、および Runtime Fabric のインストールと実行に必要なポートに関する情報についての詳細は、​[「Anypoint Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​を参照してください。

## [](#runtime-manager-での-runtime-fabric-の作成)Runtime Manager での Runtime Fabric の作成

Anypoint Runtime Fabric のインストールを開始する前に、Runtime Manager を使用して Runtime Fabric を作成する必要があります。​[「Runtime Manager を使用した Runtime Fabric の作成」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm)​を参照してください。Runtime Fabric を作成したら、次の操作を実行する必要があります。

- インストールスクリプトを含む ZIP ファイルをダウンロードします。ZIP ファイルには、インフラストラクチャプロバイダーに固有のスクリプトが含まれます。
- Runtime Fabric のアクティベーションデータを記録します。

環境に Runtime Fabric をインストールする前に、Runtime Manager を使用して Runtime Fabric を作成します。これにより、次のことができます。

- Runtime Fabric の名前を指定します。
- インストールスクリプトをダウンロードします。
- インストール中に使用された Runtime Fabric のアクティベーションデータを記録します。

## [](#runtime-fabric-のインストール)Runtime Fabric のインストール

リソース要件を決定し、Runtime Manager で Runtime Fabric を作成したら、リソースをプロビジョニングし、Runtime Fabric をインストールします。次の環境がサポートされています。

- [AWS での Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-aws)
- [Azure での Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-azure)
- [Runtime Fabric の手動インストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-manual)

## [](#runtime-fabric-の設定)Runtime Fabric の設定

Runtime Fabric をインストールしたら、次のトピックの説明に従って、追加の設定手順を実行します。

- [Anypoint Runtime Fabric のインバウンドトラフィックの有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
- [Anypoint Runtime Fabric でのログ転送のセットアップ](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
- [Anypoint Runtime Fabric でのアラートのセットアップ](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)
- [Anypoint Runtime Fabric でのオペレーションセンターへのアクセス](https://docs.mulesoft.com/jp/runtime-fabric/1.13/using-opscenter)
- [永続性ゲートウェイの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/persistence-gateway#Configure-Persistence-Gateway)

## [](#アプリケーションをデプロイする)アプリケーションをデプロイする

Runtime Fabric をインストールし、設定したら、Mule アプリケーションを環境にデプロイします。

- [「Runtime Fabric でのアプリケーションリソース割り当ての決定」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-resource-allocation)​では、アプリケーションで必要なリソースを決定する方法について説明します。
- [「Runtime Fabric への Mule アプリケーションのデプロイ」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-to-runtime-fabric)​では、Runtime Fabric にアプリケーションをデプロイする方法について説明します。

このトピックでは、Anypoint Runtime Fabric インストールプロセスの概要と、インストーラーの機能について説明します。

Anypoint Runtime Fabric は、一連の VM で Mule アプリケーションと API ゲートウェイを実行するために作成されたコンテナサービスです。Anypoint Runtime Fabric インストーラーは、必要なユーザー操作を最小限にするように最適化されています。ただし、インストール後に完了する重要な設定手順があります。