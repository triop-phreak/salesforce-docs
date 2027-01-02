---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c84b1d1c4960f219cd8e64f484ff9ecd8bbc8d5cd1d635182b52fdba7435855a
title: API カタログ CLI の入門
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/apicat-get-started.md
canonical_url: https://docs.mulesoft.com/jp/exchange/apicat-get-started
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7a5e874177dfae88401b06ccc7a135eec23024c65f968121cc90785d05831ef3
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# API カタログ CLI の入門

API カタログ CLI、および​[「API カタログ CLI を使用した自動カタログ化」](https://docs.mulesoft.com/jp/exchange/apicat-about-api-catalog-cli)​で説明されている概念を把握したら、API の自動カタログ化を開始できます。

## [](#configure-api-catalog-cli-permissions)始める前に

Anypoint Platform とやりとりする API カタログ CLI コマンドを実行する権限を付与します。

- **API カタログコントリビューター**​を有効にします。
- 接続アプリケーションを使用して認証する場合、​**View Environment**​ スコープを組織のメイン環境に設定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">権限は、管理者権限を持つ Anypoint Platform ユーザーが ​<strong>[Access Management (アクセス管理)]</strong>​ で設定する必要があります。</td></tr></tbody></table>

[権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)​についての詳細は、アクセス管理のドキュメントを参照してください。

## [](#get-started)API カタログ CLI の使用を開始する

API カタログ CLI の使用を開始する手順は、次のとおりです。

1. API カタログ CLI を​[インストール](https://docs.mulesoft.com/jp/exchange/apicat-install-api-catalog-cli)​します。
2. 認証情報を渡す方法や一般的なコマンドフラグを使用する方法など、​[API カタログの一般的な使用を理解](https://docs.mulesoft.com/jp/exchange/apicat-use-api-catalog-cli)​します。
3. [記述子ファイルを作成](https://docs.mulesoft.com/jp/exchange/apicat-create-descriptor-file-cli)​して、パブリッシュする API を識別します。
4. API カタログ CLI を使用して​[アセットをカタログ化](https://docs.mulesoft.com/jp/exchange/apicat-publish-using-api-catalog-cli)​し、Anypoint Exchange で表示します。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">コマンドを CI/CD パイプラインまたはカスタムスクリプトに追加する前に、コマンドプロンプトでコマンドを実行して、プロセスのエンドツーエンドをローカルでテストすることを検討してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [API カタログ CLI を使用した API の自動カタログ化](https://docs.mulesoft.com/jp/exchange/apicat-about-api-catalog-cli)