---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 983bc3663c8c03f9f1a9b1e19c54a5571080681a4ffb2771e9625e631d479370
title: MuleSoft AI Chain Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/mulesoft-ai-chain-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/mulesoft-ai-chain-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6335431cc16932a84cf4f1b19eda257334f2dbcf92b9036f7cd076493289e289
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MuleSoft AI Chain Connector Release Notes

MuleSoft AI Chain Connector enables developers to design, develop, and manage AI agents from within Anypoint Platform. It provides the tools and support needed to integrate Large Language Models (LLMs), vector stores, and other advanced AI services into MuleSoft applications.

Guide: [MuleSoft AI Chain Connector User Guide](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/)

## [](#2-0-0)2.0.0

**September 24, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- Java classes moved from `org.mule.extension.mulechain` to `com.mulesoft.connectors.mulechain`. Update custom Java code that imports the previous package.
- `com.mulesoft.connectors.mulechain.internal.config.LangchainLLMConfiguration.getModel()` now returns `dev.langchain4j.model.chat.ChatModel`. In version 1.x, `org.mule.extension.mulechain.internal.config.LangchainLLMConfiguration.getModel()` returned `dev.langchain4j.model.chat.ChatLanguageModel`.
- You can use tools with Ollama chat models. The embedded LangChain4j engine is upgraded from 0.34.0 to 1.20.0. For more information, see [Tools Use AI Service](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-reference#ToolsUseAiService).
- File paths that contain a `..` segment are rejected. A **Configuration Json** [File Path](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-reference#Config) that contains `..` is not loaded. The [Image Read Scanned Documents](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-reference#ImageReadScannedDocuments) **File Path** fails with `MS-AICHAIN:FILE_HANDLING_FAILURE`.

For more information about how to upgrade, see [Upgrading and Migrating MuleSoft AI Chain Connector to 2.x](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector excludes <code>log4j-api</code> from the Apache Tika document parser and from <code>mule-metadata-model-xml</code>. Logging uses the SLF4J API.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24221152</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>bcprov-jdk18on</code>, <code>bcpkix-jdk18on</code>, <code>bcutil-jdk18on</code>, and <code>bcjmail-jdk18on</code> libraries are upgraded to version 1.86.</p>
</li>
<li>
<p>The <code>netty-codec</code>, <code>netty-codec-http</code>, <code>netty-codec-http2</code>, and <code>netty-codec-http3</code> libraries are upgraded to version 4.2.18.Final.</p>
</li>
<li>
<p>The <code>opennlp-tools</code> library is upgraded to version 2.5.12.</p>
</li>
<li>
<p>The Jsoup library is upgraded to version 1.23.2.</p>
</li>
<li>
<p>The <code>jackson-databind</code> and <code>jackson-core</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The Reactor Netty HTTP library is upgraded to version 1.3.7.</p>
</li>
<li>
<p>The Reactor Core library is upgraded to version 3.8.7.</p>
</li>
<li>
<p>The DJL API library is upgraded to version 0.38.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23743561, W-24123994, W-3300013</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Google Guava library is upgraded to version 33.7.1-jre.</p>
</li>
<li>
<p>The Apache Mime4j Core library is upgraded to version 0.8.15.</p>
</li>
<li>
<p>The SLF4J API is upgraded to version 2.0.19.</p>
</li>
<li>
<p>The Junrar library is upgraded to version 8.1.1.</p>
</li>
<li>
<p>The Kotlin <code>kotlin-stdlib</code> library is upgraded to version 2.4.20.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-1)1.0.1

**August 17, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Netty libraries are upgraded to version 4.2.17.Final.</p>
</li>
<li>
<p>The Reactor Netty HTTP library is upgraded to version 1.3.6, and the Reactor Core library to version 3.7.19.</p>
</li>
<li>
<p>The Jackson Databind and Jackson Core libraries are upgraded to version 2.22.1.</p>
</li>
<li>
<p>The Bouncy Castle libraries are upgraded to version 1.85 (<code>bcprov-jdk18on</code> to version 1.85.2).</p>
</li>
<li>
<p>The Apache POI libraries are upgraded to version 5.5.1.</p>
</li>
<li>
<p>The Google Gson library is upgraded to version 2.14.0.</p>
</li>
<li>
<p>The Apache Commons IO library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The Apache Commons Lang library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The Metadata Extractor library is upgraded to version 2.21.0.</p>
</li>
<li>
<p>The DJL API library is upgraded to version 0.36.0.</p>
</li>
<li>
<p>The Junrar library is upgraded to version 8.1.0.</p>
</li>
<li>
<p>The DD Plist library is upgraded to version 1.30.</p>
</li>
<li>
<p>The Apache Mime4j Core library is upgraded to version 0.8.14.</p>
</li>
<li>
<p>The Google Guava library is upgraded to version 33.6.0-jre.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23829549</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**November 13, 2024**

### What’s New

- The open-source connector is now certified by MuleSoft and enhanced to adhere to development and security best practices.
- You can now use MuleSoft AI Chain Connector with Anypoint Code Builder and Java 17.
- You can discover and import the connector from Anypoint Exchange directly into your IDE.

For more information, see the [MuleSoft AI Chain Connector User Guide](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [MuleSoft AI Chain Connector User Guide](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/)
- [MuleSoft AI Chain Connector Reference](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/mulesoft-ai-chain-connector-reference)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)