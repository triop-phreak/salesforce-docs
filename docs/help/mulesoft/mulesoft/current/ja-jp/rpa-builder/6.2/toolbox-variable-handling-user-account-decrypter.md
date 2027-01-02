---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 590b94dcb250a828d6a34d3041ad3f6548dd1544c0d510f53b647abdb9e1f260
title: User Account Decrypter
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-variable-handling-user-account-decrypter.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-variable-handling-user-account-decrypter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80c27f1073b9ed217066e190b93c986ac3b0f3162f4a20d4df2a98bf4725e436
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# User Account Decrypter

_User Account Decrypter_​ アクションステップでは、アクティビティパラメーター ​_\[User Account (ユーザーアカウント)\]_​ をインバウンド変数として受け入れ、以降のアクションステップでログインデータとしてさらに処理できます。

ユーザー名とパスワードは実行結果を含むさまざまな場所にプレーンテキストとして表示されます。

## [](#プロパティ)プロパティ

_User Account Decrypter_​ アクションステップにはプロパティはありません。

## [](#インバウンド変数)インバウンド変数

**User Account (ユーザーアカウント)**​ 種別 ​_\[User Account (ユーザーアカウント)\]_​ の唯一のアクティビティパラメーターをこのアクションステップに接続できます。

## [](#アウトバウンド変数)アウトバウンド変数

**Username (ユーザー名)**​ この変数は文字列として出力されます。

**Password (パスワード)**​ この変数は文字列として出力されます。