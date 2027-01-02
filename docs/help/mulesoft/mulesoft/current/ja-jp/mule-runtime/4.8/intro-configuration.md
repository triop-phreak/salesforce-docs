---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 795246cc88654a3a7dec6c7f7a8058e7eaedc8046239270aa9e163966c4e7f52
title: "Mule 4 の概要: Mule アプリケーションの設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/intro-configuration.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/intro-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bdfd1fa0e08469e73dd55374c6def9cfa57fd3e5c57919fa50500922f895be68
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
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

[プロパティの設定](https://docs.mulesoft.com/jp/mule-runtime/4.8/configuring-properties)