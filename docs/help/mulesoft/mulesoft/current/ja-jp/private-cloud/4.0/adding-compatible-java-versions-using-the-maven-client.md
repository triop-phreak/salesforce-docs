---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 67b8e0ac237022227ddc154bc1ac10f9466b4a68fafcadbc9c0bf9969ff2e24d
title: Maven クライアントを使用したアセットの互換性のある Java バージョンの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/adding-compatible-java-versions-using-the-maven-client.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/adding-compatible-java-versions-using-the-maven-client
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce7906725a2e3c059d96c5e947bf1f9861b3156de26ca5702994474573e92047
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Maven クライアントを使用したアセットの互換性のある Java バージョンの追加

Maven Facade API (v1 および v2) を使用して、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のアセットの互換性のある Java バージョンを追加します。Java バージョンは Exchange UI、Exchange API、Anypoint Platform PCE 環境の GraphQL コンソールに表示されます。Java 8、11、17 のみがサポートされています。

Java バージョンの互換性を追加するには、POM ファイルで、properties セクションを追加し、各 Java バージョンを true または false に設定します。

次のスニペット例では、properties セクションを示しています。

```xml
<properties>
   <type>app</type>
   <tags>connector, mulesoft</tags>
   <isJava8Supported>false</isJava8Supported>
   <isJava11Supported>true</isJava11Supported>
   <isJava17Supported>true</isJava17Supported>
</properties>
```

例では、Java 8 が ​`false`​ に設定されています。アセットバージョンのバージョン 11 および 17 のみが Exchange UI、Exchange API、GraphQL コンソールに表示されます。

## [](#関連情報)関連情報

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.0/operating-about)