---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bb1abb4974c4e5339fcde5df96451cd794bde55e7d947bb7fe28af9395aefb8
title: CSS を使用した高度なスタイリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/css-styling.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/css-styling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c72c09dc2517f01d4a9621a04e1bb91efb8fe402b81bff99e6b822728dd4b301
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# CSS を使用した高度なスタイリング

Anypoint API コミュニティマネージャーは、カスケードスタイルシート (CSS) という編集可能なサイトによる高度なスタイリング機能を提供します。

以下のセクションでは、使用できるオプションについて簡単に説明します。詳細については、『Experience Cloud 開発者ガイド』の [「カスタム CSS によるテンプレート要素の上書き」](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/communities_dev_customize_css.htm)​を参照してください。

## [](#css-を編集する)CSS を編集する

1. API コミュニティマネージャーコントロールパネルで ​**\[Community Builder (コミュニティビルダー)\]**​ を選択します。
2. ナビゲーションサイドバーでペイントブラシアイコンを選択して ​**\[テーマ\]**​ メニューを開きます。
3. メニューの隅にあるドロップダウン矢印を選択して ​**\[CSS を編集\]**​ を選択します。
4. **\[CSS を編集\]**​ ダイアログボックスで CSS ファイルを編集します。
5. 編集が終わったら ​**\[保存\]**​ を選択します。

## [](#例)例

CSS を使用して API コミュニティマネージャーテーマの色を変更できます。

```css
search-bar-container {
  background: #342b4a!important;
}
```

## [](#css-クラス)CSS クラス

### [](#acm-search-box-acm-検索ボックス)ACM Search Box (ACM 検索ボックス)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. ACM Search Box (ACM 検索ボックス) の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-box-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-box-result</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">結果</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-box-results</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">結果</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-group</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">結果グループ</p></td>
</tr>
</tbody>
</table>

### [](#acm-search-results-acm-検索結果)ACM Search Results (ACM 検索結果)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. ACM Search Results (ACM 検索結果) の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索結果</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-description</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-api-detail</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の詳細</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-api-learn-more</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API の詳細はこちら</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-results-all-page</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのページ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-page</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-results-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-tab-menu-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タブメニューコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-results-info</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">情報</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-empty-main-text-message</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空のメインテキストメッセージ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-result-empty-header-message</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空のヘッダーメッセージ</p></td>
</tr>
</tbody>
</table>

### [](#api-カルーセル)API カルーセル

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 3. API カルーセルの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-carousel-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カルーセルコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-carousel-empty-message</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空カードメッセージ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-carousel-slider</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slick スライダーコンポーネントコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-carousel-dots</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カルーセルのボトムドットナビゲーション</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-carousel-arrow</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">左右矢印ナビゲーション</p></td>
</tr>
</tbody>
</table>

### [](#api-catalog-api-カタログ)API Catalog (API カタログ)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 4. API Catalog (API カタログ) の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カタログコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-header</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カタログヘッダー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-categories-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カテゴリコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-mini-search</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索バーがカテゴリの横にあるときに使用される小さい検索</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-mini-search-input</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">小さい検索入力</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-multiselect-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数選択コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-multiselect-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数選択の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-multiselect</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カテゴリの複数選択コンポーネント</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-chips-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チップ、選択したカテゴリの表示ラベル、[Clear All (すべてクリア)] ボタンのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-chips-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チップの表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-clear-all-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Clear All (すべてクリア)] ボタン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>chips-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チップコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>chip-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示ラベルと閉じるアイコンを含む 1 つのチップのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>chip-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チップの表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>chip-icon</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チップの閉じるアイコン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-separator</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-search-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-search</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索バーがカテゴリの下にあるときに使用される標準サイズの検索</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-apis-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-page-indicator</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページインジケーター</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-empty-message</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空カードメッセージ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-badges-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードバッジコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-badge</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードバッジ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-icon</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードアイコン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カード名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-description</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードの説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-buttons-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードボタンコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-details-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードの [Details (詳細)] ボタン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-card-learn-more-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードの [Learn More (詳細はこちら)] ボタン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-catalog-paginator-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページネーターコンテナ</p></td>
</tr>
</tbody>
</table>

### [](#api-details-button-api-の詳細ボタン)API Details Button (API の詳細ボタン)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 5. API Details Button ([API Details (API の詳細)] ボタン) の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-details-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[API Details (API の詳細)] ボタン</p></td>
</tr>
</tbody>
</table>

