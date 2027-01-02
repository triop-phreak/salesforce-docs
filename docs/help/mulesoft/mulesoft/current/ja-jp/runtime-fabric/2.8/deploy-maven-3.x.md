---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e08a8181b6d492e64978cc4b1fcf38beaf78c7e73ed5e16d9b90e26df9e0c0fa
title: Maven を使用した Runtime Fabric への Mule アプリケーションのデプロイ (Mule 3)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/deploy-maven-3.x.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-maven-3.x
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e3366f0c94d2fcc5b33c4d7dfc1a1b6ef515d1fb5bec34d3e021642da0b59945
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Maven を使用した Runtime Fabric への Mule アプリケーションのデプロイ (Mule 3)

Runtime Fabric は、Mule Maven プラグイン 2.3.x を使用した Mule アプリケーションの管理およびデプロイをサポートしています。このトピックの情報は、Mule Runtime Engine 3.x への Mule アプリケーションのデプロイに固有のものです。

Mule Maven プラグイン 3.x を使用して Mule 4 アプリケーションをデプロイするには、​[「Maven を使用した Runtime Fabric へのアプリケーションのデプロイ (Mule 4)」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-maven-4.x)​を参照してください。

## [](#前提条件)前提条件

- アプリケーションは Exchange でパブリッシュされる必要があります。  
    
    - Studio からこの作業を行うには、​[「Exchange へのプロジェクトのパブリッシュ」](https://docs.mulesoft.com/studio/export-to-exchange-task)​を参照してください。
    - Maven を使用してこの作業を行うには、​[「Maven を使用した Exchange アセットのパブリッシュとデプロイ」](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Studio では、アプリケーションを Exchange にアップロードするときに 2 つのプロジェクトタイプ (​<code>example</code>​ と ​<code>template</code>​) のみを選択できます。別のプロジェクトタイプを指定するには、Maven を使用してアプリケーションをパブリッシュしてください。</td></tr></tbody></table>

## [](#mule-maven-プラグインを-mule-プロジェクトに追加する)Mule Maven プラグインを Mule プロジェクトに追加する

Mule Maven プラグインを追加するには、その Maven 連動関係をプロジェクトに追加する必要があります。

```xml
<plugin>
  <groupId>org.mule.tools.maven</groupId>
  <artifactId>mule-maven-plugin</artifactId>
  <version>2.3.3</version>
  <extensions>true</extensions>
</plugin>
```

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">拡張機能を有効にします。​<code>&lt;extensions&gt;true&lt;/extensions&gt;</code>​ が存在しない場合、プラグインは機能しません。</td></tr></tbody></table>

このリポジトリから:

```xml
<pluginRepositories>
    <pluginRepository>
        <id>mule-public</id>
        <url>https://repository.mulesoft.org/nexus/content/repositories/releases</url>
    </pluginRepository>
</pluginRepositories>
```

これにより、プロジェクトで Mule Maven プラグインが有効になります。

## [](#デプロイメントとリファレンス情報)デプロイメントとリファレンス情報。

Mule Maven プラグイン 2.3.x を使用したデプロイメント手順と完全なリファレンス情報については、​[「Runtime Fabric に Mule アプリケーションをデプロイする」](#3.9@mule-runtime::mule-maven-plugin.adoc#deploying-to-rtf)​を参照してください。

Mule Maven プラグイン 2.2.x 以前を使用している場合は、​[「Mule Maven プラグイン 2.2.x」](#3.9@mule-runtime::mule-maven-plugin-v2.2.adoc)​を参照してください。