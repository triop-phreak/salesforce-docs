---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e6720e2d862ae433cb5311322e069b42de233af9435c168b5cf0e960b2bf61ee
title: ブラウザーウィザードの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-using-the-browser-wizard.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-using-the-browser-wizard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ab8013fee348773913441c91da52befd3e06f5314c06cebed9f2015b3d1fff7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# ブラウザーウィザードの使用

_\[Browser Wizard (ブラウザーウィザード)\]_​ は、​_Web Automation アクションステップ_​ウィザードの一部です。これは通常のブラウザーと同様に動作します。これを使用して Web サイトの追加要素を選択し、​_Xpath_​ を決定できます。​_\[Browser Wizard (ブラウザーウィザード)\]_​ は、​_Web セッション_​に埋め込まれたほとんどの ​_Web Automation_​ オブジェクトで使用される必要があります。

![「Open Browser Wizard (ブラウザーウィザードを開く)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/open-browser-wizard-button.png)

いずれかのウィザードで ​**\[Open Browser Wizard (ブラウザーウィザードを開く)\]**​ ボタンをクリックすると、ブラウザーとして機能する新しいウィンドウが開き、囲む ​_Web セッション_​の初期 URL として定義された URL が読み込まれます。

![「Browser Wizard (ブラウザーウィザード)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/browser-wizard.png)

`about:blank`​ を使用して ​_Web セッション_​を開始した場合、​_\[Browser Wizard (ブラウザーウィザード)\]_​ のアドレスバーに URL を入力でき、​_Enter_​ キーを押すと、この URL がウィザードに読み込まれます。

## [](#web-要素の選択)Web 要素の選択

チェックする要素、または ​_Web Automation_​ オブジェクト内で使用する要素の上にカーソルを置くと、その要素が青の背景で強調表示されます。カーソルを要素の上に移動しても強調表示されない場合は、最初に ​_\[Browser Wizard (ブラウザーウィザード)\]_​ 内で Web サイトまたは Web アプリケーションをクリックしてアクティブ化してください。

![強調表示された要素が表示されている \[Browser Wizard (ブラウザーウィザード)](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/browser-wizard-highlight.png) ウィンドウ\]

強調表示された要素を選択するには、​_F2_​ キーを押します。要素を選択すると、その背景が青色に変わり、この要素に対応する ​_XPath_​ と使用可能な属性が \[Properties (プロパティ)\] パネルに表示されます。

## [](#ブラウザーウィザードツールバー)ブラウザーウィザードツールバー

_ブラウザーウィザード_​ツールバーの各ボタンについて説明します。

- (​![「Back (戻る)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/back-icon.png)​): 戻ります。
- ![(「Forward (進む)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/forward-icon.png))​: 進みます。
- (​![「Reload (再読み込み)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/reload-icon.png)​): 現在のページを再読み込みします。
- (​![「Clear Cache and delete Cookies (キャッシュをクリアして Cookie を削除)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/clear-cache-cookies.png)​): ブラウザーキャッシュデータと Cookie をクリアします。
- (​![「Accept Selection and take over Input/Selection (選択内容を受け入れて入力/選択内容を引き継ぐ)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/double-check-icon.png)​): 選択内容を確認し、選択された要素の ​_XPath_​ と共に現在の入力を値として抽出します。このオプションは、​**\[Keystrokes to Web Element (Web 要素へのキーストローク)\]**​ ウィザードでのみ使用できます。
- (​![戻るボタン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/check-icon.png)​): 選択内容を確認して、選択された要素の ​_XPath_​ を抽出します。

## [](#関連情報)関連情報

- [共通のプロパティ (Web Automation)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-common-properties-web-automation)
- [Web セッション (Chrome)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-chrome)
- [Web セッション (Firefox)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-firefox)
- [Web セッション (MS Edge)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-ms-edge)