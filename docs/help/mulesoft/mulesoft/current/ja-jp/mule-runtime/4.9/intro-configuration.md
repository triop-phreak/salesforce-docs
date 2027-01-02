---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56a0159c412b1c2300e64aaa30a5f213f43aaf066a58054f5168718c1dd026e2
title: "Mule 4 の概要: Mule アプリケーションの設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/intro-configuration.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/intro-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc2e1f3268fe92b253de8163502663d7523ec488b09a7c37443bdac196f1e000
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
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

アプリケーション内のすべての環境の設定ファイルをパッケージ化しないことを強くお勧めします。その代わりに、このファイルをデフォルトとして、デプロイメント時に Runtime Manager を使用してこれらのプロパティを個別に上書きします。

## [](#関連情報)関連情報

[プロパティの設定](https://docs.mulesoft.com/jp/mule-runtime/4.9/configuring-properties)