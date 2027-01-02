---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c84641003a04b49aaa059553d821f85f9756c22672ed497ac583c40e48a5c27a
title: 認証エラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/troubleshoot-authentication-errors.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-authentication-errors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 848e74c73c1b5dd7507ccd5116ea2bf17bc32abaf6a3fcf59286919eba08aa14
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 認証エラー

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder では、Anypoint Platform への接続や、クラウド IDE およびデスクトップ IDE で使用しているサービスへの接続が必要なアクションを実行すると、認証エラーが発生することがあります。

## [](#failed-to-authenticate-to-git-git-との認証に失敗しました)Failed to Authenticate to Git (Git との認証に失敗しました)

`git`​ アクションを伴うすべてのコマンド (Exchange へのパブリッシュ、API 仕様への変更のコミットなど) には、正しい Anypoint Platform ホストクラウドとの認証が必要です。認証に失敗した場合、アクションによりこの VS Code エラーがスローされます。

Failed to authenticate to git remote

この問題に対処するには、エラー通知をキャンセルし、IDE がプロジェクトの正しいリージョンに設定されていることと、自分が Anypoint Platform にログインしていることを確認します。