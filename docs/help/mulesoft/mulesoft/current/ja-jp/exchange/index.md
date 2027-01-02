---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbd9177f0c89af74a25ba9adc7402f54325e8bf231f5f8cf8061d1c80c53192a
title: Anypoint Exchange の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/index.md
canonical_url: https://docs.mulesoft.com/jp/exchange/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3987b573fd92254bfa991bf2c6aa616ba58eb3420c9f6cb283b3cb4d72f724d
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# Anypoint Exchange の概要

Anypoint Exchange は、再利用可能なアセットの選定されたカタログです。API、API グループ、API 仕様フラグメント、カスタムアセット、サンプル、GraphQL API、コネクタなどのインテグレーションアセット、ポリシー、RPA アセット、ルールセット、テンプレートなどの種別が Exchange でサポートされます。各種別のアセットについての詳細は、​[「アセットタイプ」](https://docs.mulesoft.com/jp/exchange/asset-types)​を参照してください。開発者の組織内でアセットをカタログ化 (パブリッシュ)、共有、検索、学習、再利用し、コラボレーション、生産性、標準化を促進できます。

![Exchange ランディングページ](/mulesoft/current/ja-jp/exchange/_images/exchange-landing-page.png)

Exchange を使用して、アセットとリソースを検索、共有し、アプリケーションに組み込んで、アセットの使用量とエンゲージメントのメトリクスを表示できます。API 開発者ポータルの作成、API の表示とテスト、モッキングサービスを使用した API へのデータ送信のシミュレーション、アセットの作成、および API Notebook を使用した API 関数の説明とテストを行うことができます。

Exchange のアセットは Anypoint Studio (コネクタ、テンプレート、サンプル)、API Manager (API、API グループ、ポリシー)、または Runtime Manager (アプリケーション) などの多くの場所からアクセスできます。API は、Design Center から Exchange にパブリッシュできます。

**\[Provided by MuleSoft (MuleSoft による提供)\]**​ 組織のアセットは、MuleSoft とそのパートナーによって作成され、MuleSoft によって認定されます。これらのアセットは、すべてのお客様に公開されます。ただし、​**\[Provided by MuleSoft (MuleSoft による提供)\]**​ 以外の組織によって作成され、その組織の Exchange インスタンスにパブリッシュされたアセットは、非公開になり、その組織以外では表示されません。お客様は、独自の Exchange インスタンス内でパブリッシュする非公開アセットに対して責任を負います。

## [](#anypoint-exchange-スポットライト動画)Anypoint Exchange スポットライト動画

Anypoint Exchange の「Product Spotlight (製品スポットライト)」動画で Exchange の概要を確認してください。

![](https://play.vidyard.com/AMb7MEyBVUxwpJWvaSCEWH.jpg)

## [](#ビジネスグループ別のアセットの表示)ビジネスグループ別のアセットの表示

システム管理者は組織内の個人をビジネスグループにグループ化します。各グループには独自の Exchange アセットがあります。

ビジネスグループを表示するには、Anypoint Platform にログインしてタスクバーからグループ名をクリックします。

![スクリーンショット - 上部のタスクバードロップダウンメニューにあるビジネスグループ](/mulesoft/current/ja-jp/exchange/_images/ex2-biz-groups.png)

Exchange 管理者はこのメニューで各ユーザーに表示されるグループを設定します。

現在のビジネスグループスコープ内にアセットが見つからない場合、他のスコープ内で検索します。ナビゲーションメニューで ​**\[All assets (すべてのアセット)\]**​ (MuleSoft および自分のルート組織によって提供されたアセット)、​**\[Provided by MuleSoft (MuleSoft が提供)\]**​、またはビジネスグループスコープをクリックします。

## [](#exchange-on-hyperforce)Hyperforce での Anypoint Exchange

Anypoint Exchange のすべての機能が Hyperforce でサポートされますが、次の例外があります。

- [使用量とエンゲージメントのメトリクス](https://docs.mulesoft.com/jp/exchange/usage-and-engagement-metrics)​がサポートされていません。
- Amazon CloudFront が Hyperforce では設定されていません。
    
    日本またはカナダの Hyperforce 環境からファイルをダウンロードするには、次の URL を使用してください。
    
    - カナダの S3 バケット URL: [https://exchange-asset-manager-d1937357035a847d2ec3.s3.ca-central-1.amazonaws.com](https://exchange-asset-manager-d1937357035a847d2ec3.s3.ca-central-1.amazonaws.com)
    - 日本の S3 バケット URL: [https://exchange-asset-manager-bf62561aafed7e20740f.s3.ap-northeast-1.amazonaws.com](https://exchange-asset-manager-bf62561aafed7e20740f.s3.ap-northeast-1.amazonaws.com)

## [](#はじめに)はじめに

まず、既存のアセットを検索するか、新しいアセットを作成します。

1. [Exchange](https://anypoint.mulesoft.com/exchange/)​ から、アセットタイプで検索するか、既知のアセットの名前を ​**\[Search assets (アセットを検索)\]**​ 項目に入力します。
2. 検索結果ビューからアセットを選択します。
3. アセットの説明を確認します。

API、コネクタ、テンプレート、サンプル、API Notebook、カスタムアセット用のアセットを作成するには、Exchange にログインします。詳細は、​[「ワークフロー: アセットのパブリッシュ」](https://docs.mulesoft.com/jp/exchange/workflow-sharing-assets)​を参照してください。

## [](#api-をテストする)API をテストする

モッキングサービスを使用して、API をテストできます。

1. **\[All Types (すべてのタイプ)\]**​ 検索条件をクリックし、REST API オプションを選択して ​**\[Apply (適用)\]**​ をクリックします。
2. アセットをクリックすると、左側のナビゲーションバーに API 関数が表示されます。
3. 関数をクリックすると詳細が表示されます。画面の右側でサンプル値を入力して API に送信し、API からの応答を取得することで、API をテストできます。

## [](#言語サポート)言語サポート

Unicode での複数言語の使用は、Exchange 全体を通して、すべてのメタデータ項目 (アセット名、説明、マークダウンページ、カテゴリ、タグ、レビューを含む) で完全にサポートされます。

## [](#関連情報)関連情報

- [Anypoint Exchange リリースノート](https://docs.mulesoft.com/jp/release-notes/exchange/anypoint-exchange-release-notes)
- [MuleSoft フォーラム](https://forums.mulesoft.com)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)