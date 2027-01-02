---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9de34c342cdf877a75262ffa843805854a68584f0bcb417c326923f35786d295
title: envVars
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.7/dw-system-functions-envvars.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.7/dw-system-functions-envvars
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fca364b973dc22b274dd74a9f8f197364ab5993773eb89481777bc60e82e4f5b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.7"
latest: false
---
# envVars

## [](#envvars1)envVars(): Dictionary<String>

ホストシステムで文字列の配列として定義されているすべての環境変数を返します。

### [](#例)例

次の例は、Mac コマンドコンソール (​`SHELL`​) のパスを返します。 `SHELL`​ は、標準 Mac 環境変数の 1 つです。すべての環境変数を返すには、​`dw::System::envVars()`​ を使用できます。

#### [](#ソース)ソース

```DataWeave
%dw 2.0
import dw::System
output application/json
---
{ "envVars" : dw::System::envVars().SHELL }
```

#### [](#出力)出力

```JSON
{ "envVars": "/bin/bash" }
```