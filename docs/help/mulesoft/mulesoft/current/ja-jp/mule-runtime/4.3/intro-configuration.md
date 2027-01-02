---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fe8d5207b27f917e0e964aba609335c0c732234493dabd955282b41207454c7b
title: "Mule 4 の概要: Mule アプリケーションの設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/intro-configuration.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d671080655ccf9f89954871550a4b94dba8973ff61221dc289c5e1e3c58b9b54
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# Mule 4 の概要: Mule アプリケーションの設定

Mule 3 では、デプロイした環境に合わせてアプリケーションを動的に設定するために、Spring プロパティがよく使用されていました。Mule 4 にはこのための組み込みメカニズムがあり、デフォルト値を設定できるため、Spring を学習する必要がなくなりました。

次のプロパティが YAML ファイルに保存されます。

```yaml
http:
  path: service
  port: "10000"
```

YAML ファイルを Mule アプリケーションに追加するには、設定プロパティと呼ばれるグローバル要素を使用します。この要素の XML は次のようになります。

```xml
<configuration-properties file="myConfiguration.yaml" />
```

アプリケーション内のすべての環境の設定ファイルをパッケージ化しないことを強くお勧めします。その代わりに、このファイルをデフォルトとして、デプロイ時に Runtime Manager を使用してこれらのプロパティを個別に上書きします。

## [](#関連情報)関連情報

[プロパティの設定](https://docs.mulesoft.com/jp/mule-runtime/4.3/configuring-properties)