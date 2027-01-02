---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7970f7d34f405dd3e2f95948822f285d0e6275b7cfd856fad25cab928a92f4ca
title: Anypoint CLI の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/intro.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/intro
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5456c1e952a199384e0d3d3918e22088d34e19b87520513bcf10025997a74e7
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# Anypoint CLI の使用

Anypoint Platform CLI コールの形式は、次のようになります。

```console
$ anypoint-cli [params] [command]
```

## [](#exit)exit

\> exit \[options\]

このコマンドは、Anypoint Platform CLI を終了します。

このコマンドはデフォルトのオプション ​`--help`​、​`-f`​/​`--fields`​、​`-o`​/​`--output`​ のみを受け入れます。

コマンドを渡さない場合、Anypoint Platform CLI は対話型モードで実行されます。 特定のコマンドを渡してエラーがあると、アプリケーションが終了して問題の説明が返されます。

Anypoint Platform CLI には、3 つのデフォルトオプションがあります。

- `--help`​ オプション。コマンドの利用方法の情報を表示します。
- `-o`​ または ​`--output`​ オプション。コマンドの出力を定義済みの形式に指定できます。  
    サポートされている値は、​`table`​、​`text`​、​`json`​ です。非対話型モードのデフォルトは ​`text`​、対話型セッションのデフォルトは ​`table`​ です。
- `-f`​ または ​`--fields`​ オプション。出力する項目を定義できます。  
    コマンドの後に ​`--fields`​ オプションを渡して、出力可能なすべての項目のリストを取得できます。