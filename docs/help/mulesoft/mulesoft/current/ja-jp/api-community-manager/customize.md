---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b99a2448dcab945cc8bff3d0bdf03b7a037a64d0ae20f759957c7e4a2496ea8a
title: サイトの外観のカスタマイズ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/customize.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/customize
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc17c02e4f17d71242a1635057b997a6c4f4161d480b5921d47493066c63b15b
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# サイトの外観のカスタマイズ

[エクスペリエンスビルダー](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5)では、サイトのコンポーネント、テーマ、ページ、およびその一般プロパティ、テーマ、SEO の設定を制御して、目的のブランドアイデンティティ、外観、サイト構造の Salesforce Experience Cloud サイトを作成できます。

Anypoint API コミュニティマネージャーコントロールパネルで、​**\[Community Builder (コミュニティビルダー)\]**​ リンクをクリックすると編集用のサイトが開きます。コミュニティビルダーを使用すると、コミュニティの各ページを編集し、新しいページを作成し、各ページのコンポーネントを追加および編集できます。

コミュニティビルダーのインターフェースには、ページリスト、コンポーネントパレット、テーマメニュー、ページ構造メニュー、設定メニューが含まれています。

API コミュニティマネージャーは、モバイルデバイスでの使用は保証されていません。一部の機能はモバイルデバイスで動作しますが、API コンソールなどの一部の機能は動作しません。

## [](#ページリスト)ページリスト

**\[ページ\]**​ リストには、API コミュニティマネージャーに含まれるページおよび追加したページが表示され、各ページを選択および編集できます。含まれている ​**\[Home (ホーム)\]**​ ページがデフォルトで選択されています。

**\[ページ\]**​ リストでは、​**\[新規ページ\]**​ オプションを使用して新規ページを作成できます。

新規ページはオブジェクトページまたは標準ページのどちらかになります。オブジェクトページは Salesforce オブジェクトでのみ使用されるため、カスタムコミュニティページは標準ページとして開始されます。標準ページは、いずれかの事前設定済みのページから、または空白ページで開始できます。

新しい空白のページを作成する場合は、レイアウトを選択してから、新しいページの名前と URL を入力します。その URL は、メニューに登録されるリンクなど、新規ページへのリンクを作成するために使用します。

レイアウトに応じて、新規ページにはコンテンツのプレースホルダーが表示されます。

ページヘッダーの \[見出し\] コンポーネント、または API コミュニティマネージャー Lightning コンポーネント (\[API Version Carousel (API バージョンカルーセル)\] など) のようなコンポーネントを ​**\[コンポーネント\]**​ メニューから新しいページに追加します。

