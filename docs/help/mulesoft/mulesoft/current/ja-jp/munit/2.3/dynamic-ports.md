---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cec2360e63bfef56f9dce82eca555f858af83abcdf81ba4f17cb64d661565e13
title: 動的ポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/dynamic-ports.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/dynamic-ports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f58e4fb0cafa84e2ae87543ecccb6c816bc009947a70a11edd2b294d3850fc8
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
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

- [動的ディレクトリ](https://docs.mulesoft.com/jp/munit/2.3/dynamic-directories)
- [Storage イベントプロセッサー](https://docs.mulesoft.com/jp/munit/2.3/storage-event-processors)