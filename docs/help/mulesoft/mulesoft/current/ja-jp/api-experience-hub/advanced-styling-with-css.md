---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3797dbbd04e2239d6a2cf8cdc39be238cc9b466f85c4a18e78e8f11eeb2c7868
title: CSS を使用した高度なスタイリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/advanced-styling-with-css.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/advanced-styling-with-css
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16d61a0a68bfa1ccdbc13116b67fed55691cb64074ef5dc78da902b502421bf6
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# CSS を使用した高度なスタイリング

API Experience Hub では、API Experience Hub の一般的なコンポーネント向けのカスケードスタイルシート (CSS) という編集可能なサイトによる高度なスタイリング機能が提供されます。

以下のセクションでは、使用できるオプションについて簡単に説明します。詳細については、『Experience Cloud 開発者ガイド』の [「カスタム CSS によるテンプレート要素の上書き」](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_customize_css.htm)​を参照してください。

## [](#css-を編集する)CSS を編集する

1. **\[ビルダー\]**​ で、ペイントブラシアイコンをクリックして ​**\[テーマ\]**​ メニューを開きます。
2. メニューのドロップダウン矢印を選択して ​**\[CSS を編集\]**​ を選択します。
3. **\[CSS を編集\]**​ ダイアログボックスで CSS ファイルを編集します。
4. 変更が終わったら ​**\[保存\]**​ を選択します。

## [](#例)例

CSS を使用して API Experience Hub テーマの色を変更できます。

```css
search-bar-container {
  background: #342b4a!important;
}
```

## [](#css-クラス)CSS クラス

### [](#api-card-api-カード)API Card (API カード)

このコンポーネントは API カルーセルや API カタログに含まれます。API カードは、アセットに関する基本情報 (名前、説明、アイコン、タイプ、最終更新日) を表示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">クラス</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットカードのメインコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-header-icon</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットアイコンコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-type</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットカードタイプテキスト。たとえば、HTTP-API、REST-API、または SOAP-API。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットカード名テキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-description</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットカード説明テキスト。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-card-last-updated</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットカード最終更新テキスト。</p></td>
</tr>
</tbody>
</table>

### [](#api-carousel-api-カルーセル)API Carousel (API カルーセル)

このコンポーネントはホームページに表示されます。API カルーセルは、一度に最大 5 つのアセットが表示されるカルーセルとして API カードを表示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-carousel-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メインカルーセルコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-carousel-title</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのカルーセルタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-carousel-sub-title</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのカルーセルサブタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-carousel-view-all-link</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのアセットリンクを表示。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-carousel-arrow-button-left</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">左カルーセルボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-carousel-arrow-button-right</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">右カルーセルボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-carousel-dots-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボトムナビゲーションドットのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-carousel-dot</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ナビゲーションドット。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-carousel-dot-selected</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">選択済みのナビゲーションドット。</p></td>
</tr>
</tbody>
</table>

### [](#api-catalog-api-カタログ)API Catalog (API カタログ)

このコンポーネントは、サイトのすべてのアセットを表示します。ユーザーはアセットを検索してアセットタイプで絞り込むことができます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メインカタログコンテナ。検索条件が含まれるヘッダーとアセットカードが含まれる本文が含まれます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-header-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーカタログコンテナ。検索条件が含まれます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-header-search</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索入力コンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-header-filters-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">右側のアセットタイプ検索条件と [Clear all (すべてクリア)] ボタンのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-header-filter-type-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットタイプ検索条件のコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-header-clear-all</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Clear all (すべてクリア)] ボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.assets-catalog-body-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのアセットカードが含まれる本文コンテナ。</p></td>
</tr>
</tbody>
</table>

### [](#アプリケーション詳細)アプリケーション詳細

このコンポーネントは、アプリケーション情報 (名前、説明、アプリケーション URL、リダイレクト URI、許可種別) を表示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-header-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-header-description-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの説明。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-header-application-url-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション URL コンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-header-application-url</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション URL の表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-details-cards</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントログイン情報カード、リダイレクト URI カード、許可種別カードのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card-header-title</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card-content</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードコンテンツ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card-content-data .label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントログイン情報カード: クライアント ID とクライアントシークレットの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card-content-data .value</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントログイン情報カード: クライアント ID とクライアントシークレットの値。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-card-uri</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リダイレクト URI カード: アプリケーション URI。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.application-details-grant-type</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">許可種別カード: アプリケーションの許可種別。</p></td>
</tr>
</tbody>
</table>

