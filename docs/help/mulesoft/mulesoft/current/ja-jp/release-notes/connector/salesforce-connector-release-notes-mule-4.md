---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7d4ba9e379e7628192141319a666d870840ce82b2f8cc7226106e916aef3552
title: Salesforce Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/salesforce-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/salesforce-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 39fe3d5f9663ea28692d7fe83525667fc43a9680161b356dafc3b65e607a0509
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Salesforce Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Salesforce (Salesforce Connector) provides access to the Salesforce APIs.

Guide: [Salesforce Connector](https://docs.mulesoft.com/salesforce-connector/latest/)  
Reference: [Salesforce Connector Reference](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference)

## [](#12-1-2)12.1.2

**December 3, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">37.0, 38.0, 39.0, 40.0, 41.0, 42.0, 43.0, 44.0, 45.0, 46.0, 47.0, 48.0, 49.0, 50.0, 51.0, 52.0, 53.0, 54.0, 55.0, 56.0, 57.0, 58.0, 59.0, 60.0, 61.0, 62.0, 63.0, 64.0, 65.0, 66.0, 67.0, 68.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector no longer packages the unused BouncyCastle jdk18on libraries (<code>bcprov-jdk18on</code>, <code>bcpkix-jdk18on</code>, and <code>bcutil-jdk18on</code>). This removes the libraries affected by CVE-2026-8763 and CVE-2026-58062. SAML bearer authentication is unchanged. An application that loaded these libraries from the Salesforce Connector classloader no longer finds them.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25073442</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>org.json:json</code> library is upgraded to version 20260814 to address <code>CVE-2026-59171</code>.</p>
</li>
<li>
<p>The <code>jackson-core</code> library is upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>jackson-annotations</code> library is upgraded to version 2.23.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24943933, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#12-1-1)12.1.1

**November 16, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">37.0, 38.0, 39.0, 40.0, 41.0, 42.0, 43.0, 44.0, 45.0, 46.0, 47.0, 48.0, 49.0, 50.0, 51.0, 52.0, 53.0, 54.0, 55.0, 56.0, 57.0, 58.0, 59.0, 60.0, 61.0, 62.0, 63.0, 64.0, 65.0, 66.0, 67.0, 68.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the TLS context has no keystore and the truststore is configured or marked insecure, the connector now uses one-way TLS and sends requests to the endpoint returned at login. Previously, that configuration was treated as mutual TLS and the endpoint was rewritten to port 8443, which failed with a <code>SALESFORCE:CONNECTIVITY</code> error because no client certificate was available. Configurations that include a keystore still use mutual TLS.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18777847</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Streaming sources now open a new connection and re-authenticate when Salesforce revokes the session and returns <code>403::Unknown client</code> with Bayeux advice <code>reconnect=handshake</code>. Previously, the connector kept the cached connection, so the source stopped until the application was restarted. Other <code>403</code> errors, including daily event limits and concurrent clients, still restart without opening a new connection.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19699543</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre to address <code>CVE-2026-118042</code>.</p>
</li>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.15.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p>
</li>
<li>
<p>The Apache Santuario <code>xmlsec</code> library is upgraded to version 2.3.5.</p>
</li>
<li>
<p>The <code>cryptacular</code> library is upgraded to version 1.3.0.</p>
</li>
<li>
<p>The <code>jackson-databind</code> library is upgraded to version 2.23.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24779276</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Describe SObject</strong> operation now returns the <code>calculated</code> value that Salesforce reports on each entry in <code>fields</code>. Previously, <code>calculated</code> was always <code>false</code>, including on formula and roll-up summary fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24812385</p></td>
</tr>
</tbody>
</table>

## [](#12-1-0)12.1.0

**November 4, 2026**

### What’s New

- Salesforce Connector now supports Salesforce API v68.0. The `ConversationGuidanceSettings`, `DealInsightsSettings`, and `UnifiedSalesIntelligenceEngagementInsightsSettings` types are no longer available, because Salesforce API v68.0 removed them.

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">37.0, 38.0, 39.0, 40.0, 41.0, 42.0, 43.0, 44.0, 45.0, 46.0, 47.0, 48.0, 49.0, 50.0, 51.0, 52.0, 53.0, 54.0, 55.0, 56.0, 57.0, 58.0, 59.0, 60.0, 61.0, 62.0, 63.0, 64.0, 65.0, 66.0, 67.0, 68.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Create Batch</strong> operation for a Bulk API v1 JSON job now writes a DataWeave date value as an ISO date (<code>yyyy-MM-dd</code>). Previously, that value was written as a structured object, or the operation failed on Java 17.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18725227</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Apex SOAP calls now use Jakarta XML Web Services (<code>jaxws-rt</code> version 4.0.5, with <code>jakarta.xml.ws-api</code> version 4.0.3, <code>jakarta.xml.soap-api</code> version 3.0.2, and <code>jakarta.xml.bind-api</code> version 4.0.5) instead of the Java EE Metro implementation (<code>jaxws-rt</code> version 2.3.7). The connector no longer includes <code>jakarta.mail</code> version 1.6.8. Mule runtime provides Jakarta Mail version 2.1.5, which keeps the vulnerable 1.6.x library off the connector classpath and continues to address CVE-2025-7962.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24624675</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>cxf-rt-wsdl</code> library is upgraded to version 4.2.4.</p>
</li>
<li>
<p>The <code>jaxb-impl</code> library is upgraded to version 4.0.9, which addresses CVE-2026-92877.</p>
</li>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p>
</li>
<li>
<p>The <code>asm</code>, <code>asm-commons</code>, <code>asm-tree</code>, <code>asm-util</code>, and <code>asm-analysis</code> libraries are upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.15.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.14.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24406484, W-24624675, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#12-0-5)12.0.5

**October 13, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When using the <strong>OAuth Client Credentials</strong> connection type, the <strong>Invoke Apex Soap Method</strong> operation now renews the session after an <code>INVALID_SESSION_ID</code> or session-timeout fault, instead of continuing to use the expired session.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24083612</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When using the <strong>OAuth Client Credentials</strong> connection type, metadata operations and Partner API operations now renew the session after an <code>INVALID_SESSION_ID</code> or session-timeout fault, instead of failing with a connectivity error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23517165</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>AllOrNoneHeader</code> and <code>CallOptions</code> values in the <strong>Headers</strong> field are now applied on the <strong>Create Metadata</strong>, <strong>Update Metadata</strong>, <strong>Upsert Metadata</strong>, <strong>Delete Metadata</strong>, <strong>Read Metadata</strong>, <strong>List Metadata</strong>, <strong>Describe Metadata</strong>, <strong>Retrieve Metadata</strong>, <strong>Rename Metadata</strong>, and <strong>Deploy Metadata</strong> operations. Previously, these values were ignored.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24209547</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector no longer includes the archived <code>mule-connector-logging</code> library, version 1.0.2, which has no published license metadata. Connector logging behavior is unchanged.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24327308</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p>
</li>
<li>
<p>The <code>jackson-databind</code> library is upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.15.0.</p>
</li>
<li>
<p>The <code>cxf-rt-wsdl</code> library is upgraded to version 4.2.3.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24369627, W-24137088, W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Apache Commons Collections 3.x is removed to address the <code>sonatype-2024-3350</code> security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24209547</p></td>
</tr>
</tbody>
</table>

## [](#12-0-4)12.0.4

**September 23, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Streaming sources now reconnect and resume receiving events when a connection failure occurs during an in-progress restart. Previously, these sources stopped receiving events until the application was restarted.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24228300</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>jackson-core</code> library is upgraded to version 2.22.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#12-0-3)12.0.3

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The test-only <code>allure-junit4</code> dependency is no longer included in the shipped connector artifact.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24098525</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Invoke Apex REST</strong> operation now serializes request bodies using UTF-8 instead of the JVM default character encoding.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23682552</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When uploading a batch fails, the <strong>Create Job Bulk API v2</strong> operation now aborts the job instead of leaving it in the <code>Open</code> state.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23422580</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.22.2.</p>
</li>
<li>
<p>The <code>jackson-annotations</code> library is upgraded to version 2.22.</p>
</li>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.13.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>cxf-rt-wsdl</code> library is upgraded to version 4.1.8.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#12-0-2)12.0.2

**August 20, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Streaming sources no longer leak background worker threads, which previously accumulated over time and could degrade application performance.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23841225</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jakarta.mail</code> library is upgraded to version 1.6.8 to address a reported security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23795603</p></td>
</tr>
</tbody>
</table>

## [](#12-0-1)12.0.1

**August 6, 2026**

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Merge</strong> operation no longer returns an error resolving metadata for the <strong>Master Record</strong> input parameter.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17715398</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When <strong>Cache Events In Memory</strong> is set to <code>false</code> (the default), streaming sources now correctly update the replay ID after processing events, preventing duplicate event reprocessing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22893114</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.12.</p>
</li>
<li>
<p>The <code>cometd</code> library is upgraded to version 8.0.12.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#12-0-0)12.0.0

**July 21, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- The **OAuth Username Password** connection type is removed because Salesforce is retiring the OAuth 2.0 username-password flow on February 20, 2027. Applications that use this connection type fail to deploy on 12.0.0. Migrate to another supported connection type, such as [OAuth JWT](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference#sfdc-config_jwt), [OAuth Client Credentials](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference#sfdc-config_oauth-client-credentials), [OAuth 2.0](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference#sfdc-config_config-with-oauth), or [OAuth SAML](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference#sfdc-config_saml). For the migration steps, see [Migrate from Deprecated Authentication](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-config-topics#migrate-deprecated-auth).
- **Basic Authentication** calls the Salesforce SOAP API `login()` operation. Salesforce retires `login()` in API versions 31.0 through 64.0 in the Summer '27 release. Migrate **Basic Authentication** to **OAuth JWT** before that retirement. For the migration steps, see [Migrate from Deprecated Authentication](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-config-topics#migrate-deprecated-auth).
- The new **Query Time Buffer (Seconds)** field enables you to configure a polling time buffer (from `0` to `120` seconds) for source listeners to prevent missing records committed between polls for the **On New Object**, **On Modified Object**, and **On Deleted Object** sources. The query buffer time for the **On Modified Object** source now defaults to `0` seconds, instead of the former hardcoded default of `2` seconds. Applications that rely on the previous 2-second buffer must explicitly configure this value in the **Query Time Buffer (Seconds)** field. For more information, see [Salesforce Connector Reference](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-reference).

For more information about how to upgrade, see [Upgrading and Migrating Salesforce Connector to 12.x](https://docs.mulesoft.com/salesforce-connector/latest/salesforce-connector-upgrade-migrate).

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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>On Modified Object</strong> source now honors the read timeout configured in the connector configuration for internal <code>DescribeSObjects</code> calls. Previously, these calls defaulted to an infinite timeout (<code>readTimeout=0</code>), which caused connections to hang under certain network conditions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20080289</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Apache CXF library is upgraded to version 4.1.7.</p>
</li>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.21.5.</p>
</li>
<li>
<p>The <code>woodstox-core</code> library is upgraded to version 6.7.0.</p>
</li>
<li>
<p>The <code>httpclient</code> library is upgraded to version 4.5.14.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.0.</p>
</li>
<li>
<p>The <code>opencsv</code> library is upgraded to version 5.12.0.</p>
</li>
<li>
<p>The <code>jackson-annotations</code> library is upgraded to version 2.21.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.12.0.</p>
</li>
<li>
<p>The <code>jaxws-rt</code> library is upgraded to version 2.3.7.</p>
</li>
<li>
<p>The <code>jetty</code> library is upgraded to version 12.1.10.</p>
</li>
<li>
<p>The <code>cometd-java</code> library is upgraded to version 8.0.7.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23198392, W-21363914, W-22929772, W-23192337, W-22894638</p></td>
</tr>
</tbody>
</table>

## [](#11-5-2)11.5.2

**November 24, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>jackson-annotations</code> library is upgraded to version 2.23.</p>
</li>
<li>
<p>The <code>asm</code> library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>org.json</code> library is upgraded to version 20260814 to address <code>CVE-2026-59171</code>.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25005666</p></td>
</tr>
</tbody>
</table>

## [](#11-5-1)11.5.1

**November 18, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Describe SObject</strong> operation now returns the <code>calculated</code> value that Salesforce reports on each entry in <code>fields</code>. Previously, <code>calculated</code> was always <code>false</code>, including on formula and roll-up summary fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24812385</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>AllOrNoneHeader</code> and <code>CallOptions</code> values in the <strong>Headers</strong> field are now applied on the <strong>Create Metadata</strong>, <strong>Update Metadata</strong>, <strong>Upsert Metadata</strong>, <strong>Delete Metadata</strong>, <strong>Read Metadata</strong>, <strong>List Metadata</strong>, <strong>Describe Metadata</strong>, <strong>Retrieve Metadata</strong>, <strong>Rename Metadata</strong>, and <strong>Deploy Metadata</strong> operations. Previously, these values were ignored.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24209547</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> and <code>jackson-databind</code> libraries are upgraded to version 2.18.12.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>jakarta.mail</code> library is upgraded to version 1.6.8.</p>
</li>
<li>
<p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.14.0.</p>
</li>
<li>
<p>The <code>jaxws-rt</code> library is upgraded to version 2.3.7.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is added at version 4.5.0.</p>
</li>
<li>
<p>The <code>commons-collections</code> library version 3.2.2 is removed.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24926997, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#11-5-0)11.5.0

**June 25, 2026**

### What’s New

- Salesforce Connector now supports Salesforce API v67.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0, v67.0</p></td>
</tr>
</tbody>
</table>

## [](#11-4-0)11.4.0

**April 5, 2026**

### What’s New

- Salesforce Connector now supports Salesforce API v66.0.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0, v66.0</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The variable name for <strong>Time unit</strong> is changed from <code>objectTTLUnit</code> to <code>objectTTLTimeUnit</code>. The display name (<strong>Time unit</strong>) remains unchanged.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21082898</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson-core</code> library is upgraded to version 2.18.6.</p>
</li>
<li>
<p>The <code>commons-text</code> library is upgraded to version 1.14.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 32.1.3-jre.</p>
</li>
<li>
<p>The <code>mule-connector-logging</code> library is upgraded to version 1.0.2.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21713141</p></td>
</tr>
</tbody>
</table>

## [](#11-3-4)11.3.4

**March 20, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The variable names for <strong>Object TTL</strong> and <strong>Time unit</strong> are changed from <code>objectTTLTimeout</code> and <code>objectTTLTimeoutUnit</code> to <code>objectTTL</code> and <code>objectTTLUnit</code> to resolve a backward compatibility break introduced in version 11.3.0. Previously, this change caused existing applications to fail during build with an error stating that the <code>objectTTL</code> attribute was not allowed. The display names (<strong>Object TTL</strong> and <strong>Time unit</strong>) remain unchanged.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21082898</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jetty.version</code> library is upgraded to version 9.4.58.v20250814 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21577093</p></td>
</tr>
</tbody>
</table>

## [](#11-3-3)11.3.3

**January 21, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Token</strong> field is renamed to <strong>Security Token</strong> for the <strong>Basic Authentication</strong> connection type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19987844</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now handles Apex class failure responses correctly and no longer throws the <code>java.lang.ClassCastException</code> error when propagating errors from Salesforce. Previously, when an Apex class returned a failure response code, the connector failed to cast <code>SalesforceException</code> to <code>ModuleException</code>, preventing proper error propagation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20089710</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now correctly closes the streaming connection for the <strong>Replay Channel Listener</strong> source before attempting a source restart during <code>403</code> or <code>401</code> error scenarios. By stopping the streaming client before raising a connection exception, the connector prevents a leak where multiple client IDs remain active and receive the same platform events.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20604291</p></td>
</tr>
</tbody>
</table>

## [](#11-3-2)11.3.2

**December 7, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector with the <strong>OAuth Client Credentials</strong> connection type now renews the token when an <code>INVALID_SESSION_ID</code> error occurs in the <strong>Create Job</strong> and <strong>Create Job Bulk Api V2</strong> operations.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19714693</p></td>
</tr>
</tbody>
</table>

## [](#11-3-1)11.3.1

**November 19, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Spring Framework dependency now excludes the <code>spring-context</code> and <code>spring-aop</code> libraries to address the <code>CVE-2024-38820</code> security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19805552</p></td>
</tr>
</tbody>
</table>

## [](#11-3-0)11.3.0

**October 3, 2025**

### What’s New

- Salesforce Connector now supports Salesforce API v65.0.
- The connector no longer supports the **Basic Authentication** connection type for the Salesforce API v65.0.
- The variable names for **Object TTL** and **Time unit** are changed from `objectTTL` and `objectTTLTimeUnit` to `objectTTLTimeout` and `objectTTLTimeoutUnit`. The display names (**Object TTL** and **Time unit**) remain unchanged.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0, v65.0</p></td>
</tr>
</tbody>
</table>

## [](#11-2-3)11.2.3

**September 12, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">For the <strong>OAuth JWT</strong> connection type, the connector now uses the <code>SHA256WithRSA</code> algorithm to sign certificates by default.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19075988</p></td>
</tr>
</tbody>
</table>

## [](#11-2-2)11.2.2

**September 4, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.6 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce, Salesforce Government Cloud</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v37.0, v38.0, v39.0, v40.0, v41.0, v42.0, v43.0, v44.0, v45.0, v46.0, v47.0, v48.0, v49.0, v50.0, v51.0, v52.0, v53.0, v54.0, v55.0, v56.0, v57.0, v58.0, v59.0, v60.0, v61.0, v62.0, v63.0, v64.0</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Query xml stream</strong> operation now correctly throws the <code>SALESFORCE:INVALID_INPUT</code> error instead of the <code>MULE:UNKNOWN</code> error when invalid input is provided.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18779869</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector with the <strong>OAuth Client Credentials</strong> connection type now renews the token when an <code>INVALID_SESSION_ID</code> error occurs in the <strong>Invoke apex rest method</strong> operation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19003555</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)