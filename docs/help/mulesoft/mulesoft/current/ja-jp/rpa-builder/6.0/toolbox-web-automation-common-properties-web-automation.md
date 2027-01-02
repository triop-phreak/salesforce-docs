---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e33b1b75580863336d2e0775ee2ff491023dbbb4535b40764092c7daf37e507c
title: 共通のプロパティ (Web Automation)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-web-automation-common-properties-web-automation.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-web-automation-common-properties-web-automation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cc06b29fbcc45979989d1da9d6a3be06e652b8a12028f33128ac75c31806472
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# 共通のプロパティ (Web Automation)

_Web Automation_​ ​_アクションステップ_​では、​_共通のプロパティ_​が共有されます。

さらに、次の​_共通のプロパティ_​があります。

- **Element ​_XPath_​ (要素の XPath)**​ ​_XPath_​ は ​_XML Path Language_​ の省略です。これは、XML ドキュメント内の要素を一意に識別するために使用する専用の言語です。HTML は XML に基づいているため、XPath を使用して Web ページ上の任意のオブジェクトを識別できます。​_ブラウザーウィザード_​ (上記を参照) を使用して XPath を生成することも、手動で入力することもできます。
- **Window Title (ウィンドウタイトル)**​ 参照される要素が配置されている Web サイトのタイトル。これは、​_ブラウザーウィザード_​を使用したときに設定されます。
- **Use Window Title (ウィンドウタイトルを使用)**​ 適切なブラウザータブを識別するために Web サイトタイトルを使用するかどうかを決定します。
- **Frame Indexes/ Frame Hierarchy (フレームインデックス/フレーム階層)**​ フレーム内にある要素を識別するために必要な一連のインデックス。各フレームはそのインデックスにより参照され、各フレームはスラッシュで区切られます。たとえば、​_\[Frame Index (フレームインデックス)\]_​ が ​_/2/1_​ の場合、要素がメインページの 2 番目のフレームの最初のサブフレーム内にあることを示します。これは、​_ブラウザーウィザード_​を使用したときに設定されます。