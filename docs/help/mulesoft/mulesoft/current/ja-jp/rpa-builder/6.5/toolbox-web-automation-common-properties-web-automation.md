---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9506411ecaf729519054c11d1a5fd33a3ce8d50d36474d6cacea417ec754e0a9
title: 共通のプロパティ (Web Automation)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-common-properties-web-automation.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-common-properties-web-automation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6259891fef617d3916c513c16c00195b09e85f5a964a64150e43a7c15e63290c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# 共通のプロパティ (Web Automation)

_Web Automation Web Session_​ アクションステップでは、次の​_共通プロパティ_​が共有されます。 **Browser Settings (ブラウザー設定)**

- **Browser mismatch (ブラウザーの不一致)**​
    
    ブラウザーの不一致がある場合や、警告が表示された場合に実行を中止するかどうかを指定します。
- **Hide Command Prompt (コマンドプロンプトを非表示)**
    
    Web ドライバーのコマンドプロンプトを非表示にします (デフォルト)。診断目的で再度表示される場合があります。
- **Initial URL (初期 URL)**
    
    Web セッションの開始時に起動する URL。デフォルト: `about: blank`​。
- **Keep out mouse (マウスを中に入れない)**
    
    選択すると、​_Web セッション_​の開始時にマウスが ​_\[Move mouse to (マウスの移動先)\]_​ プロパティで定義された隅に移動します。この機能により、Web サイトで誤ってフロート表示の効果がトリガーされることを回避できます。
- **Move mouse to (マウスの移動先)**
    
    _\[Keep out mouse (マウスを中に入れない)\]_​ が有効になっている場合のマウスポイントが移動先を定義します。
- **Repeat keep out mouse (マウスを中に入れない (反復))**
    
    選択すると、​_Web セッション_​内の各ステップの前でマウスが ​_\[Move mouse to (マウスの移動先)\]_​ プロパティで定義した隅に移動します。この機能により、Web サイトで誤ってフロート表示の効果がトリガーされることを回避できます。
- **Script Timeout \[sec\] (スクリプトタイムアウト (秒))**
    
    Web ドライバーの内部スクリプティングが中止するまでの最大待機時間 (秒)。この値は、MuleSoft サポートからアドバイスされていない限り変更しないでください。
- **Start maximized (最大化された状態で開始)**
    
    ブラウザーウィンドウが最大化された状態で開始するかどうかを決定します。
- **Webdriver Retries (Web ドライバーの再試行回数)**
    
    正常な Web ドライバー接続を確立するための試行回数。
- **Webdriver Timeout \[sec\] (Web ドライバータイムアウト (秒))**
    
    割り当てられた時間が経過すると、Web セッションは Web ドライバーコマンドを中止します。

次の​_プロパティ_​は、​_Web Element_​ アクションステップでも共有されます。

- **Element ​_XPath_​ (要素の XPath)**​
    
    _XPath_​ は ​_XML Path Language_​ の省略です。これは、XML ドキュメント内の要素を一意に識別するために使用する専用の言語です。HTML は XML に基づいているため、XPath を使用して Web ページ上の任意のオブジェクトを識別できます。​_ブラウザーウィザード_​ (上記を参照) を使用して XPath を生成することも、手動で入力することもできます。
- **Window Title (ウィンドウタイトル)**​
    
    参照される要素が配置されている Web サイトのタイトル。これは、​_ブラウザーウィザード_​を使用したときに設定されます。
- **Use Window Title (ウィンドウタイトルを使用)**​
    
    適切なブラウザータブを識別するために Web サイトタイトルを使用するかどうかを決定します。
- **Frame Indexes / Frame Hierarchy (フレームインデックス/フレーム階層)**​
    
    フレーム内にある要素を識別するために必要な一連のインデックス。各フレームはそのインデックスにより参照され、各フレームはスラッシュで区切られます。たとえば、​_\[Frame Index (フレームインデックス)\]_​ が ​_/2/1_​ の場合、要素がメインページの 2 番目のフレームの最初のサブフレーム内にあることを示します。これは、​_ブラウザーウィザード_​を使用したときに設定されます。

## [](#関連情報)関連情報

- [Web ブラウザーウィザードの使用](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-using-the-browser-wizard)
- [Web セッション (Chrome)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-chrome)
- [Web セッション (Firefox)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-firefox)
- [Web セッション (MS Edge)](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-web-session-ms-edge)