---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 98455b7875c6b47ceaf2ed95985ef27403b4ff11fa65cd7f6cdef2c6c9830090
title: NetSuite Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/netsuite-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/netsuite-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3a01c9acbabcd9943f2064d130d17c4cc7f4ce6d64e88f6880f399701bf0e1f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# NetSuite Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for NetSuite synchronizes data and automates business processes between NetSuite and third-party applications, either on-premises or in the cloud.

Guide: [NetSuite Connector Guide](https://docs.mulesoft.com/netsuite-connector/latest/)  
Reference: [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference)

## [](#13-0-0)13.0.0

**November 11, 2026**

### What’s New

- Spring is no longer packaged in `mule-soap-engine`. The engine uses a Spring bus only when Spring is already visible to the application. Otherwise it uses the non-Spring CXF bus, which does not read a classpath `cxf.xml` file. NetSuite Connector does not call Spring or CXF. **Token-Based Authentication** and the connector HTTP client are unchanged.
- If your application uses a custom `cxf.xml` file, re-test it after you upgrade. See [Custom cxf.xml settings aren’t applied](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-troubleshooting#cxf-xml-not-applied).

For more information about how to upgrade, see [Upgrading and Migrating NetSuite Connector to 13.x](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-connector-upgrade-migrate).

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The Apache CXF library is upgraded to 4.2.4.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>jackson-databind</code> and <code>jackson-dataformat-xml</code> libraries are upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.15.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24779276, W-24624675, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#12-0-4)12.0.4

**November 5, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>Setting <strong>Send runServerSuiteScript tag in Preferences header</strong> to <code>false</code> no longer includes <code>runServerSuiteScriptAndTriggerWorkflows</code> in the request. NetSuite uses the company Web Services preference, and the request no longer fails with an <code>INSUFFICIENT_PERMISSION</code> error when the role can’t control SuiteScript and workflow triggers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24622149</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The distrusted AAA Certificate Services root certificate related to the eMudhra security issue is removed from the connector test truststore.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24635298</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson</code> libraries are upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>asm</code> library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.14.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#12-0-3)12.0.3

**October 15, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>jackson-databind</code> and <code>jackson-dataformat-xml</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>groovy</code>, <code>groovy-xml</code>, and <code>groovy-json</code> libraries are upgraded to version 3.0.25.</p>
</li>
<li>
<p>The <code>cxf-core</code>, <code>cxf-rt-wsdl</code>, <code>cxf-rt-ws-rm</code>, <code>cxf-rt-ws-security</code>, <code>cxf-rt-frontend-simple</code>, <code>cxf-rt-frontend-jaxws</code>, and <code>cxf-rt-transports-http</code> libraries are upgraded to version 4.1.9.</p>
</li>
<li>
<p>The <code>bcprov-jdk18on</code>, <code>bcpkix-jdk18on</code>, and <code>bcutil-jdk18on</code> libraries are upgraded to version 1.85.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24262985, W-24406484, W-24442565</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>spring-core</code> and <code>spring-expression</code> 6.2.19 are no longer on the connector classpath. If your application uses those Spring classes from the connector, add Spring as an application dependency.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24442565</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#12-0-2)12.0.2

**September 21, 2026**

### What’s New

- This release includes general security fixes.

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>cxf-core</code> library is upgraded to version 4.1.8.</p>
</li>
<li>
<p>The <code>cxf-rt-wsdl</code> library is upgraded to version 4.1.8.</p>
</li>
<li>
<p>The <code>httpclient5</code> library is upgraded to version 5.6.4.</p>
</li>
<li>
<p>The <code>httpcore5</code> library is upgraded to version 5.4.3.</p>
</li>
<li>
<p>The <code>httpcore5-h2</code> library is upgraded to version 5.4.3.</p>
</li>
<li>
<p>The <code>spring-core</code> library is upgraded to version 6.2.19.</p>
</li>
<li>
<p>The <code>spring-expression</code> library is upgraded to version 6.2.19.</p>
</li>
<li>
<p>The <code>jaxb-api</code> library is upgraded to version 2.3.1.</p>
</li>
<li>
<p>The <code>groovy</code> library is upgraded to version 2.5.23.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24137088</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#12-0-1)12.0.1

**August 31, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime, use the connector version released immediately after this one.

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>cxf-core</code> library is upgraded to version 4.1.7.</p>
</li>
<li>
<p>The <code>kotlin-stdlib</code> library is upgraded to version 2.3.0.</p>
</li>
<li>
<p>The <code>jakarta.annotation-api</code> library is upgraded to version 2.1.1.</p>
</li>
<li>
<p>The <code>log4j-core</code>, <code>log4j-api</code>, <code>log4j-1.2-api, and `log4j-slf4j-impl</code> libraries are upgraded to version 2.25.5.</p>
</li>
<li>
<p>The <code>jetty-http</code>,<code>jetty-io</code>, <code>jetty-security</code>, <code>jetty-ee10-webapp</code>, and <code>jetty-ee10-servlet</code> libraries are upgraded to version 12.1.12.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.15.0.</p>
</li>
<li>
<p>The <code>jackson-databind</code> library is upgraded to version 2.21.6.</p>
</li>
<li>
<p>The <code>jackson-dataformat-xml</code> library is upgraded to version 2.22.2.</p>
</li>
<li>
<p>The <code>httpclient</code> library is upgraded to version 4.5.14.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23441885</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#12-0-0)12.0.0

**May 12, 2026**

### What’s New

- This connector is now compatible with Java 17 only.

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>springframework</code> library is upgraded to version 6.2.</p>
</li>
<li>
<p>The <code>jakarta.activation-api</code> library is upgraded to version 2.1.4.</p>
</li>
<li>
<p>The <code>wiremock.server.dependency</code> library is upgraded to version 3.0.1.</p>
</li>
<li>
<p>The PowerMock library is replaced by Mockito version 5.2.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library is added at version 2.16.1.</p>
</li>
<li>
<p>The <code>cxf-core</code> library  is upgraded to 3.6.8.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p>
</li>
<li>
<p>The <code>log4j</code> library is upgraded to version 2.25.4.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21872201</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector no longer supports the <strong>Omit the internal Id in the name of the custom field</strong> field because its functionality is now the default behavior of the connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21739489, W-22024490</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#11-11-2)11.11.2

**March 19, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>cxf-core</code> library is upgraded to version 3.5.11.</p>
</li>
<li>
<p>The <code>jackson-databind</code> library is upgraded to version 2.21.1.</p>
</li>
<li>
<p>The <code>jackson-dataformat-xml</code> library is upgraded to version 2.21.1.</p>
</li>
<li>
<p>The <code>spring.version</code> library is upgraded to version 5.3.39-spring-framework-5.3.49.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21522009</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#11-11-1)11.11.1

**December 20, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The connector now correctly resolves metadata and no longer throws the <code>java.lang.reflect.InaccessibleObjectException</code> error when using Anypoint Studio 7.21 with Java 17.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19704550</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#11-11-0)11.11.0

**November 20, 2025**

### What’s New

- The WSDL library is upgraded to version 2025\_2.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1, 2025.2</p></td>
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
<p>The <code>commons-lang3</code> library is upgraded to version 3.18.0.</p>
</li>
<li>
<p>The <code>springframework.version</code> library is upgraded to version 5.3.39-spring-framework-5.3.45.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20107375</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#11-10-1)11.10.1

**June 3, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The dependencies of the remaining runtime provided SOAP modules are removed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18605074</p></td>
</tr>
</tbody>
</table>

## [](#11-10-0)11.10.0

**March 4, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Get Deleted</strong> operation now works for a deleted record count greater than 1000.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17141016</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>On Deleted Object</strong> source now supports page size.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17471322</p></td>
</tr>
</tbody>
</table>

## [](#11-9-4)11.9.4

**August 26, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The custom field list for the ESTIMATE object is now populated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16469704</p></td>
</tr>
</tbody>
</table>

## [](#11-9-3)11.9.3

**July 19, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Add</strong> operation no longer throws the <code>java.io.IOException: Resetting to invalid mark</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16208142</p></td>
</tr>
</tbody>
</table>

## [](#11-9-2)11.9.2

**July 1, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Connection Timeout</strong> field now correctly uses its specified value.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16099635</p></td>
</tr>
</tbody>
</table>

## [](#11-9-1)11.9.1

**June 13, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The custom field list for input metadata is now populated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15880323</p></td>
</tr>
</tbody>
</table>

## [](#11-9-0)11.9.0

**April 29, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

## [](#11-8-1)11.8.1

**January 31, 2024**

### What’s New

- This connector is now compatible with Java 17.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

## [](#11-8-0)11.8.0

**October 6, 2023**

### What’s New

- The WSDL library is upgraded to version 2023\_1.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1, 2023.1</p></td>
</tr>
</tbody>
</table>

## [](#11-7-18)11.7.18

**August 17, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13896697</p></td>
</tr>
</tbody>
</table>

## [](#11-7-17)11.7.17

**July 12, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall performance is improved and custom fields support is extended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13672602</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connection is now properly kept alive when request execution takes a long time.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13738929</p></td>
</tr>
</tbody>
</table>

## [](#11-7-16)11.7.16

**June 8, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13552619</p></td>
</tr>
</tbody>
</table>

## [](#11-7-15)11.7.15

**June 1, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13484699</p></td>
</tr>
</tbody>
</table>

## [](#11-7-14)11.7.14

**May 30, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13222742, W-13304252, W-13481333</p></td>
</tr>
</tbody>
</table>

## [](#11-7-13)11.7.13

**May 4, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now retrieves the metadata for custom fields for the <code>SALES_ORDER</code> record type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13096977</p></td>
</tr>
</tbody>
</table>

## [](#11-7-12)11.7.12

**April 24, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13001785</p></td>
</tr>
</tbody>
</table>

## [](#11-7-11)11.7.11

**March 30, 2023**

### What’s New

- The mule-soap-engine library is upgraded to version 1.8.0 to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The mule-soap-engine library is upgraded to version 1.8.0 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12631710</p></td>
</tr>
</tbody>
</table>

## [](#11-7-10)11.7.10

**March 23, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The metadata for the <code>FILE</code> object in the <strong>Add</strong> operation now works as intended.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12243962</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Type</strong> dropdown in the <strong>Get all</strong> operation no longer causes a <code>NETSUITE_SOAP_FAULT</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12572300</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector no longer fails to parse the <code>com.sun.xml.internal.stream.events.EndElementEvent</code> error response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12573323</p></td>
</tr>
</tbody>
</table>

## [](#11-7-9)11.7.9

**January 26, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Metadata load logging is now enhanced.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12412287, W-12244102</p></td>
</tr>
</tbody>
</table>

## [](#11-7-8)11.7.8

**January 20, 2023**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The overall stability and performance of the connector are improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12135181, W-12135186, W-12244824</p></td>
</tr>
</tbody>
</table>

## [](#11-7-7)11.7.7

**December 16, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>On New Record</strong> and <strong>On Modified Record</strong> sources no longer throw a <code>NullPointerException</code> when retrieving transaction objects.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12106243</p></td>
</tr>
</tbody>
</table>

## [](#11-7-6)11.7.6

**November 16, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mapping now works properly when the same custom list field is between multiple items in one record.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12041041</p></td>
</tr>
</tbody>
</table>

## [](#11-7-5)11.7.5

**November 3, 2022**

### What’s New

- The com.fasterxml.jackson.core library is upgraded to version 2.13.4.2.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The com.fasterxml.jackson.core library is upgraded to version 2.13.4.2 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11963381</p></td>
</tr>
</tbody>
</table>

## [](#11-7-4)11.7.4

**October 25, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-databind</code> package is upgraded to version <code>2.13.4</code> to fix reported security vulnerabilites.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11939647</p></td>
</tr>
</tbody>
</table>

## [](#11-7-3)11.7.3

**October 20, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>apache commons-text</code> package is upgraded from version <code>1.9</code> to <code>1.10.0</code> and the <code>jackson-databind</code> is upgraded from version <code>2.12.6.1</code> to <code>2.12.7.1</code> to fix reported security vulnerabilites.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11932287</p></td>
</tr>
</tbody>
</table>

## [](#11-7-2)11.7.2

**October 12, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11515696</p></td>
</tr>
</tbody>
</table>

## [](#11-7-1)11.7.1

**September 9, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mapping a large amount of custom fields of a response from NetSuite no longer causes performance degradation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11680893</p></td>
</tr>
</tbody>
</table>

## [](#11-7-0)11.7.0

**August 4, 2022**

### What’s New

- You can now control the **Run server SuiteScript and trigger workflows** field on a request level. To access this field, go to the **Preferences** section on the **Advanced** tab when configuring a connection.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connections that use lower case values in the <strong>Account ID</strong> field no longer fail.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11385704</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ability to control the <strong>Run server SuiteSript and trigger workflows</strong> field on a request level is now restored.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11416782</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Logging is now improved when parsing a SOAP failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11424966</p></td>
</tr>
</tbody>
</table>

## [](#11-6-0)11.6.0

**July 27, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### What’s New

- NetSuite Connector now supports exponential retries which prevent concurrency limit errors. To enable this feature, go to NetSuite Config > General tab > Advanced tab and select **Edit inline** inside the **Concurrency Management Strategy** combo box to set values for **Max Retries** and **Max Waiting Time Between Retries**. For more information, refer to [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference#RandomizedExponentialBackoff.adoc).
- NetSuite Connector now supports concurrency management, which introduces the following new fields. For more information, refer to [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference#Config_TokenBasedAuthentication.adoc).
    
    - **Concurrency Management Strategy**
    - **Show warnings as errors**
    - **Disable mandatory custom field validation**
    - **Disable system notes for custom fields**
    - **Ignore read-only fields**
    - **Run server SuiteScript and trigger workflows**

## [](#11-5-13)11.5.13

**July 25, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11302334</p></td>
</tr>
</tbody>
</table>

## [](#11-5-12)11.5.12

**May 27, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the spring-beans package from <code>org.springframework:spring-beans:5.3.19</code> to <code>org.springframework:spring-beans:5.3.20</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11195298</p></td>
</tr>
</tbody>
</table>

## [](#11-5-11)11.5.11

**May 25, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11090343</p></td>
</tr>
</tbody>
</table>

## [](#11-5-10)11.5.10

**May 19, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the spring-context package from <code>org.springframework:spring-context:5.3.3</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11102933</p></td>
</tr>
</tbody>
</table>

## [](#11-5-9)11.5.9

**May 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10807846, W-10807856, W-10995359</p></td>
</tr>
</tbody>
</table>

## [](#11-5-8)11.5.8

**April 4, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed vulnerabilities found in the <code>jackson-databind</code>, <code>spring-expression</code>, <code>spring-beans</code>, and <code>soap-model-code</code> dependencies.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10927725, W-10920507, W-10920506, W-10920486</p></td>
</tr>
</tbody>
</table>

## [](#11-5-7)11.5.7

**March 28, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10663982, W-10574265, W-10574268</p></td>
</tr>
</tbody>
</table>

## [](#11-5-6)11.5.6

**March 22, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The saved search results did not return all the records when <strong>Page size</strong> was specified in the <strong>Search preferences</strong> tab.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10839437</p></td>
</tr>
</tbody>
</table>

## [](#11-5-5)11.5.5

**February 21, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10662701</p></td>
</tr>
</tbody>
</table>

## [](#11-5-4)11.5.4

**February 6, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-933</p></td>
</tr>
</tbody>
</table>

## [](#11-5-3)11.5.3

**February 2, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-898, COCN-891</p></td>
</tr>
</tbody>
</table>

## [](#11-5-2)11.5.2

**January 5, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-875</p></td>
</tr>
</tbody>
</table>

## [](#11-5-1)11.5.1

**December 1, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23496, SE-23128, SE-23068, SE-22936, SE-22758, COCN-703, COCN-735, SE-22726</p></td>
</tr>
</tbody>
</table>

## [](#11-5-0)11.5.0

**October 26, 2021**

### What’s New

- Added the **Wsdl version** parameter, which enables you to choose which version of WSDL the connector uses.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2, 2021.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

## [](#11-4-1)11.4.1

**October 7, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed data transformation for the sources.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-665</p></td>
</tr>
</tbody>
</table>

## [](#11-4-0)11.4.0

**October 6, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Added the <strong>Omit the internal Id in the name of the custom field</strong> parameter, which removes the obligatory use of an internal ID field in custom fields.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22816</p></td>
</tr>
</tbody>
</table>

## [](#11-3-2)11.3.2

**September 24, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-21514</p></td>
</tr>
</tbody>
</table>

## [](#11-3-1)11.3.1

**August 27, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Optimized the connector to improve its overall stability and performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MCOM-482</p></td>
</tr>
</tbody>
</table>

## [](#11-3-0)11.3.0

**August 17, 2021**

### What’s New

- Added support for custom fields and custom records with metadata.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Displaying and calling a custom field no longer results in an error if you are not using custom field types.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-7884</p></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The custom field type is missing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users must modify the reference to include the custom field type, for example, you must use <code>StringCustomFieldRef__custcol_sf_line_item</code> instead of <code>__custcol_sf_line_item</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CONN-7884</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#11-2-6)11.2.6

**July 15, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-53)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#11-2-5)11.2.5

**June 30, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-54)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#11-2-4)11.2.4

**June 24, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-55)Fixed Issues

- Optimized the connector to improve stability.

## [](#11-2-3)11.2.3

**June 7, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using. If you are using this connector in a batch job in the on-premises environment, you must back up and remove the old batch cache folder <code>&lt;MULE_HOME&gt;/.mule/&lt;app&gt;/</code>.</td></tr></tbody></table>

### [](#fixed-issues-56)Fixed Issues

- Could not deserialize the object when using NetSuite in a batch scope. (SE-21004)

## [](#11-2-2)11.2.2

**June 1, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-57)Fixed Issues

- Optimized the connector to improve its overall stability and performance.

## [](#11-2-1)11.2.1

**May 27, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-58)Fixed Issues

- Fixed the HTTP header case to match the format of the new changes in the NetSuite API.

## [](#11-2-0)11.2.0

**May 14, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#new-features)New Features

- Improved the metadata resolution for the **Search** operation.
- Implemented metadata for `RefType` in the **Get**, **Get List**, **Delete**, and **Delete List** operations.

### [](#fixed-issues-59)Fixed issues

- Fixed the metadata keys to appear as lowercase in the **Get All** operation.
- Fixed the invalid metadata keys in the **Get All** operation.

## [](#11-1-0)11.1.0

**April 28, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features)Features

- Enabled metadata for the **Attach** and **Detach** operations.
- Improved the metadata resolution for the paginated operations (**Get deleted**, **Get select value**, and **Get posting transaction summary**).
- Fixed the metadata keys to appear as lowercase in the **Get** operation.
- Moved the **SOAP Port** parameter from the **Advanced** tab to the **General** tab in Connector configuration.
- Fixed the incorrect error message when the SOAP port is invalid.

### [](#fixed-issues-60)Fixed Issues

- The connector can now propagate error codes and messages to Mule. (SE-20239)

## [](#11-0-2)11.0.2

**April 14, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-61)Fixed Issues

- Improved error handling to return better information about the cause of the error returned by NetSuite. (CCONN-775)

## [](#11-0-1)11.0.1

**April 08, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-62)Fixed Issues

- Optimized the connector to improve its overall performance.

## [](#11-0-0)11.0.0

**March 16, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.2</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features-2)Features

- The input and output of all operations are now in XML.
- Implemented XML metadata for all operations.
- Changed operation names and fields.
- Improved the error types.
- Removed the request-based connection type.

For more information, see [Upgrade to NetSuite Connector 11.x](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-connector-upgrade-migrate).

### [](#fixed-issues-63)Fixed Issues

- Fixed timezone truncated when sent to NetSuite. (SE-18308)
- Fixed DW transformation fails while resolving NetSuite classes. (SE-19040)
- Fixed Record status is not being mapped on the response of Initialize List operation. (SE-17765)

## [](#10-0-10)10.0.10

**September 15, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-64)Fixed Issues

- Sudden disconnections occurred due to high concurrency. (SE-22214)

## [](#10-0-9)10.0.9

**June 24, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-65)Fixed Issues

- Fixed a `NoSuchMethod` exception in the REST operations caused by an old version of the Jackson dependency. (SE-21523)

## [](#10-0-8)10.0.8

**June 9, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-66)Fixed Issues

- The **Internal Id** parameter in the **Get Custom Record** operation is now optional. (CONN-6761)

## [](#10-0-7)10.0.7

**May 6, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-67)Fixed Issues

- The connector now sets the Signature Algorithm correctly. The Signature Algorithm also now includes two options with dashes instead of underscores (HMAC-SHA1 and HMAC-SHA256). (SE-20679)

## [](#10-0-6)10.0.6

**January 19, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-68)Fixed Issues

- Fixed security issues. (CONN-7301)

## [](#10-0-5)10.0.5

**December 23, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-69)Fixed Issues

- Fixed the issue that caused connections used an excessive amount of heap space. (SE-17302)
- Fixed the issue that caused Netsuite Connector to not parse the `shipStatus` enum in Mule 4. (SE-16268) .

## [](#10-0-4)10.0.4

**November 30, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-70)Fixed Issues

Fixed the issue in which signatures for RESTlet calls were not being created correctly when query parameters contained blank spaces. (SE-18374)

## [](#10-0-3)10.0.3

**November 27, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features-3)Features

Added a timezone parameter to the connector when specifying fields that are dates.

### [](#fixed-issues-71)Fixed Issues

Fixed an issue of parsing the date with the timezone (SE-18308)

## [](#10-0-2)10.0.2

**September 16, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features-4)Features

None.

### [](#fixed-issues-72)Fixed Issues

- Fixed security issues (CONN-6977)
- Date fields were not sent to NetSuite on the SOAP request (SE-17112)

## [](#10-0-1)10.0.1

**August 3, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features-5)Features

None.

### [](#fixed-issues-73)Fixed Issues

- Adding or updating custom records caused an exception to be thrown. (SE-16881)
- No metadata was provided for custom record types.

## [](#10-0-0)10.0.0

**July 15, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2020.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#features-6)Features

NetSuite Connector 10.0 includes the following new features:

- SuiteTalk 2020.1 is now supported, and support for SuiteTalk 2019.1 is deprecated.
- Two new operations were added:
    
    - **Get Account Governance Info**
    - **Get Integration Governance Info**

### [](#changed-features)Changed Features

NetSuite 10.0 includes the following changes:

- The Login and SSO authentication types were removed.  
    If your integration is based on these authentication types, you must migrate to a Request or Token-Based authentication type.
- Other nonfunctional changes were applied to the interface of the connector to make it more consistent with other Anypoint Connectors.  
    This means that some of the operation calls in your existing application might not initially work until some minor migration tasks are performed.
- Unknown errors are now thrown as `ANY` rather than `UNKNOWN`.  
    Consequently, error codes `DISPOSE_ERROR`, `MAPPING_ERROR`, `CANT_READ_FILE`, and `TRIGGER` are now considered `ERROR_FAULT` errors instead of `UNKNOWN`.

### [](#fixed-issues-74)Fixed Issues

- Some recently discovered vulnerabilities in underlying libraries were fixed.

## [](#9-3-5)9.3.5

**June 26, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-75)Fixed Issues

- The connector now sets the Signature Algorithm correctly. The Signature Algorithm also now includes the HMAC-SHA1 and HMAC-SHA256 options with dashes instead of underscores. (SE-21504)

## [](#9-3-4)9.3.4

**November 30, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-76)Fixed Issues

Fixed the issue in which signatures for RESTlet calls were not being created correctly when query parameters contained blank spaces. (SE-18374)

## [](#9-3-3)9.3.3

**November 24, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-77)Fixed Issues

Fixed the issue in which connections used an excessive amount of heap space. (SE-17302)

## [](#9-3-2)9.3.2

**September 17, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-78)Fixed Issues

Reported vulnerabilities are fixed (CONN-6978)

## [](#9-3-1)9.3.1

**August 11, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.</td></tr></tbody></table>

### [](#fixed-issues-79)Fixed Issues

- The issue that caused Netsuite Connector not to parse the `shipStatus` enum in Mule 4 is fixed. (SE-16268) .
- Reported vulnerabilities are fixed.

## [](#9-3-0)9.3.0

**June 22, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

- The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#features-7)Features

Improved the Netsuite metadata for operations as part of the fix for CONN-4945.

### [](#fixed-issues-80)Fixed Issues

Improved keys for the default record types. (CONN-4585)  
Connections now use the `Read timeout` field set by the user for the `Get Data Center URLs` operation.

## [](#9-2-9)9.2.9

**June 11, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

- The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-81)Fixed Issues

- Fixed a memory leak. (SE-15923)

## [](#9-2-8)9.2.8

**June 5, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

- The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-82)Fixed Issues

- An intermittent authentication failure occurred due to the nonce used when performing token-based authentication with concurrent requests. (SE-15887)

## [](#9-2-7)9.2.7

**May 18, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

- The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-83)Fixed Issues

- NetSuite Connector had missing values for RecordTypeEnum. (SE-15961)
- Users could not insert a CUSTOMER\_SUBSIDIARY\_RELATIONSHIP through NetSuite Connector. (SE-15997)
- An intermittent authentication failure occurred due to the nonce used when performing token-based authentication with concurrent requests. (SE-15887)
- There was a metadata issue when using the `Get custom record` operation. (CONN-5623)

To address SE-15961 and SE-15997, the following RecordTypeEnum values now work as designed:

- ADV\_INTER\_COMPANY\_JOURNAL\_ENTRY
- CUSTOMER\_SUBSIDIARY\_RELATIONSHIP
- HCM\_JOB
- INBOUND\_SHIPMENT
- MERCHANDISE\_HIERARCHY\_NODE
- PERIOD\_END\_JOURNAL

## [](#9-2-6)9.2.6

**April 02, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-84)Fixed Issues

- Fixed connector security issues. (CONN-5613)

## [](#9-2-5)9.2.5

**March 05, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-85)Fixed Issues

Added the body of the message error to the RESTlet response in order to provide more information. (SE-15055)

## [](#9-2-4)9.2.4

**December 23, 2019**

### [](#compatibility-58)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-86)Fixed Issues

Custom fields, list objects, and date attribute mappings were fixed in the input of record operations. The input metadata for list objects was also improved, to more accurately represent what the connector expects. (SE-14301, SE-14356)

## [](#9-2-3)9.2.3

**Deccember 11, 2019**

### [](#compatibility-59)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-87)Fixed Issues

Fixed the RESTlet operations doesn’t return payload as JSON issue. (SE-14159)

## [](#9-2-2)9.2.2

**Deccember 10, 2019**

### [](#compatibility-60)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#fixed-issues-88)Fixed Issues

Added the CUSTOM\_SEGMENT record type to fix the error in metadata generation. (SE-14215)

## [](#9-2-1)9.2.1

**November 25, 2019**

### [](#compatibility-61)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account can run on a version of NetSuite that differs from the version of the API you are using.

### [](#features-8)Features

Added the NOT\_SUPPORTED option for the @ClusterSuppport annotation. This option indicates that the source does not support cluster node and only runs on the primary node.

### [](#fixed-issues-89)Fixed Issues

Increased the default timeout values for `connectionTimeout` and `readTimeout`, which fixes a metadata generation error. (SE-13854)

## [](#9-2-0)9.2.0

**November 4, 2019**

### [](#compatibility-62)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#features-9)Features

- New **TLS configuration** field - Protocol to use for communication. Valid values are HTTP and HTTPS. Default value is HTTP. When using HTTPS, the HTTP communication is secured using TLS/SSL. If HTTPS is configured as the protocol, configure at least the keystore in the `tls:context` child element of the listener configuration.
- The TLS feature provides new attributes for `TLS`, `Trust Store`, `Key Store`, `Standard Revocation Check`, `Custom OCSP Responder`, and `CRL file`.
- The **Max In Memory Size** field name changed to **In Memory Objects**.
- **Page size** default value changed from `1` to `5`. Possible values now are 5 to 1000 for synchronous operations, and between 5 and 2000 for asynchronous operations.

### [](#fixed-issues-90)Fixed Issues

- The connector now uses the Mule HTTP client and SOAP service to make calls, instead of third-party libraries.
- Some operations presented incomplete metadata for some entities. This was fixed, and it now shows all attributes for the selected record types.

## [](#9-1-2)9.1.2

**September 10, 2019**

### [](#compatibility-63)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#features-10)Features

None

### [](#fixed-issues-91)Fixed Issues

The `ArrayIndexOutOfBoundException` exception was thrown randomly. (SE-12997)

## [](#9-1-1)9.1.1

**July 30, 2019**

### [](#compatibility-64)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#features-11)Features

None

### [](#fixed-issues-92)Fixed Issues

- Fixed security vulnerabilities.
- Improved the documentation for the Async Search, Change Email, and Update Invitee Status List operations. (CONN-2903, CONN-2958)
- Fixed input and output metadata for the Change Email, Change Password, Get Data Center URLs, Get Server Time, and Map SSO operations. (CONN-2958)
- Fixed input and output metadata for the Async Add List, Async Delete List, Async Delete List Records, Async Get List, Async Get List Records, Async Initialize List, Async Search, Async Update List, and Async Upsert List operations. (CONN-2959)

## [](#9-1-0)9.1.0

**July 30, 2019**

### [](#compatibility-65)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2019.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#features-12)Features

- Support for SuiteTalk API version 2019.1. For a detailed list of changes, log into NetSuite, open the Help Center and navigate to New Release > Release Notes > NetSuite 2019.1 Release Notes > SuiteTalk SOAP Web Services Integration.
- Ability to log requests and responses. To enable this feature, add this line to the `Log4J` configuration file:

```xml
<AsyncLogger
  name="org.mule.module.netsuite.extension.internal.connection.provider.soap.JavaWSDispatcher"
  level="DEBUG"/>
```

## [](#9-0-1)9.0.1

**July 3, 2019**

### [](#compatibility-66)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2018.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#fixed-issues-93)Fixed Issues

Fixed potential XXE vulnerability. (CONN-2112)

## [](#9-0-0)9.0.0

**June 7, 2019**

### [](#compatibility-67)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2018.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may be running on a version of NetSuite different than the version of the API you are using.

### [](#features-13)Features

- Support for SuiteTalk API version 2018.2. For a detailed list of changes, log into NetSuite, open Help Center and navigate to New Release > Release Notes > NetSuite 2018.2 Release Notes > SuiteTalk (Web Services) Integration.
- The list operations (Add list, Delete list, Update list and Upsert list) now return information about the status of the result in each record.

### [](#fixed-issues-94)Fixed Issues

None

### [](#migrate-from-an-older-version)Migrate from an Older Version

In the older versions, the list operations returned a list of type `BaseRef`. Now they return a list of type `WriteResponse`. The `WriteResponse` has as fields: the `baseRef` (like the previous versions) and also the `status`. The `status` field is a structure that contains the information about whether the operation was successful (`isSuccess` Boolean) and details of the status (`statusDetail` structure). In case of error the structure of `statusDetail` indicates in the field `type` if it was an ERROR, in the field `code` indicates the type of error (for example: 'INVALID\_KEY\_OR\_REF') and finally in the field `message` contains details of the error (as the value and/or field involved).

## [](#8-3-12)8.3.12

**April 01, 2020**

### [](#compatibility-68)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#fixed-issues-95)Fixed Issues

Fixed vulnerability issues. (CONN-5622)

## [](#8-3-11)8.3.11

**March 06, 2020**

### [](#compatibility-69)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#fixed-issues-96)Fixed Issues

Added the body of the message error to the RESTlet response in order to provide more information. (SE-15055)

## [](#8-3-10)8.3.10

**December 19, 2019**

### [](#compatibility-70)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#fixed-issues-97)Fixed Issues

Increased the default timeout values for `connectionTimeout` and `readTimeout`, which fixes a metadata generation error. (CONN-4367)

## [](#8-3-9)8.3.9

**December 5, 2019**

### [](#compatibility-71)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-14)Features

None

### [](#fixed-issues-98)Fixed Issues

Fixed the Search operation that did not return all the fields for custom objects. (SE-13622)

## [](#8-3-8)8.3.8

**November 14, 2019**

### [](#compatibility-72)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-15)Features

None

### [](#fixed-issues-99)Fixed Issues

Fixed "Unexpected error while consuming the web service operation (getDataCenterUrls)" when using a proxy server. (SE-13827)

## [](#8-3-7)8.3.7

**October 2, 2019**

### [](#compatibility-73)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-16)Features

None

### [](#fixed-issues-100)Fixed Issues

The metadata provided for non-custom entities had missing fields. This is no longer the case. (SE-13287)

## [](#8-3-6)8.3.6

**September 9, 2019**

### [](#compatibility-74)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-17)Features

None

### [](#fixed-issues-101)Fixed Issues

Fixed security vulnerabilities.

## [](#8-3-5)8.3.5

**September 6, 2019**

### [](#compatibility-75)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-18)Features

None

### [](#fixed-issues-102)Fixed Issues

The `ArrayIndexOutOfBoundException` exception was thrown randomly. (SE-12997)

## [](#8-3-4)8.3.4

**June 26, 2019**

### [](#compatibility-76)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-19)Features

None

### [](#fixed-issues-103)Fixed Issues

Fixed potential XXE Vulnerability. (CONN-2112)

## [](#8-3-3)8.3.3

**June 11, 2019**

### [](#compatibility-77)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-20)Features

None

### [](#fixed-issues-104)Fixed Issues

HTTP Proxy for RESTlet operations: a new fix was implemented. Previously, the proxy configuration was ignored by the dynamic endpoint resolution. It now works as expected. (SE-11716)

## [](#8-3-2)8.3.2

**May 22, 2019**

### [](#compatibility-78)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a different NetSuite version than the version of the API you are using.

### [](#features-21)Features

None

### [](#fixed-issues-105)Fixed Issues

The HTTP Proxy for RESTlet operations now works in all scenarios. (SE-11716)

## [](#8-3-0)8.3.0

**March 29, 2019**

### [](#compatibility-79)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is _not_ the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#features-22)Features

Token authentication is now supported for RESTlet operations. (SE-11335)

### [](#fixed-issues-106)Fixed Issues

Some metadata resolving routines were optimized.

## [](#8-2-1)8.2.1

**January 15, 2019**

### [](#compatibility-80)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#features-23)Features

Headers Preferences - Added a new parameter in the configuration to explicitly disable sending the `runServerSuiteScript` tag in Preferences header.

### [](#fixed-issues-107)Fixed Issues

Name is null error - When performing an upsert record with a null Name, a NullPointerException would occur. Fixed by properly handling null names.

## [](#8-2-0)8.2.0

**August 4, 2018**

### [](#compatibility-81)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is _not_ the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#features-24)Features

Triggers - You can now start a flow with the NetSuite Connector every time an object of a specific type is created, updated, or deleted.

### [](#fixed-issues-108)Fixed Issues

None

## [](#8-1-1)8.1.1

**July 13, 2018**

### [](#compatibility-82)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#fixed-issues-109)Fixed Issues

Search operation returned an empty response in Mac and a parsing error in Windows.

## [](#8-1-0)8.1.0

**March 13, 2018**

### [](#compatibility-83)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.2</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#features-25)Features

Support for SuiteTalk API version 2017.2. For a detailed list of changes, log into NetSuite, open Help Center and navigate to New Release > Release Notes > NetSuite 2017.2 Release Notes > SuiteTalk (Web Services) Integration.

## [](#8-0-0)8.0.0

**November 18, 2017**

### [](#compatibility-84)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SuiteTalk API</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2017.1</p></td>
</tr>
</tbody>
</table>

The NetSuite version is not the same as the SuiteTalk API version. Your account may run on a version of NetSuite different than the version of the API you are using.

### [](#features-26)Features

- Support for SuiteTalk API version 2017.1. GA For a detailed list of changes, log into NetSuite, open Help Center and navigate to New Release > Release Notes > NetSuite 2017.1 Release Notes > SuiteTalk (Web Services) Integration.
- Added support for Mule 4.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)