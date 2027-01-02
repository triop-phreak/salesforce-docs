---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 805cddd1de967f761ed823c6d6d90e25daa12e4e9cc4d20c2b312e8550d3236e
title: SAP S/4HANA SOAP Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/sap-s4-hana-soap-cloud-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/sap-s4-hana-soap-cloud-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f55cc81cb2ac54a77377e5072a0abc8550e3826fa4118ea9737d99f43a2b98e3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# SAP S/4HANA SOAP Connector Release Notes

Support Category: [Premium](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for SAP S/4HANA SOAP Connector provides full support to execute operations on SAP S/4HANA’s SOAP APIs.

Guide: [SAP S/4HANA SOAP Connector User Guide](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/)

## [](#3-0-1)3.0.1

**December 8, 2026**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.9.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>17</p>
</div></div></td>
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
<p>The <code>wss4j-ws-security-dom</code> and <code>wss4j-ws-security-common</code> libraries are upgraded to version 4.0.3.</p>
</li>
<li>
<p>The <code>jackson-databind</code> and <code>jackson-dataformat-xml</code> libraries are upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>saaj-impl</code> library is upgraded to version 3.0.6.</p>
</li>
<li>
<p>The <code>joda-time</code> library is upgraded to version 2.15.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24708338, W-24743336, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#3-0-0)3.0.0

**November 9, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- SAML and XACML (OpenSAML) support is no longer included.
- The connection timeout unit XML attribute is now `connectionTimeoutTimeUnit`. Version 2.6 used `connectionTimeoutUnit`. The service discovery timeout unit XML attribute is now `serviceDiscoveryTimeoutTimeUnit`. Version 2.6 used `serviceDiscoveryTimeoutUnit`. For more information, see [Config](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#s4hana-soap).
- The new **Metadata resolution timeout** (`metadataResolutionTimeout`) and **Metadata Resolution Timeout Time Unit** (`metadataResolutionTimeoutTimeUnit`) fields set how long the connector waits to retrieve WSDL and schema documents. The timeout defaults to `5` minutes. For more information, see [Basic Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_BasicAuthentication), [Certificate Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_CertificateAuthentication), and [Oauth2 Client Credentials Authentication](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Config_Oauth2ClientCredentialsAuthentication).
- The **Invoke** operation and the **Outbound Message Listener** source now include an **Encoding** field so you can override the configuration encoding for that operation or source. For more information, see [Invoke](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Invoke) and [Outbound Message Listener](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#OutboundMessageListener).
- The **Invoke** operation can now throw `S4HANA-SOAP:NOT_FOUND` and `S4HANA-SOAP:UNAUTHORIZED`. For more information, see [Invoke](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Invoke).
- **Proxy configuration** is on the **Proxy** tab. Choose the `default` child or the `NTLM` child of `proxy-config`. **NTLM Domain** applies only to `NTLM` and is required for that proxy type. For more information, see [Default](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Default) and [NTLM](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#Ntlm).
- Metadata keys are stored only after every configured WSDL validates. A duplicate message type name fails resolution and does not leave a partial metadata cache.
- Custom SOAP handlers or interceptors that depend on Apache CXF 3 or WSS4J 2 must be updated for Apache CXF 4.2.4 and WSS4J 4.0.2.

For more information about how to upgrade, see [Upgrading and Migrating SAP S/4HANA SOAP Connector to 3.x](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-upgrade-migrate).

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.9.0 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>17</p>
</div></div></td>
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
<p>The connector now rejects conflicting character encodings when sources share a listener path and raises <code>SOURCE_SUBSCRIPTION_CONFLICT</code> instead of accepting the configuration. Sources that share a path must use the same encoding. For more information, see <a href="https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference#ListenerConfig" class="xref page">Listener Config</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24618521</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>wss4j-ws-security-dom</code> library is upgraded to version 4.0.2.</p>
</li>
<li>
<p>The <code>jackson-databind</code>, <code>jackson-dataformat-xml</code>, and <code>jackson-core</code> libraries are upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p>
</li>
<li>
<p>The <code>joda-time</code> library is upgraded to version 2.13.0.</p>
</li>
<li>
<p>The <code>asm</code> library is upgraded to version 9.11.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24453862, W-24618513, W-24485967, W-24708338, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-2)2.6.2

**October 9, 2026**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.2 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8, 11, and 17</p>
</div></div></td>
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
<p>The <code>wss4j</code> libraries are upgraded to version 2.4.4.</p>
</li>
<li>
<p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24317616, W-24330655</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-1)2.6.1

**October 5, 2026**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.2 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8, 11, and 17</p>
</div></div></td>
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
<p>The <code>com.fasterxml.jackson.core:jackson-databind</code> and <code>com.fasterxml.jackson.core:jackson-core</code> libraries are upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>org.springframework:spring-core</code>, <code>org.springframework:spring-context</code>, <code>org.springframework:spring-expression</code>, <code>org.springframework:spring-beans</code>, <code>org.springframework:spring-aop</code>, and <code>org.springframework:spring-jcl</code> libraries are upgraded to version 5.3.39-spring-framework-5.3.49.</p>
</li>
<li>
<p>The <code>org.apache.neethi:neethi</code> library is upgraded to version 3.2.4.</p>
</li>
<li>
<p>The <code>org.apache.httpcomponents.core5:httpcore5</code> and <code>org.apache.httpcomponents.core5:httpcore5-h2</code> libraries are upgraded to version 5.4.3.</p>
</li>
<li>
<p>The <code>org.apache.httpcomponents.client5:httpclient5</code> library is upgraded to version 5.6.4.</p>
</li>
<li>
<p>The <code>org.apache.cxf:cxf-core</code> and <code>org.apache.cxf:cxf-rt-wsdl</code> libraries are upgraded to version 3.6.12.</p>
</li>
<li>
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>org.apache.santuario:xmlsec</code> library is upgraded to version 2.3.5.</p>
</li>
<li>
<p>The <code>org.mule.wsdl:mule-wsdl-parser</code> library is upgraded to version 1.4.13.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23801100, W-24134445, W-24317616</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-6-0)2.6.0

**May 22, 2024**

### What’s New

- This connector is now FIPS 140-2 compliant.

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.2 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8, 11, and 17</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-1)2.5.1

