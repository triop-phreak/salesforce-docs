---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a9676750d8f2516dad5af3d95f61a3abbee4b12cd7c6817c0505dcd65265f88c
title: テストスイートの実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/bat-execute-task.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/bat-execute-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 61dd871371cc345c56683c2ba981b4c590969701e31510d71d332ffd89589011
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# テストスイートの実行

BAT CLI を使用して、一度に 1 つのテストを実行することも、テストスイートの ​`bat.yaml`​ ファイルでリストされたすべてのテストを実行することもできます。

## [](#テストの実行方法)テストの実行方法

- テストスイートの ​`bat.yaml`​ ファイルでリストされたすべてのテストを実行するには、テストスイートディレクトリのルートレベルで ​`bat`​ コマンドを実行します。テストスイートの ​`bat.yaml`​ ファイルも、このディレクトリのルートレベルである必要があります。
- テストスイートの ​`bat.yaml`​ ファイルでリストされた 1 つのテストを実行するには、テストスイートディレクトリのルートレベルでコマンド ​`bat ./folder/file.dwl`​ を実行します。
    
    `folder`​
    
    テストファイルへのパスを指定します。
    
    `file.dwl`​
    
    テストファイルの名前を指定します。
    
    テストスイートの ​`bat.yaml`​ ファイルも、テストスイートディレクトリのルートレベルである必要があります。

## [](#次のステップ)次のステップ

`bat init`​ コマンドで生成できるサンプルテストスイートでは、BAT はデフォルトでテスト結果に関する HTML レポートを生成します。このレポートの設定は、​`bat.yaml`​ ファイルの ​`reporters`​ セクションにあります。

\+ .HTML レポートのデフォルト設定

```yaml
reporters:
    - type: HTML
      outFile: /tmp/HTML.html
```

ただし、テストの失敗のレポートは、HTML ファイルだけでなく、いくつかのサポート対象アプリケーションから受信することもできます。​[「レポートの設定および表示」](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-reporting-task)​を参照してください。