---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d1795d20a99996efaf2f0a61bd19f1c822ca9e091e9aac471e7d511cdbb47c0
title: Website Load Time
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-web-automation-website-load-time.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-web-automation-website-load-time
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34bde0d349d9cb5467c37ae7679eeb3ce79478b24cb7c29d763561f8c5a9d68b
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Website Load Time

_Website Load Time_​ アクションステップでは、Web サイトと参照先の Web サイトを読み込むのにかかった時間が測定されます。参照先の Web サイトは、Web サイト内に埋め込まれ、自動的に同時に読み込まれる Web サイトです。たとえば、訪問者数、分析ページ、Web ストア、統合支払システムなどです。

_Website Load Time_​ アクションステップでは、​`.har`​ 拡張子 (har = Http ARchive) で識別される特殊なファイルで測定されるすべてのデータがログに記録されます。このファイルは Windows の "My Documents → NameOfRPABuilderProject → Robot → trace → [http@www-website-xx.har](mailto:http@www-website-xx.har)" にあります。​`.har`​ ファイルの名前はテスト対象の Web サイトから派生します (例: [http@www-wikipedia-de.har](mailto:http@www-wikipedia-de.har))。このファイルは、​_ワークフロー_​が実行されるたびに上書きされます。

`.har`​ ファイルは適切なビューアーを使用して表示できます。ビューアーでは、すべての Web サイトコンポーネントの読み込み時間が滝グラフに表示されます。 `.har`​ ファイル用の無料のビューアーは多数あります。次のリストですべてが網羅されているわけではありません。

- [http://www.softwareishard.com/har/viewer/](http://www.softwareishard.com/har/viewer/)
- [http://phantomjs.org/network-monitoring.html](http://phantomjs.org/network-monitoring.html)
- [http://yslow.org/](http://yslow.org/)

下記のように、​_softwareishard_​ などのビューアーを使用してウォーターフォールファイルのコンテンツを表示します。

1. Notepad++ などの ASCII エディターで ​`.har`​ ファイルを開きます。
2. `<CTRL>`​ + ​`<a>`​ を使用してすべてを選択し、​`<CTRL>`​ + ​`<c>`​ を使用してファイルのコンテンツ全体をクリップボードにコピーします。
3. ブラウザーで ​_softwareishard_​ などのビューアーを起動します。
4. `<CTRL>`​ + ​`<v>`​ を使用してクリップボードのコンテンツを Web サイトの入力項目に貼り付けます。
5. \[<Preview> (<プレビュー>)\] ボタンをクリックします。
6. _softwareishard_​ の次のページ (\[Preview (プレビュー)\] タブ上) には、測定の滝グラフが表示されます。関心のある Web サイトのコンポーネントがページの左側に表示され、読み込み時間が右側に表示されます。

エラーメッセージ: FAIL to load the address (アドレスの読み込みに失敗しました)。​_Website Load Time_​ アクションステップで、指定された URL を読み込めなかった場合、エラーメッセージ「FAIL to load the address (アドレスの読み込みに失敗しました)」が ​`.har`​ ログファイルに記録されます。

_Website Load Time.Result_​ 変数を使用して、​_Website Load Time_​ の測定値に対してさらなる処理を実行することもできます。 この変数は、​_アクションステップ_​の実行後は ​`.har`​ ファイルと同じコンテンツになります。

## [](#プロパティ)プロパティ

**Load Time Settings (読み込み時間設定)**

- **WebsiteUrl**​ テストする URL を入力します (例: www.wikipedia.de)。

_Web Automation_​ のすべてのアクションステップで同じである他のプロパティについては、​**共通プロパティ**​に関するセクションで説明しています。 これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**WebsiteUrl**​ テストする URL を入力します (例: www.wikipedia.de)。

## [](#アウトバウンド変数)アウトバウンド変数

**Result (結果)**​ ​_Website Load Time.Result_​ 変数により、読み込み時間の測定結果がログの形式で提供されます (ログのコンテンツは ​`.har`​ ファイルと同じになります)。

**IsOnline**​ ​_Website Load Time.IsOnline_​ 変数により、テスト対象の Web サイトをテストできたかどうかが記録されます (True/False)。

## [](#ウィザード)ウィザード

- **WebsiteUrl**​ テストする URL を入力します (例: www.wikipedia.de)。​_ワークフロー_​から変数を挿入して URL を作成することもできます。

エラーメッセージ: FAIL to load the address (アドレスの読み込みに失敗しました)。​_Website Load Time_​ アクションステップで、指定された URL を読み込めなかった場合、エラーメッセージ「FAIL to load the address (アドレスの読み込みに失敗しました)」が ​`.har`​ ログファイルに記録されます。