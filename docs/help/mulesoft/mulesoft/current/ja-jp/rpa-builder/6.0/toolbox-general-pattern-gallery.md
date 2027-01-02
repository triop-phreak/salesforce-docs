---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85598c9b155e821afbbac0e638846b32ed7acfc432b66d17e7f5d5195ed93e8e
title: Pattern Gallery
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-general-pattern-gallery.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-general-pattern-gallery
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1a5b8ee66f49943d0caf59595d7136b349ac9c26b7aee3a309a2fb812e13197
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# Pattern Gallery

_ワークフロー_​に属するすべての検索パターンは、​_Pattern Gallery_​ に一元的に保存されます。検索パターンは、状態を決定するために ​_Search Pattern_​ および ​_Pattern Select アクションステップ_​で使用される画像ファイルです。

検索パターンは、​_Pattern Gallery ウィザード_​で直接作成できます。 また、検索パターンは、状態を決定するために ​_Search Pattern_​ および ​_Pattern Select アクションステップ_​から自動的に転送されます。

使用されていない検索パターンは​_ワークフロー_​から削除できます。

_ワークフロー_​内の検索パターン数に制限はありません。

## [](#プロパティ)プロパティ

_Pattern Gallery アクションステップ_​には、​**共通プロパティ**​以外、追加のプロパティは含まれません。

## [](#インバウンド変数)インバウンド変数

_Pattern Gallery アクションステップ_​では、インバウンド変数は生成されません。

## [](#アウトバウンド変数)アウトバウンド変数

_Pattern Gallery アクションステップ_​では、アウトバウンド変数は生成されません。

## [](#ウィザード)ウィザード

_Pattern Gallery ウィザード_​では、​_ワークフロー_​全体で使用できる検索パターンの作成、処理、検索ができます。

## [](#検索パターン管理)検索パターン管理

すべての検索パターンとメニューバーを含め、ここで示されている ​_Pattern Strip_​ の基本機能については、​**「Pattern Strip」**​セクションを参照してください。​_Pattern Gallery_​ では、標準機能に加えて、2 つの追加のボタンも提供されます。

**Delete unused (未使用を削除)**​ では、​_ワークフロー_​で使用されなくなったすべての​_検索パターン_​が削除されます。

**Show usage (使用状況を表示)**​ では、新しい ​_\[Pattern usage (パターン使用状況)\]_​ ウィンドウが開き、選択したパターンを使用するすべてのアクションステップがパターンごとに整理されてリストされます。

このウィンドウに表示される、パターンの使用方法に関するすべての情報は、​**\[Copy to clipboard (クリップボードにコピー)\]**​ ボタンを使用してクリップボードにコピーできます。ウィンドウの ​_\[Usage in Action Steps (アクションステップの使用状況)\]_​ 領域のボタンをクリックして、個々の​_検索パターン_​を使用する​_アクションステップ_​の名前をクリップボードにコピーできます。