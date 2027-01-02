---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b42fc5f73ff96ab07cdd6b4a44e35971f6c1f0a7fd03c2bfe229c108114d05a
title: コンテンツと CMS 記事のパブリッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/publish-content.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/publish-content
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a12c60bba4839497c7bcac532a5fb50ed882ca2cd2c4c628099a9c0c5a2dc005
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# コンテンツと CMS 記事のパブリッシュ

Anypoint API コミュニティマネージャーでは、ニュース、チュートリアル、開発者ブログの投稿、イベントなどのコミュニティのコンテンツを作成、整理、パブリッシュできます。

このコンテンツは、​[Salesforce コンテンツ管理システム (CMS)](https://help.salesforce.com/articleView?id=community_managed_content_overview.htm&type=5) の記事として保管されます。 これらの記事は、Exchange で保管される API ドキュメントとは別に管理されます。 API のリリースプロセスには API ドキュメントの更新も含まれ、通常は CMS 記事のリリースプロセスとは別に行われます。多くの場合、API のリリースプロセスは開発チーム、CMS 記事のリリースプロセスはマーケティングチームが主導します。

## [](#salesforce-cms-で新しい記事を作成する)Salesforce CMS で新しい記事を作成する

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API コミュニティマネージャーコンテンツは、​<a href="https://help.salesforce.com/articleView?id=communities_cms_connect.htm&amp;type=5" class="external" target="blank">CMS Connect 経由で外部の CMS システム</a>で作成することもできます。</td></tr></tbody></table>

1. API コミュニティマネージャーコントロールパネルを開きます。
2. **\[Manage CMS Content (CMS コンテンツを管理)\]**​ を選択します。Salesforce Experience Cloud の​**コンテンツ管理**​インターフェースが表示されます。 **コンテンツ管理**​インターフェースは、次のパネルで構成されます。
    
    - **コンテンツ**​: コミュニティの記事リストを表示します。
    - **コレクション**​: ニュース記事を集めた​**ニュース**​やブログ投稿を集めた​**ブログ**​など、コミュニティのコレクションリストを表示します。各コレクションは記事のリストです。
    - **トピック**​: 記事のトピックグループリストを表示します。トピックはタグと似ています。
    - **おすすめ**​: 動画、トレーニング、イベントなどのおすすめを通してコミュニティとのエンゲージメントを促進します。
3. **\[Salesforce CMS\]**​ を選択します。​**Salesforce CMS**​ インターフェースは、Salesforce 組織のワークスペースを表示します。 ヒント: **Salesforce CMS**​ インターフェースにより、マーケティングやビジネス開発など、他のチームがコンテンツ記事を一箇所で作成して公開し、複数のコミュニティでコンテンツを再利用できるようになります。
4. 新しい記事を作成するワークスペースを選択します。そのワークスペースのタブが開き、ワークスペースのコンテンツ記事のリストが表示されます。
5. **\[コンテンツを追加\]**​ を選択します。
6. 記事の ​**\[タイトル\]**​、​**\[本文\]**​、​**\[主要画像\]**​、​**\[抜粋\]**​ に情報を入力します。​**\[抜粋\]**​ は、記事のカルーセルタイルに表示されるプレビューテキストです。
7. 編集が終わったら ​**\[保存\]**​ を選択します。ドラフトの編集と保存は何度でも行えます。
8. 記事をパブリッシュする準備ができたら、​**\[Publish (パブリッシュ)\]**​ を選択します。

## [](#コレクションに記事を追加する)コレクションに記事を追加する

1. API コミュニティマネージャーコントロールパネルを開きます。
2. **\[Manage CMS Content (CMS コンテンツを管理)\]**​ を選択します。Salesforce Experience Cloud の​**コンテンツ管理**​インターフェースが表示されます。コミュニティの記事のリストが表示されます。
3. **\[Collection (コレクション)\]**​ を選択します。
4. 記事の内容に従って適切なコレクションを選択します。
5. **\[編集\]**​ を選択します。コレクションの一部として選択されている記事名の左側には、緑色のチェックマークが表示されています。
6. 新しい記事の隣にあるプラス記号 (​`+`​) を選択して、コレクションに追加します。
7. **\[保存\]**​ を選択します。

コレクションに新しい記事が追加されます。

[Salesforce Experience Cloud ドキュメント](https://help.salesforce.com/articleView?id=community_managed_content_collections.htm&type=5)には、コレクションに記事を追加するための他の方法や、トピックやルールを使用したより詳細な分類機能についての説明があります。

## [](#コミュニティでコレクションを表示する)コミュニティでコレクションを表示する

1. API コミュニティマネージャーコントロールパネルを開きます。
2. **\[Community Builder (コミュニティビルダー)\]**​ をクリックします。コミュニティサイトのプレビューが表示されます。
3. 新しい記事を含むコレクションがすでに ​**CMS Collection (CMS コレクション)**​ コンポーネントに表示されている場合は、新しい記事も表示されます。
4. 記事は、その記事を含むコレクションを表示しているすべての ​**CMS Collection (CMS コレクション)**​ コンポーネントに表示されます。

## [](#コンテンツを整理するためにコレクションを作成する)コンテンツを整理するためにコレクションを作成する

1. API コミュニティマネージャーコントロールパネルを開きます。
2. **\[Manage CMS Content (CMS コンテンツを管理)\]**​ を選択します。
3. **\[Collections (コレクション)\]**​ を選択します。
4. **\[New (新規)\]**​ を選択します。
5. コレクションの名前を入力し、提供元 ​**CMS コンテンツ**​を選択して、コンテンツを​**手動で**​公開することを指定します。
6. コミュニティ記事のリストで、コレクションに含める各記事の隣にあるプラス記号 (​`+`​) を選択します。
7. **\[完了\]**​ をクリックします。
8. コミュニティサイトで新しいコレクションを使用するには、API コミュニティマネージャーコントロールパネルを開き、​**\[Community Builder (コミュニティビルダー)\]**​ をクリックします。
9. コミュニティのページに ​**CMS Collection (CMS コレクション)**​ コンポーネントを追加します。
10. コンポーネントを選択して設定メニューを開き、​**\[Change Collection (コレクションを変更)\]**​ を選択して、新しいコレクションを選択します。

新しい記事コレクションがコミュニティページに表示されます。

## [](#外部の-cms-システム)外部の CMS システム

API コミュニティマネージャーコンテンツは、​[CMS Connect 経由で外部の CMS システム](https://help.salesforce.com/articleView?id=communities_cms_connect.htm&type=5)で作成することもできます。

外部の CMS システムとしては、Adobe Experience Manager、Drupal、Wordpress などがあります。

CMS Connect については Trailhead の [「Deploy Fast and Personalize the Experience (エクスペリエンスのすばやいデプロイとパーソナライズ)」](https://trailhead.salesforce.com/en/content/learn/modules/partner-relationship-management/deploy-fast-and-personalize-the-experience)​を参照してください。

## [](#関連情報)関連情報

- [コミュニティビルダーでのコミュニティのページとそのプロパティの管理](https://help.salesforce.com/articleView?id=community_builder_manage_pages_overview.htm&type=5)
- [Salesforce Content Management System (CMS) (Beta) (Salesforce コンテンツ管理システム (CMS) (ベータ))](https://help.salesforce.com/articleView?id=community_managed_content_overview.htm&type=5)