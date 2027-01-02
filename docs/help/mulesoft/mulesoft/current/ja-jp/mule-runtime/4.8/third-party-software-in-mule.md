---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da9d4d6d8ce676f0f9f03561b2e006b53d33616d05dda727da69e3d77e58090d
title: Mule のサードパーティソフトウェア
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/third-party-software-in-mule.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/third-party-software-in-mule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eff398506917119af5f9734bab7b81a5b0eb7cc690d8f2b64db15faf28e33f58
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Mule のサードパーティソフトウェア

Mule Runtime Engine は、含まれるサードパーティソフトウェアのライブラリのサブセットに内部で連動しています。Mule アプリケーションには、サードパーティソフトウェアリストに含まれていない追加のサードパーティ連動関係 (Apache Maven から管理) が含まれている可能性もあります。

## [](#サードパーティソフトウェアリスト)サードパーティソフトウェアリスト

次の表では、Mule のサードパーティソフトウェアをソフトウェアコンポーネント別に示しています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ライセンス</th>
<th class="tableblock halign-left valign-top">コンポーネント</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.javassist : javassist : 3.28.0-ga</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.amazonaws : aws-java-sdk-cloudwatch : 1.12.674</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.amazonaws : aws-java-sdk-core : 1.12.674</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.amazonaws : aws-java-sdk-pinpoint : 1.12.674</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.amazonaws : jmespath-java : 1.12.674</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.beust : jcommander : 1.82</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.conversantmedia : disruptor : 1.2.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.damnhandy : handy-uri-templates : 2.1.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml : aalto-xml : 1.3.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-annotations : 2.16.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-annotations : 2.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-annotations : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-core : 2.16.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-core : 2.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-core : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-databind : 2.16.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-databind : 2.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.core : jackson-databind : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.dataformat : jackson-dataformat-cbor : 2.12.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.dataformat : jackson-dataformat-yaml : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.datatype : jackson-datatype-jsr310 : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.module : jackson-module-jaxb-annotations : 2.14.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.jackson.module : jackson-module-jsonschema : 2.17.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.uuid : java-uuid-generator : 3.1.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.woodstox : woodstox-core : 6.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.fasterxml.woodstox : woodstox-core : 6.6.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.ben-manes.caffeine : caffeine : 2.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.erosb : everit-json-schema : 1.14.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.fge : btf : 1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.fge : msg-simple : 1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.fge : uri-template : 0.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.java-json-tools : jackson-coreutils : 1.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.java-json-tools : json-schema-core : 1.2.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.java-json-tools : json-schema-validator : 2.2.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.jknack : handlebars : 4.3.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.jknack handlebars-proto 4.1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.jsendnsca : jsendnsca : 2.1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.pjfanning : excel-streaming-reader : 4.1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.pjfanning : poi-shared-strings : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.code.findbugs : jsr305 : 3.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.code.gson : gson : 2.11.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.code.gson : gson : 2.8.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.errorprone : error_prone_annotations : 2.10.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.errorprone : error_prone_annotations : 2.18.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.errorprone : error_prone_annotations : 2.29.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.guava : failureaccess : 1.0.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.guava : failureaccess : 1.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.guava : guava : 32.0.1-jre</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.guava : guava : 33.2.1-jre</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.guava : listenablefuture : 9999.0-empty-to-avoid-conflict-with-guava</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.inject : guice : 5.0.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.j2objc : j2objc-annotations : 2.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.j2objc : j2objc-annotations : 3.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.googlecode.libphonenumber : libphonenumber : 8.0.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.hazelcast : hazelcast : 5.2.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.lmax : disruptor : 3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.lmax : disruptor : 3.4.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.netflix.servo : servo-core : 0.12.22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.netflix.spectator : spectator-api : 0.67.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.splunk : splunk : 1.6.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup : tape : 1.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okhttp3 : logging-interceptor : 4.11.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okhttp3 : okhttp : 4.11.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okhttp3 : okhttp : 4.12.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okio : okio : 3.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okio : okio-jvm : 3.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.squareup.okio : okio-jvm : 3.9.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.typesafe : config : 1.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.typesafe.netty : netty-reactive-streams : 2.0.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.zaxxer : hikaricp-java7 : 2.4.13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.zaxxer : sparsebitset : 1.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-beanutils : commons-beanutils : 1.9.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-cli : commons-cli : 1.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-cli : commons-cli : 1.8.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-codec : commons-codec : 1.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-codec : commons-codec : 1.16.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-codec : commons-codec : 1.17.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-collections : commons-collections : 3.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-dbutils : commons-dbutils : 1.8.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-digester : commons-digester : 2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-io : commons-io : 2.15.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-io : commons-io : 2.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-io : commons-io : 2.8.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-lang : commons-lang : 2.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-lang : commons-lang : 2.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-logging : commons-logging : 1.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">commons-validator : commons-validator : 1.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">de.javakaffee : kryo-serializers : 0.45</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.dropwizard.metrics : metrics-core : 3.1.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.grpc : grpc-api : 1.66.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.grpc : grpc-context : 1.66.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.grpc : grpc-core : 1.66.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.jsonwebtoken : jjwt-api : 0.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.jsonwebtoken : jjwt-gson : 0.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.jsonwebtoken : jjwt-impl : 0.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-buffer : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-buffer : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-dns : 4.1.112.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-http : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-http : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-http2 : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-socks : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-codec-socks : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-common : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-common : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-handler : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-handler : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-handler-proxy : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-handler-proxy : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-resolver : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-resolver : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-resolver-dns : 4.1.112.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-classes-epoll : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-classes-epoll : 4.1.112.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-native-epoll : jar : linux-x​86_64​ : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-native-epoll : jar : linux-x​86_64​ : 4.1.112.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-native-unix-common : 4.1.104.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.netty : netty-transport-native-unix-common : 4.1.113.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-api : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-api-incubator : 1.40.0-alpha</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-context : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-exporter-common : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-exporter-logging : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-exporter-otlp : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-exporter-otlp-common : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-exporter-sender-okhttp : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-common : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-extension-autoconfigure-spi : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-logs : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-metrics : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-testing : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.opentelemetry : opentelemetry-sdk-trace : 1.40.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.perfmark : perfmark-api : 0.27.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.projectreactor : reactor-core : 3.6.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.projectreactor.addons : reactor-extra : 3.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.projectreactor.netty : reactor-netty-core : 1.1.22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.projectreactor.netty : reactor-netty-http : 1.1.22</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.qameta.allure : allure-java-commons : 2.28.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.qameta.allure : allure-junit4 : 2.28.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.qameta.allure : allure-model : 2.28.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">io.qameta.allure : allure-test-filter : 2.28.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">it.unimi.dsi : fastutil : 8.5.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.inject : jakarta.inject-api : 1.0.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.validation : jakarta.validation-api : 2.0.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">javax.inject : javax.inject : 1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">javax.validation : validation-api : 1.0.0.ga</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">javax.validation : validation-api : 1.1.0.final</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">joda-time : joda-time : 2.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">joda-time : joda-time : 2.12.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">joda-time : joda-time : 2.9.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">net.bytebuddy : byte-buddy : 1.14.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">net.jodah : failsafe : 2.4.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">net.shibboleth.utilities : java-support : 7.5.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.avro : avro : 1.11.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-collections4 : 4.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-compress : 1.26.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-compress : 1.26.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-lang3 : 3.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-lang3 : 3.16.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-lang3 : 3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-math3 : 3.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-pool2 : 2.12.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-text : 1.10.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.commons : commons-text : 1.12.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-core : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-bindings-soap : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-databinding-jaxb : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-frontend-simple : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-management : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-security : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-security-saml : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-ws-addr : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-ws-policy : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-ws-rm : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-ws-security : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.cxf : cxf-rt-wsdl : 3.5.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents : fluent-hc : 4.5.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents : httpclient : 4.5.13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents : httpclient : 4.5.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents : httpcore : 4.4.16</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents : httpcore : 4.4.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents.client5 : httpclient5 : 5.1.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents.core5 : httpcore5 : 5.1.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.httpcomponents.core5 : httpcore5-h2 : 5.1.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-1.2-api : 2.22.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-1.2-api : 2.23.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-api : 2.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-api : 2.22.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-api : 2.23.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-core : 2.22.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-core : 2.23.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-slf4j2-impl : 2.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.logging.log4j : log4j-slf4j2-impl : 2.23.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-artifact : 3.8.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-builder-support : 3.9.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-model-builder : 3.9.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-resolver-provider : 3.9.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-settings : 3.9.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven : maven-settings-builder : 3.9.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-api : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-connector-basic : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-impl : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-named-locks : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-spi : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-supplier : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-transport-file : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-transport-http : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-transport-wagon : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.resolver : maven-resolver-util : 1.9.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.wagon : wagon-http : 3.5.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.wagon : wagon-http-shared : 3.5.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.maven.wagon : wagon-provider-api : 3.5.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.neethi : neethi : 3.2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.poi : poi : 5.2.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.poi : poi-ooxml : 5.2.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.poi : poi-ooxml-lite : 5.2.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.santuario : xmlsec : 2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.velocity : velocity-engine-core : 2.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.ws.xmlschema : xmlschema-core : 2.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-bindings : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-policy : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-ws-security-common : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-ws-security-dom : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-ws-security-policy-stax : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.wss4j : wss4j-ws-security-stax : 2.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.xmlbeans : xmlbeans : 3.1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.apache.xmlbeans : xmlbeans : 5.1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.asynchttpclient : async-http-client : 2.12.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.asynchttpclient : async-http-client-netty-utils : 2.12.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-cipher : 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-component-annotations : 1.5.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-component-annotations : 2.2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-interpolation : 1.27</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-sec-dispatcher : 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-utils : 3.3.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-utils : 4.0.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.plexus : plexus-xml : 3.0.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.cryptacular : cryptacular : 1.2.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-client : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-http : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-io : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-security : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-server : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-servlet : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-util : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.jetty : jetty-util-ajax : 9.4.53.v20231009</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.ehcache : ehcache : 3.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.fusesource.jansi : jansi : 1.18</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.containers : jersey-container-servlet : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.containers : jersey-container-servlet-core : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.core : jersey-client : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.core : jersey-common : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.core : jersey-server : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.ext : jersey-entity-filtering : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.inject : jersey-hk2 : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.media : jersey-media-json-jackson : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jersey.media : jersey-media-multipart : 2.39.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jasypt : jasypt : 1.9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jasypt : jasypt : 1.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains : annotations : 13.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains : annotations : 24.1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib : 1.6.20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib : 1.9.25</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib-common : 1.6.20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib-jdk7 : 1.6.20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib-jdk7 : 1.9.25</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib-jdk8 : 1.6.20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jetbrains.kotlin : kotlin-stdlib-jdk8 : 1.9.25</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jheaps : jheaps : 0.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.mapdb : mapdb : 1.0.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.objenesis : objenesis : 3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-core : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-profile-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-saml-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-saml-impl : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-security-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-security-impl : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-soap-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xacml-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xacml-impl : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xacml-saml-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xacml-saml-impl : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xmlsec-api : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.opensaml : opensaml-xmlsec-impl : 3.4.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.parboiled : parboiled_2.12 : 2.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.quartz-scheduler : quartz : 2.3.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.raml : raml-parser-2 : 1.0.44-15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.raml : yagi : 1.0.44-15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.reflections : reflections : 0.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.scala-lang : scala-library : 2.12.15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.scala-lang.modules : scala-parser-combinators_2.12 : 2.1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : jcl-over-slf4j : 2.0.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : jcl-over-slf4j : 2.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-aop : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-beans : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-context : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-context-support : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-core : 5.3.33</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-core : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-expression : 5.3.39</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.springframework : spring-jcl : 5.3.33</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.togglz : togglz-core : 3.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.vibur : vibur-object-pool : 25.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.xmlresolver : xmlresolver : 5.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.xmlresolver : xmlresolver : jar : data : 5.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.yaml : snakeyaml : 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.yaml : snakeyaml : 2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apache-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">xml-apis : xml-apis : 1.4.01</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bouncycastle-license</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle : bcprov-jdk18on : 1.76</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">net.java.dev.stax-utils : stax-utils : 20080702</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-2-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.codehaus.woodstox : stax2-api : 4.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.esotericsoftware : kryo : 5.5.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.esotericsoftware : kryo-shaded : 4.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.esotericsoftware : minlog : 1.3.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.esotericsoftware : reflectasm : 1.11.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.virtuald : curvesapi : 1.08</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.protobuf : protobuf-java : 3.21.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.re2j : re2j : 1.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.google.re2j : re2j : 1.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.antlr : antlr-runtime : 3.5.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jline : jline : 3.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BSD-3-Clause</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.ow2.asm : asm : 9.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CC0-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.reactivestreams : reactive-streams : 1.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDDL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">javax.servlet : javax.servlet-api : 3.1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDDL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">javax.ws.rs : javax.ws.rs-api : 2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDDL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.grizzly : grizzly-framework : 2.3.34</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDDL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.grizzly : grizzly-http : 2.3.34</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CDDL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.grizzly : grizzly-websockets : 2.3.34</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DOM4j-License</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.dom4j : dom4j : 2.1.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.activation : jakarta.activation : 1.2.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.activation : jakarta.activation : 1.2.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.istack : istack-commons-runtime : 3.0.12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.mail : jakarta.mail : 1.6.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.mail : jakarta.mail : 1.6.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.xml.bind : jaxb-impl : 2.3.8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.sun.xml.messaging.saaj : saaj-impl : 1.5.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.jws : jakarta.jws-api : 1.1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.xml.bind : jakarta.xml.bind-api : 2.3.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.xml.soap : jakarta.xml.soap-api : 1.4.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.xml.ws : jakarta.xml.ws-api : 2.3.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jaxb : jaxb-runtime : 2.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.jaxb : txw2 : 2.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jvnet.mimepull : mimepull : 1.9.15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jvnet.staxex : stax-ex : 1.8.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.mchange : c3p0 : 0.10.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.mchange : mchange-commons-java : 0.3.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">junit : junit : 4.13.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.sisu : org.eclipse.sisu.inject : 0.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.eclipse.sisu : org.eclipse.sisu.plexus : 0.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.annotation : jakarta.annotation-api : 1.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.jms : jakarta.jms-api : 2.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.resource : jakarta.resource-api : 1.7.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.servlet : jakarta.servlet-api : 4.0.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.transaction : jakarta.transaction-api : 1.3.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">jakarta.ws.rs : jakarta.ws.rs-api : 2.1.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish : jakarta.json : 1.1.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2 : hk2-api : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2 : hk2-locator : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2 : hk2-utils : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2 : osgi-resource-locator : 1.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2.external : aopalliance-repackaged : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.glassfish.hk2.external : jakarta.inject : 2.6.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jgrapht : jgrapht-core : 1.3.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ICU または Unicode</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.ibm.icu : icu4j : 71.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LGPL-2.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.github.spotbugs : spotbugs-annotations : 4.7.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">LGPL-3.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">eu.agno3.jcifs : jcifs-ng : 2.1.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.vdurmont : semver4j : 3.1.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">handlebars 4.7.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">me.tongfei : progressbar : 0.9.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">me.tongfei : progressbar : 0.9.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle : bcprov-jdk15to18 : 1.74</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.bouncycastle : bcutil-jdk15to18 : 1.74</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.checkerframework : checker-qual : 3.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.checkerframework : checker-qual : 3.33.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.checkerframework : checker-qual : 3.46.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.js : js : 22.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.js js 1.0.0-rc15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.jsoup : jsoup : 1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : jul-to-slf4j : 2.0.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : jul-to-slf4j : 2.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : slf4j-api : 1.7.30</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.slf4j : slf4j-api : 2.0.14</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MIT-0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.reactivestreams : reactive-streams : 1.0.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MPL-1.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">com.googlecode.juniversalchardet : juniversalchardet : 1.0.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">net.sf.saxon : saxon-he : 12.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MPL-2.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.mozilla : rhino : 1.7.15</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public Domain</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.json : json : 20231013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Public Domain</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.json : json : 20240303</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UPL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.js : js-scriptengine : 22.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UPL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.regex : regex : 22.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UPL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.sdk : graal-sdk : 22.3.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UPL-1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">org.graalvm.truffle : truffle-api : 22.3.5</p></td>
</tr>
</tbody>
</table>