### [](#application-listing-アプリケーションリスト)Application Listing (アプリケーションリスト)

このコンポーネントは、ユーザーが作成したアプリケーションを表示します。アプリケーションは名前および説明により絞り込むことができます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-search-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションリストの検索入力コンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションテーブルコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table .name-column</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名テーブルヘッダーの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table</code>​</p>
<p class="tableblock"><code>.description-column</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの説明テーブルヘッダーの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table .credentials-column</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションログイン情報テーブルヘッダーの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション行が含まれる各テーブル要素。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row</code>​</p>
<p class="tableblock"><code>.name-cell</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row</code>​</p>
<p class="tableblock"><code>.description-cell</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの説明。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row</code>​</p>
<p class="tableblock"><code>.credentials-icon</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報アイコンを表示。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row</code>​</p>
<p class="tableblock"><code>.credentials-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報の表示ラベルを表示。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row-credentials</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報のポップアップコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.applications-listing-table-row-credentials `​</code></p><code>
</code><p class="tableblock"><code>`.crendetials-tooltip-title</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID とクライアントシークレットの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">`.applications-listing-table-row-credentials `​</p>
<p class="tableblock">.crendetials-tooltip-code</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションのクライアント ID とシークレットコード。</p></td>
</tr>
</tbody>
</table>

### [](#asset-documentation-viewer-api-overview-アセットドキュメントビューアー-api-概要)Asset Documentation Viewer (API Overview) (アセットドキュメントビューアー (API 概要))

(公開コンポーネント) このコンポーネントは API 詳細ページに含まれます。 アセットからのページが表示されます。このページは Exchange から要求されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットドキュメントビューアーのプリンシパルコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>asset-documentation-viewer-spinner-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセット詳細ヘッダー以降のドキュメント要求情報中に実行されるスピナーコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-spinner-container</code>​</p>
<p class="tableblock">​<code>.asset-documentation-viewer-spinner</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセット詳細ヘッダー以降のドキュメント要求情報中に実行されるスピナー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-pages-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットドキュメントビューアーページコンテナのコンテナ。このコンテナは、ナビゲーションバーの有無に関係なく使用できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-pages-tabs</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットドキュメントページを表示するためのナビゲーションバー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-pages-spinner-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange からのページコンテンツの要求時に実行されるスピナーコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-pages-spinner-container</code>​</p>
<p class="tableblock"><code>.asset-documentation-viewer-pages-spinner</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange からのページコンテンツの要求中に実行されるスピナー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-pages-base-error</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange からのコンテンツの要求に失敗した時に表示されるコンテナ。</p>
<p class="tableblock">c-base-error を表示。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-pages-one-page-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットに 1 ページしかない場合に表示されるコンテナ。この場合、ナビゲーションバーは表示されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-documentation-viewer-markdown</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">マークダウンが表示される div 要素。</p></td>
</tr>
</tbody>
</table>

### [](#asset-detail-header-アセット詳細ヘッダー)Asset Detail Header (アセット詳細ヘッダー)