**March 20, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.2 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8, 11, and 17</p>
</div></div></td>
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
<p>The following libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The mule-soap-engine library is upgraded to version 1.8.6.</p>
</li>
<li>
<p>The org.mule.wsdl parser library is upgraded to version 1.4.8.</p>
</li>
<li>
<p>The com.fasterxml.jackson.core library is upgraded to version 2.16.1.</p>
</li>
<li>
<p>The soa-model-core library is upgraded to version 2.0.1.</p>
</li>
<li>
<p>The commons-lang3 library is upgraded to version 3.14.0.</p>
</li>
<li>
<p>The org.apache.wss4j library is upgraded to version 2.4.3.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15058671</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-5-0)2.5.0

**May 26, 2023**

### What’s New

- The **Listener Config** now contains the new **Security** field which enables you to configure message-level web service security for the **Outbound Message Listener** source. The new **Security** field enables you to configure or revoke client access, and enable message signature verification using X.509 certificates.

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-4-5)2.4.5

**October 28, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.12.6.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.14.0-rc1</code> to fix reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853434</p></td>
</tr>
</tbody>
</table>

## [](#2-4-4)2.4.4

**June 29, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading <code>org.apache.httpcomponents:httpclient:4.5.4</code> to <code>org.apache.httpcomponents:httpclient:4.5.13</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11226199</p></td>
</tr>
</tbody>
</table>

## [](#2-4-3)2.4.3

**May 31, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the <code>spring-beans</code> package from <code>org.springframework:spring-beans:5.3.18</code> to <code>org.springframework:spring-beans:5.3.20</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11195295</p></td>
</tr>
</tbody>
</table>

## [](#2-4-2)2.4.2

**April 19, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerability by upgrading the <code>spring-context</code> package from <code>org.springframework:spring-context:5.3.3</code> to <code>org.springframework:spring-context:5.3.19</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11006018</p></td>
</tr>
</tbody>
</table>

## [](#2-4-1)2.4.1

**April 4, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the <code>spring-beans</code> package from <code>org.springframework:spring-beans:5.3.3</code> to <code>org.springframework:spring-beans:5.3.18</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10920498 and W-10933794</p></td>
</tr>
</tbody>
</table>