## [](#ライセンス情報)ライセンス情報

各ライセンス種別に関する情報は次の場所にあります。

- `http://aopalliance.sourceforge.net/`​ (AOP)
- `https://opensource.org/licenses/APACHE-2.0`​ (Apache-2.0)
- `https://en.wikipedia.org/wiki/BSD_licenses`​ (BSD)
- `https://opensource.org/licenses/BSD-2-Clause`​ (BSD-2-Clause)
- `https://opensource.org/licenses/BSD-3-Clause`​ (BSD-3-Clause)
- `https://spdx.org/licenses/CDDL-1.1.html`​ (CDDL-1.1)
- `https://opensource.org/licenses/CPAL-1.0`​ (CPAL-1.0)
- `https://opensource.org/licenses/CPL-1.0`​ (CPL-1.0)
- `https://opensource.org/licenses/EPL-2.0`​ (EPL-2.0)
- `http://source.icu-project.org/repos/icu/icu/trunk/LICENSE`​ (ICU)
- `https://github.com/stleary/JSON-java/blob/master/LICENSE`​ (JSON)
- `https://opensource.org/licenses/LGPL-2.1`​ (LGPL-2.1)
- `https://opensource.org/licenses/MIT`​ (MIT)
- `https://opensource.org/licenses/MPL-1.1`​ (MPL-1.1)
- `https://opensource.org/licenses/MPL-2.0`​ (MPL-2.0)