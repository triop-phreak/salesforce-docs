---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95c204f9ecb3b638b253eb5b8746ad22ac092f0fadda93ee0e1715a775b9500f
title: Confirm Alert Box
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-web-automation-confirm-alert-box.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-web-automation-confirm-alert-box
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd5f029ea82f8c3e37bb61157ef3c5ac8dbf3782a41559e5086b7f807d132c1d
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Confirm Alert Box

この ​_Web Automation_​ オブジェクトにより、​_JavaScript_​ アラートボックスを確定するか閉じて、​_JavaScript_​ 入力ボックスにテキストを入力できます。

## [](#プロパティ)プロパティ

**Action on Messagebox (メッセージボックスに対するアクション)**​ メッセージボックスを受け入れる (​_\[OK\]_​ をクリックするのと同じ) か、却下する (​_\[Cancel (キャンセル)\]_​ をクリックするのと同じ) かを決定します。入力ボックス (テキスト入力項目が含まれるメッセージボックス) を使用していてテキストを入力する場合は、これを ​_\[Enter Text (テキストを入力)\]_​ に設定します。

**Text to send (送信するテキスト)**​ 入力する必要があるテキスト。​_\[Action on Messagebox (メッセージボックスに対するアクション)\]_​ が ​_\[Enter Text (テキストを入力)\]_​ に設定されている場合は、テキスト入力項目が含まれるメッセージボックスのみに適用されます。

## [](#インバウンド変数)インバウンド変数

**Action on Messagebox (メッセージボックスに対するアクション)**​ メッセージボックスを受け入れる (​_\[OK\]_​ をクリックするのと同じ) か、却下する (​_\[Cancel (キャンセル)\]_​ をクリックするのと同じ) かを決定します。入力ボックス (テキスト入力項目が含まれるメッセージボックス) を使用していてテキストを入力する場合は、これを ​_\[Enter Text (テキストを入力)\]_​ に設定します。

## [](#アウトバウンド変数)アウトバウンド変数

_Confirm Alert Box_​ アクションステップでは、アウトバウンド変数は処理されません。

## [](#ウィザード)ウィザード

_JavaScript_​ ポップアップは少し識別が難しくなっています。ブラウザーごとにデザインは少し異なりますが、どのブラウザーでもシステムダイアログにやや似たデザインになっています。