### [](#api-バージョンカード)API バージョンカード

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 6. API バージョンカードの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API カードコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-border</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API カードの境界線と影</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-header</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アイコンとタイトルのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-icon</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードアイコン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-title</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードタイトル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-description</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードの説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-buttons-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[API Details (API の詳細)] と [Learn more (詳細はこちら)] ボタンのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-button-detail</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[API Details (API の詳細)] ボタン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>api-version-card-button-more</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Learn more (詳細はこちら)] ボタン</p></td>
</tr>
</tbody>
</table>

### [](#検索バー)検索バー

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 7. 検索バーの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>search-bar-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索バーコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>#acm-search</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索入力</p></td>
</tr>
</tbody>
</table>

### [](#アプリケーションリスト)アプリケーションリスト

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 8. アプリケーションリストの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-listing-header</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボタンとアプリケーション検索入力のコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-listing-no-app-msg</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションカードがない場合のメッセージ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-listing-search-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索入力コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-listing-cards-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションカードコンテナ</p></td>
</tr>
</tbody>
</table>

### [](#アプリケーションカード)アプリケーションカード

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 9. アプリケーションカードの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションカードコンテナ (境界線と影)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-header-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タイトルとカードボタンのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-header-title</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションカードタイトル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-action-buttons-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボタンコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-edit-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">編集コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-delete-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">削除コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-info-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">情報カードコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-primary-divisor</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 行目仕切り</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-analytics-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">分析情報コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-requests-info</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求の表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-throughput-info</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スループットの表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-errors-info</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーの表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-latency-info</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">レイテンシーの表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-secondary-divisor</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 行目仕切り</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-requests-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">「要求情報」コンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-api-access</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセスの表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-requests-approved</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認済み要求の表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-requests-rejected</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">拒否済み要求の表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-card-requests-pending</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">保留中の要求の表示ラベルと値</p></td>
</tr>
</tbody>
</table>

### [](#アプリケーションレジスター)アプリケーションレジスター

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 10. アプリケーションレジスターの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">新規アプリケーション登録ラッパー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-title</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションタイトルの作成</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-subtitle</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション情報サブタイトル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-name-input</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名の入力</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-name-registered</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">メッセージアプリケーション名はすでに登録済み</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-description</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-description-input</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明の入力</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-callback</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コールバックの表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-callback-input</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コールバックの入力</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-register-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">作成ボタン</p></td>
</tr>
</tbody>
</table>

### [](#アプリケーション詳細)アプリケーション詳細

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 11. アプリケーション詳細の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-line</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">行仕切り</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-credentials</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントログイン情報の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-id</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID のコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-id-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-id-value</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアント ID の値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-secret</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントシークレットのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-secret-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントシークレットの表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-secret-input</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントシークレットの入力</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-access-status</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API アクセス状況の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-approved</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">承認済みの表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-rejected</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">拒否済みの表示ラベルと値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>application-detail-client-pending</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">保留中の承認の表示ラベルと値</p></td>
</tr>
</tbody>
</table>

### [](#インスタンスセレクター)インスタンスセレクター

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 12. インスタンスセレクターの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>instance-selector-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスセレクターのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>instance-selector-add-api</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 追加の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>instance-selector-line</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">行区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>instance-selector-box</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスセレクターの境界線</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>instance-selector-list-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスセレクターのリスト</p></td>
</tr>
</tbody>
</table>

### [](#コントラクトセレクター)コントラクトセレクター

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 13. コントラクトセレクターの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-container</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントラクトセレクターのコンテナ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-label</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション名の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-line</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">行区切り文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-box</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントラクトセレクターの境界線</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-list</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コントラクトセレクターのリスト</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-selector-api-name</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 参照名の表示ラベル</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>contracts-manager-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">矢印ボタン</p></td>
</tr>
</tbody>
</table>

### [](#header-ヘッダー)Header (ヘッダー)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 14. ヘッダーの CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>acm-header</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コミュニティのメインヘッダー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>defaultLogo</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コミュニティのロゴ</p></td>
</tr>
</tbody>
</table>

### [](#learn-more-button-詳細ボタン)Learn More Button (詳細ボタン)

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 15. Learn More Button (詳細ボタン) の CSS クラスと説明</caption>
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>learn-more-button</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">[Learn more (詳細はこちら)] ボタン</p></td>
</tr>
</tbody>
</table>