**\[ページ\]**​ リストには、各ページの編集可能な設定プロパティが表示されます。これらのプロパティの詳細については、​[「エクスペリエンスビルダーでのコミュニティのページとプロパティの管理」](https://help.salesforce.com/articleView?id=community_builder_manage_pages_overview.htm&type=5)を参照してください。

## [](#コンポーネント)コンポーネント

**\[コンポーネント\]**​ 稲妻アイコンをクリックすると、コンポーネントパレットが表示されます。このパレットには、Salesforce Experience Cloud コンポーネント (\[見出し\] や \[主要トピック\] など)、および API コミュニティマネージャーに固有のコンポーネント (\[API Carousel (API カルーセル)\] や \[API Console (API コンソール)\] など) が含まれます。任意のコンポーネントをコンポーネントパレットから現在のページにドラッグできます。ページ内のコンポーネントを選択すると、そのコンポーネントの設定オプションが表示されます。

コンポーネントの詳細な情報については、​[「API コミュニティマネージャー Lightning コンポーネントの説明」](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components)​と Salesforce Experience Cloud の [「コンポーネント」](https://help.salesforce.com/articleView?id=rss_component_reference_table.htm&type=5)ドキュメントを参照してください。

通常、ホームページでは以下のコンポーネントを使用します。

- [見出し](https://help.salesforce.com/articleView?id=rss_headline.htm&type=5)
- [CMS コレクション](https://help.salesforce.com/articleView?id=rss_cms_collection.htm&type=5)
- API Carousel (API カルーセル)
    
    Anypoint Exchange からコミュニティに持って来て使用できる API と API バージョンを表示します。
- API Details Button (API の詳細ボタン)
    
    API に関する詳細を表示します。
- [リッチテキストエディター](https://help.salesforce.com/articleView?id=community_builder_rich_text_component.htm&type=5)
- [HTML エディター](https://help.salesforce.com/articleView?id=rss_html_editor.htm&type=5)
- [ナビゲーションメニュー](https://help.salesforce.com/articleView?id=rss_setup_nav_menu.htm&type=5)

\[ナビゲーションメニュー\] コンポーネントは、サイトのナビゲーションを行うためのメニューを提供します。ナビゲーションメニューのリンクを編集するための \[項目の最大表示数 (2 ～ 15)\] 設定、\[メニュー項目の配置\] 設定、および ​**\[ナビゲーションメニュー\]**​ ボタンが含まれます。このメニューは常に ​**\[ホーム\]**​ リンクで開始されます。他のリンクを追加、削除、並び替えることができます。​**\[ホーム\]**​ 以外の各リンクは次のオプションでカスタマイズできます。

- **Name (名前)**​
    
    リンク名を設定します。
- **Type (種別)**​
    
    **\[コミュニティページ\]**​ や ​**\[外部 URL\]**​ などのリンク種別を設定します。
- **Page (ページ)**​
    
    すべてのコミュニティページのリストから、コミュニティページリンクを指定します。
- **Publicly available (一般公開)**​
    
    リンクをすべてのページ閲覧者が使用できるようにするか、ログインしているコミュニティメンバーのみが使用できるようにするかを設定します。

通常、API の詳細ページでは以下のコンポーネントを使用します。

- **API Header (API ヘッダー)**​
    
    API の名前と説明を指定します。
- **Tab (タブ)**​
    
    次のコンポーネントが含まれます。
    
    - **API Documentation Viewer (API ドキュメントビューアー)**​
        
        API Exchange 情報を表示します。
    - **API Console (API コンソール)**​
        
        API RAML 仕様の情報を表示します。
    - **\[API Custom Field Table (API カスタム項目テーブル)\]**​ または ​**\[API Custom Field Pills (API カスタム項目ピル)\]**​
        
        API からカスタム項目とその値を表示します。
    - **フィード**​
        
        コメント、ディスカッション、質問を表示します。
- **API Access Requester (API アクセスリクエスター)**​
    
    クライアントアプリケーションを登録し、API へのアクセスを要求します。
- **Learn More Button (詳細ボタン)**​
    
    API に関する追加情報を表示します。

通常、​**\[My Application (マイアプリケーション)\]**​ ページでは以下のコンポーネントを使用します。

- Application Listing (アプリケーションリスト)
    
    メンバーが登録してアクセスできるすべてのクライアントアプリケーションのリストを表示します。

ページ内で項目をドラッグして並び替えることができます。

## [](#テーマ)テーマ

**\[テーマ\]**​ ペイントブラシアイコンをクリックすると、次の一般的なブランディングパラメーターが表示されます。

- **色**​
    
    段落、見出し、ボタンテキストなど、サイトの一般色スキームを設定します。
- **画像**​
    
    サイトの会社のロゴとログインページの背景画像を指定します。
- **フォント**​
    
    プライマリフォントと見出しのフォントを含むサイトのフォントを指定し、サイトのテキストの大文字/小文字を指定します。
- [テーマの設定](https://help.salesforce.com/articleView?id=community_builder_theme_adjust.htm&type=5)

CSS ルールを編集することで、コミュニティのスタイルを調整できます。​**\[テーマ\]**​ タイトルの横にある ​**\[テーマ\]**​ リストをクリックし、​**\[CSS を編集\]**​ をクリックします。

[「エクスペリエンスサイトテーマのカスタマイズ」](https://help.salesforce.com/articleView?id=community_builder_theme_customize.htm&type=5)を参照してください。

## [](#ページ構造)ページ構造

箇条書きを思わせる ​**\[ページ構造\]**​ アイコンをクリックすると、現在のページのコンポーネントが表示され、それらを選択および削除できます。コンポーネントを選択すると、その設定メニューが表示されます。

## [](#設定)設定

**\[設定\]**​ 歯車アイコンをクリックすると、次のパラメーターが表示されます。

- [一般](https://help.salesforce.com/articleView?id=community_builder_general_settings.htm&type=5)
- [テーマ](https://help.salesforce.com/articleView?id=community_builder_theme.htm&type=5)
- **SEO**​
    
    検索エンジン最適化 (SEO) 機能は、どの情報に対して外部サービスがインデックスを作成できて、オンライン検索で検出できるかを定義することで、公開コミュニティへのトラフィックを増やします。

詳細については、​[「エクスペリエンスビルダーの設定」](https://help.salesforce.com/articleView?id=community_builder_general_settings.htm&type=5)ヘルプトピックを参照してください。

## [](#関連情報)関連情報

以下の Salesforce Experience Cloud ドキュメントにも関連情報があります。

- [「Customize Sites with Experience Builder (エクスペリエンスビルダーによるサイトのカスタマイズ)」](https://help.salesforce.com/articleView?id=community_designer_customize_templates.htm&type=5)
- [「Experience Cloud Overview (Experience Cloud の概要)」](https://help.salesforce.com/articleView?id=networks_resources.htm&type=5)
- Salesforce Trailhead トレーニング: [「Community Branding (コミュニティのブランディング)」](https://trailhead.salesforce.com/en/content/learn/projects/set-up-a-community/brand-the-community)​
- Salesforce Trailhead トレーニング: [「Build a Custom Theme Layout Component for Experience Builder Sites (エクスペリエンスビルダーサイト用のカスタムテーマレイアウトコンポーネントのビルド)」](https://trailhead.salesforce.com/en/content/learn/projects/communities_theme_layout)