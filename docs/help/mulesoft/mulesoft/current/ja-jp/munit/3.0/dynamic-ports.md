---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a0115177f61c909175757297f6c3091c4c537006699d9ea6177f0b048a8f438
title: 動的ポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/dynamic-ports.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/dynamic-ports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aea43a9ff6aeb9e50ce56d8fe4b197c52ff04812863290d3b108c64294015df0
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# 動的ポート

動的ポートグローバル要素を使用して、空きポートをプロパティにバインドできます。使用可能な空きポートを検索して、特定の範囲に絞り込むことができます。

たとえば、動的ポートは次のように表示されます。

```xml
<munit:dynamic-port propertyName="a.dynamic.port"/>
```

また、HTTP 設定に使用することもできます。

```xml
<http:request-config name="httpRequestConfig">
    <http:request-connection host="localhost" port="${a.dynamic.port}"/>
</http:request-config>
```

さらに、ポートを取得する場所から最小値と最大値を設定できます。

```xml
<munit:dynamic-port propertyName="a.dynamic.port" min="6000" max="7000"/>
```

## [](#関連情報)関連情報

- [動的ディレクトリ](https://docs.mulesoft.com/jp/munit/3.0/dynamic-directories)
- [Storage イベントプロセッサー](https://docs.mulesoft.com/jp/munit/3.0/storage-event-processors)