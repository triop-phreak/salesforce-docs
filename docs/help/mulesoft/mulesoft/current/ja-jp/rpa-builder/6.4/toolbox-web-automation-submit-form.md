---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fd1c7a06440ea40af0e1f21db5f8d15290481e3d1ac9b248a79bbca297223ad
title: Submit Form
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-web-automation-submit-form.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-web-automation-submit-form
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cf76a72a921139dc1879dc89fc26403b5baf69b2ff6120ff5b5ff58b3d6050c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Submit Form

この ​_Web Automation_​ オブジェクトでは、Web ページでフォームを送信できます。 フォーム内に含まれる任意の項目に対して機能し、フォーム全体を送信します。

## [](#プロパティ)プロパティ

**Webelement Find のオプション**

- **Screenshot (スクリーンショット) 記録されたスクリーンショットがここに表示されます。**
- **Use Regex to find Window (Enable Regex) (正規表現を使用してウィンドウを検出 (正規表現を有効化)) この関数は、ウィンドウを検索するときに正規表現を使用する場合に使用します。**

_Web Automation_​ のすべてのアクションステップで同じである他のプロパティについては、​**共通プロパティ**​に関するセクションで説明しています。 これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#インバウンド変数)インバウンド変数

**Element XPath (要素の XPath)**

**Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

_Submit Form_​ アクションステップでは、アウトバウンド変数は処理されません。

## [](#ウィザード)ウィザード

フォームは多くの場合、さまざまなデータを収集するために Web サイトで使用されます。最も一般的な例としては、Web サイトにログインするためのアカウントを取得するための登録フォームがあります。 _Submit Form_​ は、必要なデータを転送できる非常に使いやすいツールです。送信するフォームを識別するために要素の XPath を定義するだけです。

送信ボタンを使用してデータの転送を開始する必要はありません。フォームに含まれる任意の項目を変更するだけで十分です。