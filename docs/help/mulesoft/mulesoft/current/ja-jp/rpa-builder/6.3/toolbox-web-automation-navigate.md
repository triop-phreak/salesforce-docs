---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1982fd8e74f522e1dfe7b4d165d32f3465d70a1f36d0f8b20b1ac6917e1a1e1e
title: Navigate
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/toolbox-web-automation-navigate.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/toolbox-web-automation-navigate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4822d6fb5157c1564f70fe39994fe91f442a995a9ac717ac90a383f56f8bc03
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# Navigate

この ​_Web Automation_​ オブジェクトでは、ナビゲーション履歴を前後に移動する、現在の Web ページを更新するなどのナビゲーション操作を実行できます。特定の URL を呼び出すために使用することもできます。

## [](#プロパティ)プロパティ

**Navigation Command (ナビゲーションコマンド)**​ 現在の Web ページを更新する必要があるかどうかを決定します。 これを使用して閲覧履歴を前後に移動するか、特定の URL を読み込みます。

**Navigate to this URL (この URL に移動)**​ ​_\[Navigation Command (ナビゲーションコマンド)\]_​ で ​_\[Specify a URL to navigate to (移動先の URL を指定)\]_​ を選択した場合は、ここで読み込む URL を入力します。

## [](#インバウンド変数)インバウンド変数

**Navigate to this URL (この URL に移動)**​ ​_\[Navigation Command (ナビゲーションコマンド)\]_​ で ​_\[Specify a URL to navigate to (移動先の URL を指定)\]_​ を選択した場合は、ここで読み込む URL を入力します。

## [](#アウトバウンド変数)アウトバウンド変数

_Navigate_​ アクションステップでは、アウトバウンド変数は処理されません。

ご注意:

_Navigate_​ アクションステップを使用して特定のページを呼び出すときは、最初のページの作成にアクションステップの実行よりも長い時間がかかる場合があることに注意することが重要です。ページ要求では多くの場合、非常に小さい最初の HTML ページのみが読み込まれます。そのため、ユーザーのためにページを読み込んでいる間に、NavigateTo が完了してしまいます。

この問題の唯一の解決策は、適切なアンカーポイントです。これは、完全に表示されたページに要素が表示されるまで待機する ​_Check Element_​ を使用して WebAutomation で実現できます。この岐路で ​_PatternSearch_​ を使用することもできます。このアンカーポイントは以降のアクションの安定した開始点として使用できます。

## [](#例)例

初期ページの読み込みの測定は特に APM/TA との接続で重要です。これは、トランザクションを stopwatch 句で囲むことができる場合にのみ可能です。これは Web セッションで直接行うことはできないため、Web セッションは多くの場合、ニュートラルページ (about:blank) で開きます。ブロック内で、stopwatch とそこに含まれる NavigateTo で、測定されるページから要求された値が返されることを期待できる可能性があります。ただし、通常は返されません。これは、ページ要求では多くの場合、非常に小さい初期 HTML ページのみが読み込まれるためです。その後、このページではさらにページコンテンツが非同期で読み込まれ、実際の表示ページが作成されます。そのため、ユーザーのためにページを読み込んでいる間に、NavigateTo が完了してしまいます。つまり、測定される時間は実際にページで必要だった時間に対応していません。

この問題の唯一の解決策は、適切なアンカーポイントです。これは、完全に表示されたページに要素が表示されるまで待機する ​_Check Element_​ を使用して WebAutomation で実現できます。この岐路で ​_PatternSearch_​ を使用することもできます。