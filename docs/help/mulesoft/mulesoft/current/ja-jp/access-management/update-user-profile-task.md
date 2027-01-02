---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 01c9088b6e1ebbdf661a143ae805a625cc980eab162b7524991c9038f7124cf9
title: ユーザープロファイルを更新する
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/update-user-profile-task.md
canonical_url: https://docs.mulesoft.com/jp/access-management/update-user-profile-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 62eda5bf80731fddede582241f1a16030364fc78f6fd9303cc6a0dab53452481
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# ユーザープロファイルを更新する

設定済みの IdP に初めてログインするときに、IdP 情報を使用して Anypoint ユーザーが作成されます。

ユーザープロファイルにはユーザー名、名前、メールアドレスが含まれます。通常、OpenID Connect の ​`userinfo`​ エンドポイントによって、認証済みユーザーのユーザー名が含まれる ​`preferred_username`​ クレームが提供されます。ただし、OpenAM や PingFederate などの一部の IdP では ​`preferred_username`​ クレームがサポートされていません。そのため、Anypoint Platform がユーザーを作成するときに ​`preferred_username`​ クレームが存在しない場合、​`email`​ および ​`sub`​ クレーム値はユーザー名になります。 クレームは ​`preferred_username`​、​`email`​、​`sub`​ の順序で行われます。 ユーザー名がランダムな文字の単一文字列として作成され、メールアドレスが定義されていない場合、その文字列では、​`id`​ トークンと ​`userinfo`​ エンドポイントがユーザーに表示される ​`sub`​ クレームが返される可能性があります。

設定済み IdP からユーザープロファイル情報を更新するには、IdP から Anypoint Platform にログインします。ログインすると、ユーザープロファイルは IdP からの情報で自動的に更新されます。