(公開コンポーネント) このコンポーネントは API 詳細ページで表示されます。アセットに関する基本情報 (ロゴ、名前、アセットタイプ、情報の連絡先、コンボボックスバージョン、状況、インスタンス、クライアント、仕様のダウンロード、\[Request Access (アクセス権の要求)\] ボタン) が表示されます

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>asset-detail-header-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセット詳細ヘッダーのプリンシパルコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-spinner-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページが読み込まれるときに実行されるスピナーコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-collapsible</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセット情報の折りたたみ可能なボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-icon</code>​</p>
<p class="tableblock"><code>.asset-type-{assetType}-background-color</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットアイコンの背景色。 assetType:</p>
<p class="tableblock">rest-api</p>
<p class="tableblock">evented-api</p>
<p class="tableblock">http-api</p>
<p class="tableblock">soap-api</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-icon</code>​</p>
<p class="tableblock"><code>.asset-type-{this.assetType}-border-color</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットアイコンの境界線の色。 assetType:</p>
<p class="tableblock">rest-api</p>
<p class="tableblock">evented-api</p>
<p class="tableblock">http-api</p>
<p class="tableblock">soap-api</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-title-container</code>​</p>
<p class="tableblock"><code>.asset-version-header-index-information-title</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-action-buttons</code>​</p>
<p class="tableblock"><code>.asset-detail-header-index-content-version-download-button-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Download spec (仕様をダウンロード)] ボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-action-buttons</code>​</p>
<p class="tableblock"><code>.asset-detail-header-index-content-version-download-button-modal</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが ​<strong>[Download (ダウンロード)]</strong>​ をクリックしたときに開くオプションが含まれるモーダル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-detail</code>​</p>
<p class="tableblock"><code>.asset-type</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットタイプ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-detail</code>​</p>
<p class="tableblock"><code>.name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">連絡先名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-detail</code>​</p>
<p class="tableblock"><code>.email-link</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">連絡先メール。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-version-header-index-information-description</code>​</p>
<p class="tableblock"><code>.description</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットの説明。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-main-container</code>​</p>
<p class="tableblock"><code>.asset-detail-header-index-content-version-spinner-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーが選択するバージョンを変更したときに実行されるスピナーコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.header</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツバージョン内のアクションのタイトル。アセットバージョン、アセットの状態、インスタンス、クライアント。すべての要素に適用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.body</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテンツバージョン内のアクションの本文。アセットバージョン、アセットの状態、インスタンス、クライアント。すべての要素に適用されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.status</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットの状況を表示。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.instances</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのインスタンスの数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.number-contracts</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのコントラクトの数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.asset-detail-header-index-content-version-element-detail</code>​</p>
<p class="tableblock"><code>.asset-detail-header-index-content-version-select-container`</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットのバージョンを選択するコンテナ。</p>
<p class="tableblock">c-base-title-selector を表示。</p></td>
</tr>
</tbody>
</table>

### [](#base-error-基本エラー)Base Error (基本エラー)

(非公開コンポーネント) このコンポーネントは、エラーまたは空の状態のメッセージを表示するためにアセット詳細ヘッダーまたはアセットドキュメントビューアーとして他の公開コンポーネントによって使用されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントのメインコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-svg-icon-container</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メインアイコンが含まれる要素。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーまたは空の状態のメッセージのタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-sub-text</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーまたは空の状態のメッセージのサブタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-request-id</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部のエラーでは、要求 ID が表示されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.base-error-try-again</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部のエラーでは、失敗したアクションをもう一度実行するボタンが表示されます。</p></td>
</tr>
</tbody>
</table>

### [](#アクセス権の要求)アクセス権の要求

(非公開コンポーネント) このコンポーネントは、エラーまたは空の状態のメッセージを表示するためにアセット詳細ヘッダーまたはアセットドキュメントビューアーとして他の公開コンポーネントによって使用されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] ボタンのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-button</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセット詳細ヘッダー内の [Request access (アクセス権の要求)] ボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-button-label</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] ボタンの表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-modal-content</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルのコンテンツのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-modal-footer</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルのフッターのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-field-label</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルのフォーム入力の表示ラベル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-field-subtitle</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルのフォーム入力のサブタイトル。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-field-content</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルのフォーム入力のコンテンツ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-modal-new-application</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションフォームのコンテナ。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-new-application-form-title</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションタイトルを作成。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-input-content.name</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションの入力名。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-input-content.description</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションの入力の説明。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-input-content.url</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションの URL 入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-input-content.redirectUri</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーションのリダイレクト URI 入力。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-modal-button</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Cancel (キャンセル)] および [Request access (アクセス権の要求)] モーダルボタン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>.request-access-modal-button.confirm</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Request access (アクセス権の要求)] モーダルボタン。</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [ポータルのプレビューとパブリッシュ](https://docs.mulesoft.com/jp/api-experience-hub/previewing-and-publishing-your-portal)