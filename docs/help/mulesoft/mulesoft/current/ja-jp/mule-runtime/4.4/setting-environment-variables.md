---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b75946e457990d34e51560bfb3aef28d1e5fe6fc925cce58e1456afea0c4214
title: 環境変数の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/setting-environment-variables.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/setting-environment-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04e69928fb6fbe6484ce46ddfadbd50ce495a40459e1740c5ff9f1619e5a605e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# 環境変数の設定

複数のアプリケーションを共有リソースとしてデプロイする場合、プロジェクトのプロパティファイルでプロパティを設定してはいけません。設定すると、ドメインを共有するさまざまなアプリケーション間で競合が起こる可能性があります。代わりに、デプロイするアプリケーション、そのドメイン、またはそのドメイン下の他のアプリケーションのスコープで環境変数を設定できます。

次の手順で、Studio で環境変数を設定する方法を説明します。これらの変数は、Studio からローカルでデプロイする場合のみ使用されます。アプリケーションをスタンドアロンサーバーにデプロイする場合、コマンドラインからこれらの変数を指定する必要があります。

1. **\[Run (実行)\]**​ で ​**\[Run Configurations (設定を実行)\]**​ を選択します。
2. 対応する実行設定を選択します。プロジェクトで実行設定が存在しない場合、\[new (新規)\] ボタンを使用して作成できます。
3. **\[Environment (環境)\]**​ タブを選択して、必要な変数を追加します。
    
    作成した環境変数は、ドメインレベルで定義されます。これらの変数は、Studio を使用してローカルでデプロイしたときにそのドメインに関連付けられているすべてのアプリケーションに影響します。

環境変数の設定は、アプリケーションを Studio 内の Mule Runtime Engine で実行した場合のみ機能します。この設定は、DataSense、自動完了、検証などのデザインタイムの操作には影響しません。

## [](#関連情報)関連情報

- [共有リソース](https://docs.mulesoft.com/jp/mule-runtime/4.4/shared-resources)
- [プロパティの設定](https://docs.mulesoft.com/jp/mule-runtime/4.4/configuring-properties)