## [](#2-4-0)2.4.0

**March 29, 2022**

### What’s New

- Added two optional parameters which secure the Outbound Message Listener: **Sender Business System ID** and **Recipient Business System ID**.

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-3-0)2.3.0

**February 28, 2022**

### What’s New

- Added support for X509 SSL client certificates.
- Added support for custom SOAP headers.

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-2-3)2.2.3

**January 13, 2022**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Updated the <code>componentcom.fasterxml.jackson.core</code> library to 2.12.6 to address security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8945</p></td>
</tr>
</tbody>
</table>

## [](#2-2-2)2.2.2

**October 26, 2021**

### Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector threw a <code>NullPointerException</code> when resolving the metadata of some services.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22652</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed a software vulnerability by upgrading the XMLSec library to <code>org.apache.santuario:xmlsec:2.2.3</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8945</p></td>
</tr>
</tbody>
</table>

## [](#2-2-1)2.2.1

**April 29, 2021**

### [](#compatibility-17)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features)Features

Added additional error logging for SOAP requests to make error tracking easier for asynchronous operations. To enable logging, set the logger named `com.mulesoft.connector.sap.s4hana.soap.internal.connection` to level `ERROR` or higher.

### [](#fixed-issues-13)Fixed Issues

N/A

## [](#2-2-0)2.2.0

**March 8, 2021**

### [](#compatibility-18)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

Added WS-Addressing capability.

### [](#fixed-issues-14)Fixed Issues

N/A

## [](#2-1-4)2.1.4

**Janaury 7, 2021**

### [](#compatibility-19)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

Upgraded the Groovy library to version 2.4.8.

### [](#fixed-issues-15)Fixed Issues

N/A

## [](#2-1-3)2.1.3

**September 4, 2020**

### [](#compatibility-20)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>8 and 11</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

Multiple libraries are updated to the latest versions.

### [](#fixed-issues-16)Fixed Issues

N/A

## [](#2-1-2)2.1.2

August 7, 2020

### [](#compatibility-21)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-5)Features

N/A

### [](#fixed-issues-17)Fixed Issues

A NullPointerException was thrown when the payload of incoming messages contained additional whitespaces or was pretty-printed. (SE-16979)

## [](#2-1-1)2.1.1

**July 14, 2020**

### [](#compatibility-22)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-6)Features

Upgraded Jackson libraries to the latest version 2.11.1

### [](#fixed-issues-18)Fixed Issues

N/A

### [](#known-issues)Known Issues

Resolution of metadata keys in the Outbound Message Listener doesn’t work in Anypoint Studio versions below 7.6.0 (STUDIO-14846)

Outbound Message Listener lacks the access to the BasePath parameter from the HTTP configuration.

## [](#2-1-0)2.1.0

**June 30**

### [](#compatibility-23)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-7)Features

Added the Outbound Message Listener input source, which listens for SAP S/4HANA outbound messages. (CONN-5914)

### [](#fixed-issues-19)Fixed Issues

N/A

### [](#known-issues-2)Known Issues

Resolution of metadata keys in the Outbound Message Listener doesn’t work in Anypoint Studio versions below 7.6.0 (STUDIO-14846)

Outbound Message Listener lacks the access to the BasePath parameter from the HTTP configuration.

## [](#2-0-1)2.0.1

**May 15, 2020**

### [](#compatibility-24)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-8)Features

Updated multiple libraries to the latest version.

### [](#fixed-issues-20)Fixed Issues

N/A

## [](#2-0-0)2.0.0

**April 2, 2020**

### [](#compatibility-25)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.2.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-9)Features

Added support for OAuth 2.0 client credentials. This new feature breaks backward compatibility. (CONN-5257)

See [Upgrade SAP S/4HANA SOAP Connector to 2.0](https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-upgrade-migrate) for information about how to upgrade to the latest version.

### [](#fixed-issues-21)Fixed Issues

N/A

## [](#1-0-0)1.0.0

**November 22, 2019**

New release of Mule 4 version of the SAP S/4HANA SOAP Connector.

### [](#compatibility-26)Compatibility

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.1.1 and later</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>SAP S/4HANA SOAP API</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>v1</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)