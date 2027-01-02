---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3306f38ff75d920b161101605bbda6cc6c2fe0b76e788f40c17ea274662dc360
title: Einstein AI Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/einstein-ai-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/einstein-ai-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1c747a894819a2ddd2ecd08708bd80b88b1ad82fb12d6abe89e7c0a947be4a5
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Einstein AI Connector Release Notes

Einstein AI Connector enables developers to connect their MuleSoft applications to Large Language Models (LLMs) via the Salesforce Einstein Trust Layer.

Guide: [Einstein AI Connector User Guide](https://docs.mulesoft.com/einstein-ai-connector/latest/)

## [](#2-0-1)2.0.1

**November 4, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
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
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>junrar</code> library is upgraded to version 8.1.2.</p>
</li>
<li>
<p>The <code>org.ow2.asm:asm</code> library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24286530, W-24554317, W-24602319, W-24728105</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-0)2.0.0

**September 24, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- Document parsing now uses Apache Tika 4.0.0, instead of Apache Tika 2.9.4. Text extraction for some document types can differ from Einstein AI Connector 1.2.
- **File Type** and **Option Type** are now enumerations on [**Embedding Adhoc File Query**](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference#EmbeddingAdhocFileQuery), [**Embedding Generate From File**](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference#EmbeddingGenerateFromFile), and [**RAG Adhoc Load Document**](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference#RagAdhocLoadDocument). The values are unchanged: `PDF`, `TEXT`, and `CSV` for **File Type**, and `FULL` and `PARAGRAPH` for **Option Type**.

For more information about how to upgrade, see [Upgrading and Migrating Einstein AI Connector to 2.x](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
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
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>tika-core</code> and <code>tika-parsers-standard-package</code> libraries are upgraded to version 4.0.0.</p>
</li>
<li>
<p>The <code>org.bouncycastle</code> library is upgraded to version 1.86.</p>
</li>
<li>
<p>The <code>log4j</code> dependency is excluded.</p>
</li>
<li>
<p>The <code>junrar</code> library is upgraded to version 8.1.1.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>jsoup</code> library is upgraded to version 1.23.2.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24255829</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-1)1.2.1

**August 21, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.9 and later</p></td>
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
<p>The <strong>Messages</strong> field in the <strong>Chat generate from messages</strong> operation now supports DataSense, which provides schema support.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18939404</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Einstein AI Connector now correctly parses scientific and large decimal numbers for toxicity responses.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19027006</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jacoco</code> library is upgraded to version 0.8.13.</p>
</li>
<li>
<p>The <code>org.apache.tika</code> library is upgraded to version 2.9.4.</p>
</li>
<li>
<p>The <code>munit.extensions.maven.plugin.version</code> library is upgraded to version 1.5.0.</p>
</li>
<li>
<p>The <code>munit.version</code> library is upgraded to version 3.4.0.</p>
</li>
<li>
<p>The <code>maven.surefire.version</code> library is upgraded to version 3.5.3.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.20.0.</p>
</li>
<li>
<p>The <code>org.junit.jupiter</code> library is upgraded to version 5.13.4.</p>
</li>
<li>
<p>The <code>mockito-core</code> library is upgraded to version 4.11.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19290719</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-0)1.2.0

**May 2, 2025**

### What’s New

- Transport Layer Security (TLS) configuration support is added.
- You can now configure an HTTP proxy for this connector.
- The **Read Timeout** and **Read Timeout Unit** parameters are supported at both the configuration and operation levels.

For more information, see [Einstein AI Connector Reference](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.9 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#1-1-1)1.1.1

**March 19, 2025**

### What’s New

- Enhanced the connection validation step to verify that the appropriate Salesforce setup is complete.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.9 and later</p></td>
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
<p>New <code>annotations</code> fields coming from the Einstein Trust Layer in the response output of operations are now processed correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-1-0)1.1.0

**March 10, 2025**

### What’s New

- Removed the **Chat Answer Prompt With Memory** operation to better align with Anypoint Platform best practices.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.9 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**February 20, 2025**

### What’s New

- The open-source connector is now certified by MuleSoft and enhanced to adhere to development and security best practices.
- You can now use Einstein AI Connector with Anypoint Code Builder and Java 17.
- You can discover and import the connector from Anypoint Exchange directly into your IDE.

For more information, see the [Einstein AI Connector User Guide](https://docs.mulesoft.com/einstein-ai-connector/latest/).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.9 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Einstein AI Connector User Guide](https://docs.mulesoft.com/einstein-ai-connector/latest/)
- [Einstein AI Connector Reference](https://docs.mulesoft.com/einstein-ai-connector/latest/einstein-ai-connector-reference)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)