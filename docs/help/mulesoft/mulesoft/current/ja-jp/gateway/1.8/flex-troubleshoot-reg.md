---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9191b3546ddf7aec28f3b937f631e7d066af0a85f9b68a62f0b38a34c5ecafd
title: 登録の問題のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-troubleshoot-reg.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-troubleshoot-reg
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef993b28d8b52adc22f8e36fcfb5e7e13638a61699240b404c29709a7fbae5eb
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# 登録の問題のトラブルシューティング

Anypoint Flex Gateway を登録しているときに、正しくないアクセス権などによる問題が発生することがあります。以下のトピックでは、登録の問題の考えられる原因とトラブルシューティング方法について説明します。

- [必要なアクセス権のないユーザーとして登録を実行](#no-permissions)

## [](#no-permissions)必要なアクセス権のないユーザーとして登録を実行

正しい権限を持たずに登録コマンドを実行すると、エラーとなります。

Couldn't execute register command successfully: rpc error: code = Internal desc = handler returned neither error nor response message

### [](#原因)原因

この問題は、登録時に指定したログイン情報に必要な権限が付与されていない場合に発生します。

### [](#解決策)解決策

このエラーを解決するには、次の手順を実行します。

1. 組織のシステム管理者として ​**\[Access Management (アクセス管理)\]**​ に移動します。
2. メインメニューから ​**\[Users (ユーザー)\]**​ を選択します。
3. 対象となる組織のユーザーを ​**\[Users (ユーザー)\]**​ メニューから選択します。
4. **\[Permissions (権限)\]**​ タブから、​**\[Runtime Manager\]**​ を選択します。
5. 権限を適用する環境を指定します。
6. **\[Select access (アクセスを選択)\]**​ ドロップダウンメニューから以下を選択します。
    
    - **Manage servers (サーバーの管理)**
    - **Read servers (サーバーの参照)**
7. **\[+\]**​ ボタンをクリックします。

登録コマンドを再び実行して、正常に完了することを確認します。