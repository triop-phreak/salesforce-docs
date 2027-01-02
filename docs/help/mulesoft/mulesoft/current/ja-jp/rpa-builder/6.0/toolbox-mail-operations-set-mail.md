---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d0a90e9c8c3ab0d263f2e2a25bc5214fbc0bb485ad96657bb6c159098eaf2f2
title: Set Mail
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/toolbox-mail-operations-set-mail.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/toolbox-mail-operations-set-mail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 396c123454b1bee004eb723e0aa8d76263ee550ce569986bf62bb58894977241
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# Set Mail

_Set Mail_​ アクションステップでは、メールの状況を変更できます。 つまり、既読または未読としてマークしたり、別のフォルダーに移動したりできます。

Set Mail アクションステップは Read Mail アクションステップ内でのみ使用できます。メールサーバーへの接続に必要な情報は Mail Session で入力します。

## [](#プロパティ)プロパティ

**Change Read/ Unread Status (既読/未読状況を変更)**​ メールが既読または未読としてマークされます。

**Create folder if it does not exist (フォルダーが存在しない場合にフォルダーを作成)**​ このチェックボックスがオンになっていて、フォルダーが存在しない場合、フォルダーが作成されます。

**Move mail to folder (メールをフォルダーに移動)**​ このチェックボックスがオンになっている場合、メールは別のフォルダーに移動します。

**Read mail status (既読メール状況)**​ メールが既読としてマークされているか未読としてマークされているかを示します。

**Target folder (対象フォルダー)**​ 対象フォルダーの名前。

## [](#インバウンド変数)インバウンド変数

**Mail Info (メール情報)**​ Read Mail アクションステップによってのみ使用可能になります。これを使用してメールを一意に識別できます。

**Target folder (対象フォルダー)**​ 対象フォルダーの名前。

## [](#アウトバウンド変数)アウトバウンド変数

**IsSucceeded**​ アクションが正常に実行されたかどうかを示します。

## [](#ウィザード)ウィザード

[プロパティ](#プロパティ)​を参照してください。