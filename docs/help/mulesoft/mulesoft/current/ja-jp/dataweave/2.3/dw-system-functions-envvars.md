---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7d106d08ff0ef90e6a0e2035f6a1b022eb42a059d7d9a1362d0bdd69e2a764db
title: envVars
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dw-system-functions-envvars.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dw-system-functions-envvars
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f446539b8da36f12435f26162f9c40bd90bc5e92ba77bc9c103aa3a5e13815ab
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# envVars

## [](#envvars1)envVars(): Dictionary<String>

ホストシステムで定義されているすべての環境変数を返します。

### [](#例)例

次の例は、Mac コマンドコンソール (​`SHELL`​) のパスを返します。 ​`SHELL`​ は、標準 Mac 環境変数の 1 つです。すべての環境変数を返すには、​`dw::System::envVars()`​ を使用できます。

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