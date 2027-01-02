---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59c71b5217df52fe616deabc4cd728ffab7eb50f25b7f6a5040787829757a569
title: ServiceNow Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/servicenow-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/servicenow-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 307a6d7900e847ca3b9769e60aeefd7d113cf3abefe4fda7d973f508729b695b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# ServiceNow Connector Release Notes

Support Category: [Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Guide: [ServiceNow Connector User Guide](https://docs.mulesoft.com/servicenow-connector/latest/)

## [](#7-0-0)7.0.0

**November 6, 2026**

### What’s New

- This connector is now compatible with Java 17 only.
- The SOAP engine is upgraded to version 3.0.3, which is based on Apache CXF 4.x. The `SoapFaultException` class moves from `org.mule.runtime.soap.api.exception` to `org.mule.soap.api.exception`. Update custom code that references the previous package.
- The default **Signature Digest Algorithm** is now `SHA256` instead of `SHA1`. The `SHA1` digest and `RSAwithSHA1` signature options are removed. Signature and canonicalization algorithm values now use uppercase names. Update configurations that use the removed options or previous names. For more information, see [WSS Signing Configuration Adapter](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#WssSignConfigurationAdapter).
- You can now configure an HTTP or NTLM proxy and a TLS context for both connection types. For more information, see [Basic Authentication](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#config_basic-connection) and [OAuth 2.0 Authorization Code](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#config_oauth2-auth-code-connection).
- The new TLS configuration supports enabled protocols, cipher suites, trust stores, key stores, and certificate revocation checks. HTTP and NTLM proxy configurations support authentication and hosts that bypass the proxy. For more information, see [TLS](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#tls), [Proxy](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#proxy), and [NTLM Proxy](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#ntlm-proxy).
- **ServiceNow Version** is now deprecated. It’s retained on the global configuration for backward compatibility. The connector uses the API exposed by the ServiceNow instance specified in **Service Address**, so you don’t need a replacement version setting.
- **User Tables List** and **Encoding** are now configured on the global configuration instead of on the connection providers. The global configuration also supports **Read Timeout** and **Read Timeout Unit**. For more information, see [Configuration](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#config).
- The **Invoke** operation and the **New / Updated Record** source can now override the global encoding and read timeout settings. For more information, see [**Invoke**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#invoke) and [**New / Updated Record**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#new-or-updated-record-listener).
- **Show Reference Values** on the **Invoke** operation and **Display System References** on the **New / Updated Record** source are now enumerations instead of strings, with the values `TRUE`, `FALSE`, and `ALL`. For more information, see [**Invoke**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#invoke) and [**New / Updated Record**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#new-or-updated-record-listener).
- The read timeout unit XML attribute changes from `readTimeoutUnit` to `readTimeoutTimeUnit` for both HTTP message dispatcher providers. The global configuration also uses the `readTimeoutTimeUnit` XML attribute, displayed as **Read Timeout Unit**. For more information, see [Basic Authentication HTTP Message Dispatcher Provider](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#basic-auth-http-message-dispatcher-provider) and [OAuth2 HTTP Message Dispatcher Provider](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#oauth2-http-message-dispatcher-provider).
- The **Basic Authentication** connection provider now uses connection caching instead of pooling. The **Pooling Profile** configuration is removed. For more information, see [Basic Authentication](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#config_basic-connection).
- Authentication, access-denied, not-found, SOAP fault, and bad response failures now raise declared connector errors. The **Invoke** operation declares `SERVICENOW:SECURITY` and `SERVICENOW:NOT_FOUND`. Request timeouts and dispatch failures raise `SERVICENOW:TIMEOUT` and `SERVICENOW:CANNOT_DISPATCH`. Review error handlers that previously matched generic failures. For more information, see [**Invoke**](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#invoke).
- SOAP response headers are now returned as repeatable XML streams. For more information, see [SOAP Output Envelope](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-reference#SoapOutputEnvelope).
- Table names used by **Invoke** must contain only ASCII letters, digits, and underscores. Invalid names raise `SERVICENOW:BAD_REQUEST`.

For more information about how to upgrade, see [Upgrading and Migrating ServiceNow Connector to 7.x](https://docs.mulesoft.com/servicenow-connector/latest/servicenow-connector-upgrade-migrate).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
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
<p>The SOAP engine and related security dependencies are upgraded to address reported security vulnerabilities. Unused pinned dependencies are removed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24551593, W-24540878, W-24634158</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The Apache CXF libraries are upgraded to version 4.2.4.</p>
</li>
<li>
<p>The Apache WSS4J libraries are upgraded to version 4.0.2.</p>
</li>
<li>
<p>The <code>xmlsec</code> library is upgraded to version 4.0.4.</p>
</li>
<li>
<p>The <code>xmlschema-core</code> library is upgraded to version 2.3.3.</p>
</li>
<li>
<p>The <code>json</code> library is upgraded to version 20260814.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>woodstox-core</code> library is upgraded to version 7.2.2.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is upgraded to version 4.6.0.</p>
</li>
<li>
<p>The <code>asm</code> library is upgraded to version 9.11.1.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24551593, W-24634158, W-24743515, W-24435088, W-24450485</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-8)6.18.8

**October 23, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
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
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24541378</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-7)6.18.7

**October 22, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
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
<p>ServiceNow Connector now returns an <code>INVALID_WSDL</code> error instead of parsing WSDL documents that contain any of the following:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>A DOCTYPE declaration</p>
</li>
<li>
<p>An XInclude element</p>
</li>
<li>
<p>An absolute import, include, or redefine reference in a WSDL or XML schema</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>Relative WSDL and schema imports continue to work.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24541378</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-6)6.18.6

**October 6, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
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
<p>The <code>jsoup</code> library is upgraded to version 1.23.2.</p>
</li>
<li>
<p>The <code>gson</code> library is upgraded to version 2.14.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.6.0-jre.</p>
</li>
<li>
<p>The <code>neethi</code> library is upgraded to version 3.2.4.</p>
</li>
<li>
<p>The Apache CXF libraries are upgraded to version 3.6.12.</p>
</li>
<li>
<p>The <code>jaxb-runtime</code> and <code>jaxb-api</code> libraries are upgraded to version 2.3.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24123989, W-24326375, W-3300013</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-5)6.18.5

**August 10, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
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
<p>The <code>spring-beans</code>, <code>spring-context</code>, and <code>spring-expression</code> libraries are upgraded to version 6.2.19.</p>
</li>
<li>
<p>The <code>jsoup</code> library is upgraded to version 1.23.1.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23623404</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-4)6.18.4

**June 12, 2026**

### What’s New

- ServiceNow Connector now supports the Australia API release.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, Zurich, and Australia</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#6-18-3)6.18.3

**June 1, 2026**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, and Zurich</p></td>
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
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22237178</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-2)6.18.2

**April 12, 2026**

### What’s New

- ServiceNow Connector now supports the Zurich API release.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, Yokohama, and Zurich</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#6-18-1)6.18.1

**December 20, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, and Yokohama</p></td>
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
<p>The <code>org.springframework:spring-beans</code> library is upgraded to 6.2.11.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20593332</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>org.springframework:spring-context</code> library is upgraded to 6.2.11.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20622326</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>commons-io:commons-io</code> library is upgraded to 2.19.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20593114</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>org.apache.commons:commons-text</code> library is upgraded to 1.14.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20622326</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-18-0)6.18.0

**August 15, 2025**

### What’s New

- ServiceNow Connector now supports the Xanadu and Yokohama API releases.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, Washington, Xanadu, and Yokohama</p></td>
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
<p>The <code>org.mule.connectors:mule-soap-engine</code> library is upgraded to version 1.10.2.</p>
</li>
<li>
<p>The <code>org.mule.connectors:mule-http-connector</code> library is upgraded to version 1.10.3.</p>
</li>
<li>
<p>The <code>org.springframework.spring-expression</code> library is upgraded to version 5.3.39.</p>
</li>
<li>
<p>The <code>com.google.code.gson:gson</code> library is upgraded to version 2.13.1.</p>
</li>
<li>
<p>The <code>commons-beanutils:commons-beanutils</code> library is upgraded to version 1.11.0.</p>
</li>
<li>
<p>The <code>commons-io:commons-io library</code> library is upgraded to version 2.19.0.</p>
</li>
<li>
<p>The <code>org.yaml:snakeyaml</code> library is upgraded to version 2.4.</p>
</li>
<li>
<p>The <code>org.apache.commons:commons-lang3</code> library is upgraded to version 3.18.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18981319</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-17-1)6.17.1

**March 19, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, and Washington (default)</p></td>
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
<p>The <code>commons-collections:commons-collections</code> library version 3.2.2 is excluded to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16863227</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-17-0)6.17.0

**February 26, 2025**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, and Washington (default)</p></td>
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
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17345882</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-16-1)6.16.1

**October 1, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, and Washington (default)</p></td>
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
<p>The <code>org.mule.connectors:mule-soap-engine</code> library is upgraded to version 1.9.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16841974</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-16-0)6.16.0

**April 24, 2024**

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
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, and Washington (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#6-15-0)6.15.0

**March 7, 2024**

### What’s New

- ServiceNow Connector now supports the Utah, Vancouver, and Washington API releases.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, Tokyo, Utah, Vancouver, and Washington (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#6-14-1)6.14.1

**January 23, 2024**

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
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, and Tokyo (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
</tbody>
</table>

## [](#6-14-0)6.14.0

**April 19, 2023**

### What’s New

- The **Invoke** operation now contains the **Allow Empty Value** field, which enables you to clear a specific field with a null or empty value for the `update` operation.
- The OAuth 2.0 Authorization Code connection now contains an optional **State** field.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, and Tokyo (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

## [](#6-13-0)6.13.0

**January 10, 2023**

### What’s New

- ServiceNow Connector now supports the Tokyo release.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, San Diego, and Tokyo (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

## [](#6-12-1)6.12.1

**December 12, 2022**

### What’s New

- The org.apache.commons library is upgraded to version 1.10.0.
- The org.springframework library is upgraded to version 5.3.20.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, and San Diego (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<p>The <strong>New/Updated Record</strong> source now picks up messages for all appropriate timestamps.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12176039</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Sudden disconnections in high workload scenarios no longer occur.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12035222</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The org.apache.commons library is upgraded to version 1.10.0 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11913979</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The org.springframework library is upgraded to version 5.3.20 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12150392</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-12-0)6.12.0

**September 27, 2022**

### What’s New

- ServiceNow Connector now supports the San Diego release.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, Rome, and San Diego (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

## [](#6-11-7)6.11.7

**August 31, 2022**

### What’s New

- The jsoup component is upgraded to version 1.15.3 to address reported security vulnerabilities.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The jsoup component is upgraded to version 1.15.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11662365</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-6)6.11.6

**August 25, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector no longer creates SoapClients for subsequent requests to ServiceNow when there are multiple credential variables in the MEL expression.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11384532</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-5)6.11.5

**August 19, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Read Timeout</strong> field is updated from 5 seconds to 15 seconds to avoid timeouts on large tables.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11601586</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-4)6.11.4

**August 2, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Some display names now use title case instead of sentence case.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10575461</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-3)6.11.3

**June 15, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

This release includes only non-user-impacting changes.

## [](#6-11-2)6.11.2

**May 10, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connector now loads all available tables automatically, however, you can still use the user table override to access tables that do not load.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10919969</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the Spring Beans dependency from <code>org.springframework:spring-beans:5.3.17</code> to <code>org.springframework:spring-beans:5.3.19</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10981860</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the Spring Context dependency from <code>org.springframework:spring-context:5.2.7.RELEASE</code> to <code>org.springframework:spring-context:5.3.19</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11001899</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-1)6.11.1

**April 11, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the Spring Beans library from <code>org.springframework.spring-beans:5.2.7</code> to <code>org.springframework.spring-beans:5.3.17</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10933795</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed reported security vulnerabilities by upgrading the Spring Expression library from <code>org.springframework.spring-expression:5.2.7</code> to <code>org.springframework.spring-expression:5.3.17</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10920482</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#6-11-0)6.11.0

**October 28, 2021**

### What’s New

- Added support for the ServiceNow `Rome` release.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris, Quebec, and Rome (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

## [](#6-10-2)6.10.2

**October 4, 2021**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris and Quebec (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Removed the vulnerabilities caused by the XMLSec library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8936</p></td>
</tr>
</tbody>
</table>

## [](#6-10-1)6.10.1

**August 3, 2021**

### [](#compatibility-30)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris and Quebec (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-21)Fixed Issues

- WSDL files are now stored in a temporary directory to prevent storage leakage. (SE-19180, SE-21870)

## [](#6-10-0)6.10.0

**July 19, 2021**

### [](#compatibility-31)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris and Quebec (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#new-features)New Features

- Added the **On New/Updated Record** source.

## [](#6-9-1)6.9.1

**June 3, 2021**

### [](#compatibility-32)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris and Quebec (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

- None.

### [](#fixed-issues-22)Fixed Issues

If you did not enter credentials on the **Transport** tab when configuring the connector, the connector returned a `NullPointerException` when testing the connection. This error occurred even if you entered credentials on the **General** tab. You can now enter credentials on the **General** tab only. (CONN-2986 and CONN-8307)

### [](#known-issues)Known Issues

- None.

## [](#6-9-0)6.9.0

**March 18, 2021**

### [](#compatibility-33)Compatibility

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando, Paris and Quebec (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#features-2)Features

Added support for the ServiceNow `Quebec` release.

### [](#fixed-issues-23)Fixed Issues

- None.

### [](#known-issues-2)Known Issues

- None.

## [](#6-8-0)6.8.0

**December 11, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando and Paris (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#features-3)Features

Added support for using the `Encoding` field.

### [](#fixed-issues-24)Fixed Issues

- None.

### [](#known-issues-3)Known Issues

- None.

## [](#6-7-0)6.7.0

**October 13, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, Orlando and Paris (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#features-4)Features

Added support for the ServiceNow `Paris` release.

### [](#fixed-issues-25)Fixed Issues

- None.

### [](#known-issues-4)Known Issues

- None.

## [](#6-6-1)6.6.1

**September 4, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, and Orlando (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
</tr>
</tbody>
</table>

### [](#features-5)Features

Multiple libraries are updated to the latest versions.

### [](#fixed-issues-26)Fixed Issues

- None.

### [](#known-issues-5)Known Issues

- None.

## [](#6-6-0)6.6.0

**May 13, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, New York, and Orlando (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-6)Features

This release contains the following new features and enhancements:

- Support for the ServiceNow `Orlando` release
- Support for using display value as a parameter
- Multiple libraries were updated to the latest versions

### [](#fixed-issues-27)Fixed Issues

- None.

### [](#known-issues-6)Known Issues

- None.

## [](#6-5-0)6.5.0

**February 28, 2020**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, and New York (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-7)Features

- Support for WS-Security 1.1 was added.
- Support for OAuth 2.0 authentication was added.

### [](#fixed-issues-28)Fixed Issues

- None

### [](#known-issues-7)Known Issues

- Metadata does not work with the OAuth 2.0 connection.
- The OAuth dance does not work with Mule 4.1.6. You must use Mule versions 4.1.5 or 4.2.1 and later.

## [](#6-4-1)6.4.1

**November 29, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.1 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, and New York (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-8)Features

- None

### [](#fixed-issues-29)Fixed Issues

- The issue with getting illegal XML characters in the payload when using a Windows operating system is fixed.
- The issue with the connector not fetching metadata for the Service and Operation parameters is fixed.

## [](#6-4-0)6.4.0

**October 3, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston, Madrid, and New York (default)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-9)Features

- Added support for the ServiceNow `New York` release.

## [](#6-3-0)6.3.0

July 2019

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, Kingston and Madrid — Default is Madrid</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-10)Features

- Now supports the ServiceNow Madrid release.

## [](#6-2-2)6.2.2

**January 15, 2019**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, and Kingston — Default is Kingston</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-30)Fixed Issues

- Fixed error in mapping on response of the connection.

## [](#6-2-1)6.2.1

**November 9, 2018**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.1.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, and Kingston — Default is Kingston</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-31)Fixed Issues

- Fixed thread leakage.

## [](#6-2-0)6.2.0

**March 14, 2018**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta, and Kingston — Default is Kingston</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-11)Features

- The ServiceNow connector now supports the ServiceNow Kingston release.

### [](#fixed-issues-32)Fixed Issues

- Fixed the test connectivity.

## [](#6-1-0)6.1.0

**December 22, 2017**

### [](#compatibility-34)Compatibility

The ServiceNow connector 6.0.0 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, Istanbul, Jakarta — Default is Jakarta</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-12)Features

- Updated to support the ServiceNow Jakarta release.

## [](#6-0-0)6.0.0

**November 18, 2017**

ServiceNow Connector is available on Mule 4.0. No new updates.

### [](#compatibility-35)Compatibility

The ServiceNow connector 6.0.0 is compatible with:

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
<td class="tableblock halign-left valign-top"><p class="tableblock">4.0.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eureka, Fuji, Geneva, Helsinki, and Istanbul — Default is Istanbul</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
</tbody>
</table>

### [](#features-13)Features

This version is compatible with Mule 4.0.0.

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)