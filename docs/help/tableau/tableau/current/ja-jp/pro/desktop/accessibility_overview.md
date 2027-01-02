---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb093b12be2873d80e3ffee81e89043d6026b53763286fcf80d56fadcbd8bf37
title: アクセシビリティのためのデータ ビューの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b73147761b9ecf83ccf4e6de8b880c356eae38b8c636f7adf4ea07faccd556c3
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# アクセシビリティのためのデータ ビューの作成

Tableau を使用することで、Web コンテンツ アクセシビリティ ガイドライン (WCAG 2.2 AA) に準拠したダッシュボードを作成できます。これは、できるだけ多くの人に対してダッシュボードのアクセシビリティを高める必要がある場合や、US [Section 508](https://www.section508.gov/) 要件やその他のアクセシビリティ関連の法律や規制に従って作業する場合に有用です。スクリーン リーダー、点字キーボード、キーボードオンリー ナビゲーションなどを使用するユーザーがアクセス可能なビューも作成できます。

## アクセシビリティをサポートするビュー コントロール

Tableau Desktop を使用すると、Web コンテンツ アクセシビリティ ガイドライン (WCAG 2.2 AA) に準拠した要素を備えたアクセシブルなビューを作成できます。また、そのビューをパブリッシュして、同じく WCAG 2.2 AA に準拠した Web ページに埋め込むこともできます。

以下の例のビューには散布図が含まれており、アクセシビリティを改善する様々な要素が含まれています。詳細については、[アクセシブルなビューを設計するためのベスト プラクティス](https://help.tableau.com/current/pro/desktop/ja-jp/accessibility_best_practice.htm)および[アクセシビリティのためのビューの作成](https://help.tableau.com/current/pro/desktop/ja-jp/accessibility_create_view.htm)を参照してください。

![1 ～ 8 の番号が付いたアクセス可能な要素の吹き出しを含む散布図チャート](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/accessibility_callout1.png)  
タイトル (1)、単一値フィルターと複数値フィルター (2)、カテゴリ別凡例 (3)、キャプション (4)、タブ (5)、Viz の代替テキスト (6)、色盲パレット (7)、データの表示ウィンドウ ( 8)。  

**注:** \[色弱\] パレットを使用すると、視覚障害を持つユーザーが認識できる色を選択することができます。各ディメンション値に色を割り当てるときは、それらの色が十分なコントラストを提供しており、明暗スペクトルにおいて色同士が近すぎないようにしてください。

## アクセシブルなビューのための追加サポート

図に示されているコントロールのほかに、Tableau では、アクセシブルなビューを作成するために次のような機能もサポートされています。

- キーボード ナビゲーション
- 支援技術用のプログラミング コンテキスト (ARIA 役割を使用)
- グラフおよび視覚化に相当するテキスト
- コントラスト規格の準拠
- 埋め込みビューのために Tableau Server にサインインする際の認証
- ビジュアライゼーションの代替テキスト (Tableau Cloud バージョン 23.2 以降)

**注:** 認証が必要なデータ ソースを使用する場合は、パブリッシュ時にデータ ソースの認証資格情報を埋め込むことにより、認証ページが表示されないようにし、アクセスしやすくすることができます。データ ソースの認証資格情報を埋め込む方法の詳細については、「[パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm)」の「認証タイプの設定」で、「埋め込みパスワード」のセクションを参照してください。

## その他のリソース

以下の外部リソースは、アクセシビリティのためのビューを設計する際に役立ちます。

- [Web コンテンツ アクセシビリティ ガイドライン](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [カラー コントラストのツールとヒント](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [カラー コントラスト アナライザー](https://www.paciellogroup.com/resources/contrastanalyser/)

**免責条項:** これらの外部ウェブサイトへのリンクが正確そして最新であり、関連性があるように確認する最善の努力を払っていますが、Tableau は外部プロバイダーによって管理されているページの正確さや最新度に関して責任を負いかねます。コンテンツに関する質問の答えを求める場合、外部サイトにお問い合わせください。

アクセシブルなビューの作成方法に関する詳細、ガイドライン、および例については、このセクションの後続のトピックを参照してください。

## このセクションの他の記事